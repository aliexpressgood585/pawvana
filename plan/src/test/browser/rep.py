import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    er=[]
    def pg(c):
        g=c.new_page();g.on('pageerror',lambda e:er.append('PE '+str(e)[:200]+(e.stack or '')[:500]));g.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' and 'Failed to load' not in m.text and 'google' not in m.text else None);return g
    def up(g,u):
        g.goto(u);g.wait_for_function('window.__t',timeout=60000);time.sleep(3)
    O=b.new_context(viewport={'width':1280,'height':800});g=pg(O);up(g,'http://localhost:8123/')
    g.evaluate('document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
    g.evaluate("()=>{const t=__t;t.X.furn.own();t.S.sample=false;t.X.save()}");time.sleep(2);g.evaluate("__t.X.flush()");time.sleep(1)
    g.click('#share');time.sleep(2);u=g.input_value('#lk');print('link',len(u),g.evaluate('__t.S.id'))
    C=b.new_context(viewport={'width':390,'height':800},has_touch=True,is_mobile=True);c=pg(C);up(c,u);time.sleep(2)
    c.screenshot(path='/tmp/w/r1.png')
    c.click('#repB');time.sleep(.6);c.screenshot(path='/tmp/w/r2.png')
    c.click('#rpb .go');time.sleep(.5);c.touchscreen.tap(195,420);time.sleep(.6)
    c.fill('#rpb textarea','אפשר להזיז את השקע ימינה?');c.click('#rpb .go');time.sleep(.5)
    c.click('#rpb >> text=אישור התוכנית בחתימה');c.fill('#rpb input','דנה לדוגמה');bx=c.locator('.sgn').bounding_box()
    c.mouse.move(bx['x']+40,bx['y']+90);c.mouse.down()
    for i in range(24):c.mouse.move(bx['x']+40+i*9,bx['y']+80+(35 if i%4<2 else -25))
    c.mouse.up();time.sleep(.3);c.screenshot(path='/tmp/w/r3.png');c.click('#rpb >> text=שליחת האישור');time.sleep(.6);r=c.evaluate('__t.X.sentReply');print('reply',len(r));c.screenshot(path='/tmp/w/r4.png')
    c.evaluate('document.querySelector("#dSay").close()');time.sleep(1.5);c.screenshot(path='/tmp/w/r5.png')
    g2=pg(O);up(g2,r);time.sleep(2);g2.screenshot(path='/tmp/w/r6.png');print(g2.inner_text('#dSay')[:300],'|',g2.url)
    g2.click('#rpb >> text=שמירה בפרויקט');time.sleep(4);g2.screenshot(path='/tmp/w/r7.png');print(g2.evaluate('JSON.stringify(__t.S.plan.lab).slice(0,260)'))
    g2.evaluate("__t.X.flush()");time.sleep(1);up(g2,'http://localhost:8123/');print('after reload',g2.evaluate('JSON.stringify(__t.S.plan.lab).length'))
    x=pg(b.new_context(viewport={'width':1280,'height':800}));up(x,r);time.sleep(1);print('other device:',x.inner_text('#dSay')[-260:])
    print('ERR',er);b.close()
