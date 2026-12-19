import tempfile,os,sys,subprocess,time
from playwright.sync_api import sync_playwright
with tempfile.TemporaryDirectory() as tmp:
 srv=subprocess.Popen([sys.executable,'server.py'],env={**os.environ,'PORT':'18898','LUNAR_DB':tmp+'/test.db','AI_KEY':''})
 try:
  time.sleep(.5)
  with sync_playwright() as pw:
   b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
   def account(name,op):
    p=b.new_page();p.set_default_timeout(5500)
    p.goto('http://127.0.0.1:18898/#config')
    p.fill('#username',name);p.fill('#password','example-test-123')
    with p.expect_navigation():p.get_by_text(op,exact=True).click()
    p.wait_for_selector('h1');return p
   a=account('testeA','Criar conta')
   a.context.set_offline(True)
   a.evaluate("location.hash='aula/16'");a.get_by_text('ever',exact=True).click();a.get_by_text('Salvar para amanhã').click()
   a.wait_for_timeout(1100)
   other=account('testeB','Criar conta')
   assert other.evaluate('events.length===0')
   c=account('testeA','Entrar')
   assert c.evaluate('attempts.length===0')
   c.evaluate("record('Teste','Q','X','Y',false,0)")
   c.evaluate('sync()')
   a.context.set_offline(False);a.wait_for_timeout(1100)
   a.evaluate('sync()');c.evaluate('sync()');c.evaluate('sync()')
   assert c.evaluate('attempts.length===2&&Object.keys(cards).length===1')
   other.evaluate('sync()');assert other.evaluate('events.length===0')
   print('OK • duas contas, interrupção, reconexão, idempotência e isolamento')
   with c.expect_navigation():c.get_by_text('Sair',exact=True).click()
   c.wait_for_selector('#username');assert c.evaluate("!Object.keys(localStorage).some(k=>k.startsWith('lunar:testeA:'))")
   print('OK • saída e limpeza local')
 finally:srv.terminate();srv.wait()
