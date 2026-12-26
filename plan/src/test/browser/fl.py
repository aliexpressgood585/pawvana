import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_context(viewport={'width':1280,'height':800},accept_downloads=True).new_page();er=[];g.on('pageerror',lambda e:er.append('PE '+str(e)[:200]+(e.stack or '')[:400]));g.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' and 'google' not in m.text and 'Failed to load' not in m.text else None)
    g.goto('http://localhost:8123/');g.wait_for_function('window.__t',timeout=60000);time.sleep(2);g.evaluate('document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
    g.evaluate("document.querySelector('#dOpen').showModal()");g.set_input_files('#dOpen input[type=file]','/tmp/ifc/Ifc2x3_Duplex_Architecture.ifc');time.sleep(8)
    print('floors',g.evaluate('__t.S.F.map(f=>f.fn+":"+f.walls.length)'),g.evaluate('Object.keys(__t.X).filter(k=>/floor/i.test(k)).join()'))
    g.evaluate('__t.X.floors.show(1)');time.sleep(3);print('at',g.evaluate('[__t.S.fl,__t.S.plan.fn]'))
    g.evaluate("__t.X.lab()");time.sleep(2)
    for k in ['trust','audit','carry','life','feast','sun','noise','elec','set','habits','regret','vers','pass','notes','duo','xray']:
        g.click(f'#lbn [data-k={k}]');time.sleep(3)
        if k in('carry','pass'): time.sleep(14)
        if k=='elec' and g.locator('#lbs .go').count(): g.click('#lbs .go');time.sleep(1)
        print(k,'|',g.inner_text('#lbs')[:110].replace('\n',' '));g.screenshot(path=f'/tmp/w/f_{k}.png')
    g.evaluate("__t.X.flush()");time.sleep(1);g.reload();g.wait_for_function('window.__t',timeout=60000);time.sleep(3);print('reload',g.evaluate('__t.S.F.map(f=>[f.walls.length,(f.lab?.el||[]).length,!!f.lab?.trust])'))
    print('ERR',er);b.close()
