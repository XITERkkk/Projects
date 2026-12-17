from pathlib import Path as P
import json,base64,os
os.chdir(P(__file__).resolve().parent)
def data(file):return base64.b64encode(P(file).read_bytes()).decode()
def read(f):return P(f).read_text(encoding="utf8")
def rows(name,n):
 a=[s.split('|') for s in read(name+'.txt').splitlines()]
 assert all(len(r)==n and all(r) for r in a)
 return json.dumps(a,ensure_ascii=False)
fonts=''.join('@font-face{font-family:'+name+';font-weight:100 900;src:url(data:font/woff2;base64,'+data(name+'-latin-wght-normal.woff2')+')}' for name in ['inter','space-grotesk','orbitron'])
html='''<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lunar • Inglês</title><style>'''+fonts+read('style.css').replace('var(--sky)','url(data:image/png;base64,'+data('sky.png')+')')+'''</style><body><header></header><main></main><aside role="status"></aside><script>const icons='''+read('icons.json')+',lessons='+rows('lessons',7)+',drills='+rows('drills',4)+',atlas='+rows('atlas',4)+',words='+rows('words',6)+';\n'+'\n'.join(read(x+'.js') for x in ['store','course','practice','games','tools','extra','main'])+'</script></body></html>'
P('index.html').write_text(html,encoding='utf8')
