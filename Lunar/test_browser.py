from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv("CHROME"),args=['--no-sandbox'])
 p=b.new_page();p.set_default_timeout(3000);errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 p.goto(Path('index.html').absolute().as_uri())
 p.wait_for_selector('h1')
 def route(x):
  p.evaluate("s=>location.hash=s",x);p.wait_for_timeout(60)
 def ev(x):return p.evaluate(x)
 for w in [1440,390,320,768,844]:
  p.set_viewport_size({'width':w,'height':390 if w==844 else 880})
  for x in ['atlas','gramatica','cena','inicio','aprender','aula/16','estudar','jogos','cartoes','mais','config','dicionario','mapa','texto/1','progresso','nivel','prova','sons','tradutor','tutor','biblioteca','ditado/2','lacuna/3','erros','revisar']:
   route(x)
   assert ev('document.documentElement.scrollWidth<=innerWidth'),(w,x)
   if w in [390,1440] and x=='inicio':p.wait_for_timeout(450);p.screenshot(path='../screen'+str(w)+'.png')
  print('width',w,errors,flush=True)
 route('aula/16')
 p.get_by_text('yesterday',exact=True).click()
 p.get_by_text('ever',exact=True).click()
 p.locator('textarea').first.fill('Yes, I have. I went to Rio.')
 p.get_by_text('Conferir resposta').click()
 p.get_by_text('Salvar para amanhã').click()
 p.reload();p.wait_for_selector('h1')
 assert ev('done().length===1&&attempts.length===3&&Object.values(cards)[0].due===plus(1)')
 assert ev("(()=>{let c={n:0,e:2.5};return [4,4,4,1].map(g=>{schedule(c,g,Date.now());return c.d}).join()==='1,6,15,1'})()")
 for i in range(15):
  route('jogo/'+str(i));p.get_by_text('Começar rodada').click()
  for j in range(3):
   if i in [0,4]:
    ev("G.tiles.forEach((x,k)=>{if(x[1]===G.j)pick(k)})");p.wait_for_timeout(380)
   else:
    if i in [1,2]:ev("G.a.split(G.i===1?'':' ').forEach(ch=>{let k=G.pieces.findIndex((x,k)=>x===ch&&!G.picked.includes(k));G.picked.push(k);round()})");p.get_by_text('Confirmar').click()
    elif i in [5,6,8,10]:p.locator('input').fill(ev('G.a'));p.get_by_text('Confirmar').click()
    else:p.get_by_text(ev('G.a'),exact=True).filter(visible=True).first.click()
    p.get_by_text('Continuar',exact=True).click()
  print(i,ev("G.results.filter(r=>r.ok).length"),flush=True)
  assert ev('G.results.every(r=>r.ok)')
  p.get_by_text('Revanche').click()
 route('gramatica');ev("document.querySelectorAll('form').forEach((f,i)=>{f.a.value=drills[i][1].split('[')[1].split(']')[0];drillCheck(i,f)})");assert ev("document.querySelectorAll('.good').length===56")
 print('errors',errors);assert not errors
