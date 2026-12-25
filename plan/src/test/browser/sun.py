import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_context(viewport={'width':1280,'height':800}).new_page();er=[];g.on('pageerror',lambda e:er.append('PE '+str(e)[:300]+(e.stack or '')[:300]))
    g.goto('http://localhost:8123/');g.wait_for_function('window.__t',timeout=60000);time.sleep(2);g.evaluate('document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
    g.click('[data-p=more]');time.sleep(.3);g.click('[data-m=light]');time.sleep(.3);g.select_option('#season','day');time.sleep(.3);g.select_option('#sunC','tlv');g.fill('#sunD','2026-06-21');time.sleep(1);print(g.inner_text('#sunT'),g.evaluate('[__t.st.decl,__t.st.shift,__t.st.lat]'));g.screenshot(path='/tmp/w/s1.png')
    g.click('#labB');time.sleep(2);g.click('#lbn [data-k=sun]');time.sleep(1.5);g.screenshot(path='/tmp/w/s2.png')
    g.click('#lbn [data-k=set]');time.sleep(2);
    for i in range(12):
        if 'אינסטלציה' in g.inner_text('#lbs b >> nth=0'): break
        g.click('#lbs >> text=הבא')
    g.click('#lbcv');time.sleep(1);g.evaluate("document.querySelector('#lbbox').scrollTo(9999,0)");time.sleep(.3);g.screenshot(path='/tmp/w/s3.png');g.evaluate("document.querySelector('#lbbox').scrollTo(-9999,200)");time.sleep(.3);g.screenshot(path='/tmp/w/s4.png')
    print('ERR',er);b.close()
