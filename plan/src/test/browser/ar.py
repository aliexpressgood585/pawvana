import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_context(viewport={'width':1280,'height':800},accept_downloads=True).new_page();er=[];g.on('pageerror',lambda e:er.append('PE '+str(e)[:300]+(e.stack or '')[:300]));g.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' and 'google' not in m.text and 'Failed to load' not in m.text else None)
    g.goto('http://localhost:8123/');g.wait_for_function('window.__t',timeout=60000);time.sleep(3);g.evaluate('document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
    for t,n in [('קטן','small'),('גודל אמיתי','full')]:
        g.evaluate('__t.X.ar()');time.sleep(1.5);g.click(f'#rpb button:has-text("{t}")');s=time.time();g.wait_for_selector('#rpb >> text=שמירת הקובץ',timeout=90000);print(n,round(time.time()-s,1),'s')
        g.screenshot(path='/tmp/w/ar.png')
        with g.expect_download() as d: g.click('#rpb >> text=שמירת הקובץ')
        d.value.save_as(f'/tmp/w/{n}.usdz');g.evaluate('document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
    print('ERR',er);b.close()
