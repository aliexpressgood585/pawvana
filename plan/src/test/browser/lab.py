import sys,time
from playwright.sync_api import sync_playwright
mob='mob' in sys.argv;K=[a for a in sys.argv[1:] if a!='mob'] or ['audit','carry','life','feast','sun','noise','elec','set','regret','duo','xray']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_context(viewport={'width':390,'height':800} if mob else {'width':1280,'height':800},has_touch=mob).new_page();er=[]
    g.on('pageerror',lambda e:er.append('PE '+str(e)[:200]+(e.stack or '')[:900]));g.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' and 'google' not in m.text and 'Failed to load' not in m.text else None)
    g.goto('http://localhost:8123/');g.wait_for_function('window.__t',timeout=60000);time.sleep(3);g.evaluate('document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
    g.click('#labB');time.sleep(2)
    for k in K:
        g.click(f'#lbn [data-k={k}]');time.sleep(6 if k=='carry' else 2.2)
        if k=='carry': g.wait_for_function('document.querySelector("#lbs .lfind")',timeout=60000);time.sleep(2.5)
        if k=='elec': g.click('#lbs .go');time.sleep(1)
        if k=='regret': g.click('#lbs .go');time.sleep(.5);g.evaluate("()=>{const p=__t.S.plan,w=p.walls.find(w=>w.id==='v2');w.x1=w.x2=9.6}");g.click('#lbn [data-k=regret]');time.sleep(1)
        g.screenshot(path=f'/tmp/w/l_{"m" if mob else "d"}_{k}.png')
    print('ERR',er);b.close()
