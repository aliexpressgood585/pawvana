import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_context(viewport={'width':1280,'height':800}).new_page();er=[];g.on('pageerror',lambda e:er.append('PE '+str(e)[:300]+(e.stack or '')[:300]))
    for i,f in enumerate(['Ifc2x3_Duplex_Architecture','Ifc4_SampleHouse','own']):
        g.goto('http://localhost:8123/');g.wait_for_function('window.__t',timeout=60000);time.sleep(2);g.evaluate('document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
        g.evaluate("document.querySelector('#dOpen').showModal()");g.set_input_files('#dOpen input[type=file]',f'/tmp/ifc/{f}.ifc');time.sleep(5)
        print(f,g.inner_text('#note'),g.evaluate('[__t.S.F.length,__t.S.plan.walls.length]'));g.screenshot(path=f'/tmp/w/i{i}.png');g.click('[data-v=walk]');time.sleep(4);g.screenshot(path=f'/tmp/w/j{i}.png')
    print('ERR',er);b.close()
