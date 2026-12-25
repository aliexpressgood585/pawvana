import time,os
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
im=Image.new('RGB',(900,600),'#b9a890');d=ImageDraw.Draw(im);d.polygon([(90,60),(820,100),(800,540),(110,560)],fill='#d8d2c6');d.line([(300,80),(300,550)],fill='#2060c0',width=9);d.line([(110,400),(800,390)],fill='#c03020',width=7);im.save('/tmp/w/wall.jpg')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_context(viewport={'width':1280,'height':800},accept_downloads=True).new_page();er=[]
    g.on('pageerror',lambda e:er.append('PE '+str(e)[:200]+(e.stack or '')[:500]));g.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' and 'google' not in m.text and 'Failed to load' not in m.text else None)
    g.goto('http://localhost:8123/');g.wait_for_function('window.__t',timeout=60000);time.sleep(3);g.evaluate('document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
    g.click('#labB');time.sleep(2);print('score',g.inner_text('.lbig b'))
    f=g.locator('#lbs .go');print(f.count(),f.first.inner_text());f.first.click();time.sleep(2);print('after fix',g.inner_text('.lbig'),'|',g.inner_text('.lfind')[:200].replace('\n',' '))
    g.screenshot(path='/tmp/w/a1.png')
    g.click('[data-k=elec]');time.sleep(1);g.click('#lbs .go');time.sleep(1)
    r=g.evaluate("()=>{const e=__t.S.plan.lab.el.findIndex(q=>q.k==='lt');const c=document.querySelector('#lbcv').getBoundingClientRect();return [e,c.x,c.y,c.width,c.height,__t.S.plan.lab.el[e].x,__t.S.plan.lab.el[e].y]}");print(r)
    n0=g.evaluate("__t.S.plan.lab.el.length")
    # scale from bounds: walls bbox +- .6
    B=g.evaluate("()=>{let a=1e9,b=1e9,c=-1e9;for(const w of __t.S.plan.walls){a=Math.min(a,w.x1-w.t/2,w.x2-w.t/2);b=Math.min(b,w.y1-w.t/2,w.y2-w.t/2);c=Math.max(c,w.x1+w.t/2,w.x2+w.t/2)}return [a,b,c]}")
    s=r[3]/(B[2]-B[0]+1.2);X=lambda x:r[1]+(x-B[0]+.6)*s;Y=lambda y:r[2]+(y-B[1]+.6)*s
    g.mouse.move(X(r[5]),Y(r[6]));g.mouse.down();g.mouse.move(X(r[5])+40,Y(r[6])+20,steps=5);g.mouse.up();time.sleep(.4)
    print('moved',g.evaluate(f"[__t.S.plan.lab.el[{r[0]}].x,__t.S.plan.lab.el[{r[0]}].y]"))
    g.click('#lbs .uty >> text=טלוויזיה');g.mouse.click(X(2),Y(B[1]+.5));time.sleep(.4);print('added',g.evaluate("__t.S.plan.lab.el.length")-n0)
    g.click('.lsel >> text=מחיקה');print('deleted',g.evaluate("__t.S.plan.lab.el.length")-n0)
    g.click('[data-k=set]');time.sleep(2)
    for t in ['PDF להדפסה','AutoCAD','Revit']:
        with g.expect_download(timeout=60000) as dl: g.click(f'#lbs button:has-text("{t}")')
        x=dl.value;x.save_as('/tmp/w/out_'+x.suggested_filename);print(x.suggested_filename,os.path.getsize('/tmp/w/out_'+x.suggested_filename))
    g.click('[data-k=xray]');time.sleep(1)
    with g.expect_file_chooser() as fc: g.mouse.click(X(3),Y(B[1]+.5))
    fc.value.set_files('/tmp/w/wall.jpg');time.sleep(1.5);g.screenshot(path='/tmp/w/a2.png')
    c=g.locator('.xcv').bounding_box()
    for (u,v),(q,w) in zip([(.08,.08),(.92,.08),(.92,.92),(.08,.92)],[(90/900,60/600),(820/900,100/600),(800/900,540/600),(110/900,560/600)]):
        g.mouse.move(c['x']+u*c['width'],c['y']+v*c['height']);g.mouse.down();g.mouse.move(c['x']+q*c['width'],c['y']+w*c['height'],steps=3);g.mouse.up()
    g.click('#lbs >> text=שמירה');time.sleep(1.5);c=g.locator('.xcv').bounding_box();g.mouse.click(c['x']+c['width']*.29,c['y']+c['height']*.7);time.sleep(.3);g.screenshot(path='/tmp/w/a3.png')
    g.click('[data-k=duo]');time.sleep(1)
    for w in range(2):
        if w: g.click('#lbs .go')
        for i in range(6):
            q=g.locator('.lsw button');q.nth((i+w*2)%5).click();g.locator('.lsw button').nth((i+3)%5 if (i+3)%5!=(i+w*2)%5 else 0).click();time.sleep(.5)
    g.screenshot(path='/tmp/w/a4.png');g.click('#lbs .go');time.sleep(5);g.screenshot(path='/tmp/w/a5.png')
    print('lab',g.evaluate('JSON.stringify({...__t.S.plan.lab,el:0,base:0})')[:300]);g.evaluate("__t.X.flush()");time.sleep(1.5);g.reload();g.wait_for_function('window.__t',timeout=60000);time.sleep(3);print('reload',g.evaluate('[__t.S.plan.lab.el.length,__t.S.plan.lab.xr.length,Object.keys(__t.S.plan.photos).length]'))
    print('ERR',er);b.close()
