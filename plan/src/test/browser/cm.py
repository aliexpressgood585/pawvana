import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_context(viewport={'width':1280,'height':800}).new_page();er=[];g.on('pageerror',lambda e:er.append('PE '+str(e)[:200]+(e.stack or '')[:400]))
    g.goto('http://localhost:8123/');g.wait_for_function('window.__t',timeout=60000);time.sleep(2);g.evaluate('document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
    g.click('[data-v=plan]');time.sleep(1)
    g.evaluate("document.querySelector('#tip button:not(.go)')?.click()");time.sleep(.4);g.mouse.click(817,480);time.sleep(.5)
    L="[...document.querySelectorAll('#insp label')].filter(l=>l.querySelector('input')).map(l=>l.innerText+'='+Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').get.call(l.querySelector('input')))"
    print(g.evaluate(L));g.fill('#i-t','15');g.press('#i-t','Enter');time.sleep(.5);print(g.evaluate(L),g.evaluate("__t.ed.get()?.t"));g.fill('#i-t','500');g.press('#i-t','Enter');time.sleep(.3);print(g.inner_text('#note'))
    g.screenshot(path='/tmp/w/cm1.png')
    g.evaluate("document.querySelector('[data-m=look]').click()");time.sleep(.5);g.fill('#ch','280');g.press('#ch','Enter');time.sleep(1);print('h',g.evaluate("__t.S.plan.h"))
    g.evaluate("document.querySelector('#unitB').click()");time.sleep(.3);print(g.evaluate("[document.querySelector('#ch').value,document.querySelector('label[for=ch]').textContent,document.querySelector('#c-h').textContent,document.querySelector('#ch').step]"));g.evaluate("document.querySelector('#unitB').click()")
    print(g.evaluate("[document.querySelector('#ch').value,document.querySelector('label[for=ch]').textContent,document.querySelector('#c-h').textContent]"));print('ERR',er);b.close()
