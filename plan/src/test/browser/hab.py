import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_context(viewport={'width':1280,'height':800}).new_page();er=[];g.on('pageerror',lambda e:er.append('PE '+str(e)[:300]+(e.stack or '')[:300]));g.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' and 'google' not in m.text and 'Failed to load' not in m.text else None)
    g.goto('http://localhost:8123/');g.wait_for_function('window.__t',timeout=60000);time.sleep(2);g.evaluate('document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
    # three projects with 85 cm bath doors and sills at 100
    g.evaluate("""async()=>{const t=__t;const o=JSON.stringify(t.S.plan);for(let i=0;i<3;i++){const p=JSON.parse(o);p.name='פרויקט '+i;p.h=2.6;for(const q of p.ops){if(q.type==='door')q.len=.85;if(q.type==='window')q.sill=1}p.fin={floor:'travertine',wall:'greige'};t.X.setPlan(p,{});t.S.sample=false;t.X.save();await new Promise(r=>setTimeout(r,1500));await t.X.flush()}
      const p=JSON.parse(o);t.X.setPlan(p,{});t.S.sample=false;t.X.save();await new Promise(r=>setTimeout(r,1500));await t.X.flush()}""")
    g.click('#labB');time.sleep(1.5);g.click('#lbn [data-k=habits]');time.sleep(2.5);g.click('.lf button');time.sleep(.3);g.screenshot(path='/tmp/w/h1.png')
    g.click('.lf .go');time.sleep(2);print(g.inner_text('#note'),g.inner_text('.lbig'))
    g.evaluate("()=>{const w=__t.S.plan.walls.find(w=>w.id==='v2');w.x1=w.x2=9.6}");g.click('#lbn [data-k=vers]');time.sleep(2);g.screenshot(path='/tmp/w/h2.png')
    print('ERR',er);b.close()
