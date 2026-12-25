import time,sys,glob
from playwright.sync_api import sync_playwright
F=sys.argv[1:]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_context(viewport={'width':1280,'height':800}).new_page();er=[];g.on('pageerror',lambda e:er.append('PE '+str(e)[:200]+(e.stack or '')[:400]))
    for f in F:
        g.goto('http://localhost:8123/');g.wait_for_function('window.__t',timeout=60000);time.sleep(2);g.evaluate('document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
        g.evaluate("document.querySelector('#dOpen').showModal()")
        g.set_input_files('#dOpen input[type=file]',f)
        g.wait_for_function("document.querySelector('#dRep').open",timeout=90000);time.sleep(1)
        print(f.split('/')[-1],'|',g.evaluate("[document.querySelector('#dRep').open,__t.S.plan.walls.length,__t.S.plan.ops.length,document.querySelector('#dRep').innerText.slice(0,160)]"))
        g.screenshot(path='/tmp/w/o.png')
    print('ERR',er);b.close()
