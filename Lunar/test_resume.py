from pathlib import Path
import tempfile,os
from playwright.sync_api import sync_playwright
url=Path('index.html').absolute().as_uri()
with tempfile.TemporaryDirectory() as profile,sync_playwright() as pw:
 def launch():
  c=pw.chromium.launch_persistent_context(profile,executable_path=os.getenv("CHROME"),args=['--no-sandbox'])
  p=c.new_page();p.set_default_timeout(4000);p.goto(url+'#aula/16');p.wait_for_selector('h1');return c,p
 c,p=launch()
 p.get_by_text('Ouvir',exact=True).click()
 p.get_by_text('ever',exact=True).click()
 p.get_by_text('Salvar para amanhã').click()
 p.locator('textarea').first.fill("Yes, I have. I went to Rio.")
 p.get_by_text('Conferir resposta').click()
 c.close()
 c,p=launch()
 assert p.evaluate("Object.values(cards)[0].front==='Have you ever…?'&&Object.values(cards)[0].ex.includes('traveled alone')&&Object.values(cards)[0].due===plus(1)&&done().length===1")
 print("OK • cartão e progresso após encerrar o navegador")
 p.evaluate("location.hash='tradutor'")
 for q,t in [('I missed the bus','Perdi o ônibus.'),('I missed my friends','Senti falta dos meus amigos.')]:
  p.fill('#source',q);p.get_by_text('Traduzir',exact=True).click();assert p.inner_text('#result')==t
 p.evaluate("location.hash='nivel'");p.get_by_text('Começar',exact=True).click()
 for i in range(12):
  p.locator('.box .actions button').first.click()
  if i==3:p.reload();p.wait_for_selector('h1');assert p.evaluate('state.diag.a.length===4')
 assert p.evaluate('state.diag.a.length===12')
 print('OK • tradução local e diagnóstico interrompido')
 c.close()
