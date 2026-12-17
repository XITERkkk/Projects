"""Servidor local do Lunar. Python 3.11+."""
import hashlib,hmac,secrets,json,os,time,sqlite3,re,urllib.request
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from http.cookies import SimpleCookie
from pathlib import Path
from contextlib import closing
ROOT=Path(__file__).resolve().parent
DB=os.getenv('LUNAR_DB',str(ROOT/'private.sqlite'))
KEY=os.getenv('AI_KEY')
MODEL=os.getenv('AI_MODEL')
URL=os.getenv('AI_URL','https://api.openai.com/v1/chat/completions')
MODES=['Explique a construção com contraste e novo exemplo.','Speak only English. Role-play the situation. Ask one question per turn.','Ensine em etapas e proponha uma tarefa.','Corrija o texto e justifique cada alteração sem alterar o sentido.','Faça uma questão equivalente sem dar a resposta.','Traduza na direção indicada e explique ambiguidades.','Ensine colocações e sentidos.','Explique em IPA e descreva a articulação sem avaliar áudio.','Faça uma pergunta socrática sem revelar a resposta.','Adapte o estudo ao objetivo solicitado.']
def db():
 c=sqlite3.connect(DB,timeout=10)
 c.execute('PRAGMA foreign_keys=ON')
 return c
def digest(p,s):return hashlib.pbkdf2_hmac('sha256',p.encode(),s,600000)
class Handler(BaseHTTPRequestHandler):
 def log_message(self,*args):pass
 def send(self,data,code=200,cookie=None,html=False):
  body=data if html else json.dumps(data).encode()
  self.send_response(code)
  self.send_header('Content-Type',('text/html' if html else 'application/json')+'; charset=utf-8')
  self.send_header('Content-Length',str(len(body)))
  self.send_header('Cache-Control','no-store')
  self.send_header('X-Frame-Options','DENY')
  if cookie is not None:self.send_header('Set-Cookie','lunar='+cookie+'; Path=/; SameSite=Strict; HttpOnly; Max-Age='+('604800' if cookie else '0')+('; Secure' if os.getenv('HTTPS') else ''))
  self.end_headers();self.wfile.write(body)
 def fail(self,s='Dados inválidos.',code=400):self.send({'error':s},code)
 def do_GET(self):
  if self.path not in ['/','/index.html']:return self.fail('Rota inexistente.',404)
  self.send((ROOT/'index.html').read_bytes(),html=True)
 def do_POST(self):
  try:
   n=int(self.headers.get('Content-Length','0'))
   if n>8000000 or self.headers.get_content_type()!='application/json':return self.fail()
   data=json.loads(self.rfile.read(n))
   with closing(db()) as c,c:self.process(data,c)
  except Exception:self.fail('Não foi possível processar. Tente novamente.',400)
 def process(self,data,c):
  path=self.path
  jar=SimpleCookie(self.headers.get('Cookie',''))
  token=hashlib.sha256((jar['lunar'].value if 'lunar' in jar else '').encode()).hexdigest()
  row=c.execute('SELECT owner FROM sessions WHERE token=? AND expires>?',(token,time.time())).fetchone()
  name=row[0] if row else ''
  if path=='/api/status':return self.send(dict(user=name,ai=bool(KEY and MODEL)))
  if path in ['/api/register','/api/login']:
   u,p=data['user'],data['password']
   if not re.fullmatch('[a-zA-Z0-9_-]{3,32}',u) or not 10<=len(p)<=200:return self.fail('Use 3 a 32 letras sem acento, números, _ ou - e senha de 10 a 200 caracteres.')
   if path=='/api/register':
    salt=secrets.token_bytes(16)
    try:c.execute('INSERT INTO users VALUES(?,?,?)',(u,salt,digest(p,salt)))
    except sqlite3.IntegrityError:return self.fail('Usuário indisponível.')
   else:
    a=c.execute('SELECT salt,digest FROM users WHERE name=?',(u,)).fetchone()
    if not a or not hmac.compare_digest(digest(p,a[0]),a[1]):return self.fail('Revise o usuário e a senha.',401)
   raw=secrets.token_hex(32)
   c.execute('INSERT INTO sessions VALUES(?,?,?)',(hashlib.sha256(raw.encode()).hexdigest(),u,time.time()+604800));c.commit()
   return self.send(dict(user=u),cookie=raw)
  if not name or data.get('user',name)!=name:return self.fail('Entre novamente.',401)
  if path in ['/api/logout','/api/delete']:
   c.execute('DELETE FROM sessions WHERE token=?',(token,))
   if path=='/api/delete':c.execute('DELETE FROM users WHERE name=?',(name,))
   c.commit();return self.send({},cookie='')
  if path=='/api/sync':
   for event in data['events']:
    if not re.fullmatch(r'[a-zA-Z0-9_-]{1,80}',event['id']) or not isinstance(event['t'],int) or 'v' not in event or not isinstance(event['k'],str):return self.fail()
    c.execute('INSERT OR IGNORE INTO events(owner,id,payload) VALUES(?,?,?)',(name,event['id'],json.dumps(event)))
   c.commit()
   return self.send(dict(events=[json.loads(r[0]) for r in c.execute('SELECT payload FROM events WHERE owner=?',(name,))]))
  if path=='/api/ask':
   if not (KEY and MODEL):return self.fail('Configure AI_KEY e AI_MODEL.',503)
   prompt='Você é professor de inglês para brasileiros. '+MODES[data['mode']]
   text=json.dumps(data.get('context',[]),ensure_ascii=False)[-5000:]+'\n'+data['q'][:5000]
   payload=dict(model=MODEL,messages=[dict(role='system',content=prompt),dict(role='user',content=text)])
   req=urllib.request.Request(URL,data=json.dumps(payload).encode(),headers={'Content-Type':'application/json','Authorization':'Bearer '+KEY})
   try:
    with urllib.request.urlopen(req,timeout=28) as r:reply=json.load(r)['choices'][0]['message']['content']
   except Exception:return self.fail('Provedor indisponível. Confira URL, modelo, saldo e chave.',502)
   return self.send(dict(answer=reply))
  self.fail('Rota inexistente.',404)
if __name__=='__main__':
 with closing(db()) as c:c.executescript((ROOT/'schema.sql').read_text())
 port=int(os.getenv('PORT','8080'))
 print('Lunar em http://127.0.0.1:'+str(port),flush=True)
 ThreadingHTTPServer(('127.0.0.1',port),Handler).serve_forever()
