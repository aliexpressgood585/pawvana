import time,base64,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':1280,'height':800});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' else None)
    g.goto('http://localhost:8123/');g.wait_for_function('window.__t',timeout=60000);time.sleep(4);g.evaluate('document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
    # every kind of joinery in one plan
    g.evaluate('''async()=>{const T=__t,U={uc:[650,1050,1050,600,650],ur:["440o,480o,480o,500o,500o","555w,550w,1295r","700g,1700k","2400d","600w,600w,600w,600o"],pl:100};T.fsize=240;T.X.furn.own();const I=T.S.plan.items;let x=1.5;
      for(const [k,a] of [['closet',[2.4,.6,2.35]],['cabinet',[2.5,.4,2.4]],['kitchen',[3.6,true]],['dresser',[1.2,.45]],['vanity2',[.95,.5]],['desk2',[1.4,.7,.75]],['bunk',[2.56,1,1.85]],['island2',[1.8,.9]],['shelf',[]]]) I.push({k,x:x+=.1,y:2,r:0,a});
      T.X.furn.add('unit',[4,.6,2.5],{j:U,m:{cab:'#efe8de',side:'#9e8c78'}});T.X.furn.clear();await T.X.joinery(I.at(-1),'draw');}''');time.sleep(12);g.screenshot(path='f_draw.png');g.click('#jscope [data-s=one]')
    n=g.evaluate('__t.X.shop.list.map(w=>[w.k||w.kind,w.name,w.checks.filter(c=>!c.ok).map(c=>c.n+c.t)])');print(json.dumps(n,ensure_ascii=False))
    for kind in ['all']:
        F=g.evaluate('''async()=>{const F=await __t.X.shop.make('all');return Promise.all(F.map(async f=>[f.name,await new Promise(r=>{const q=new FileReader();q.onload=()=>r(q.result.split(',')[1]);q.readAsDataURL(f.blob)})]))}''')
        import os;os.makedirs('all',exist_ok=True)
        for n,d in F: open('all/'+n.split(' - ')[1],'wb').write(base64.b64decode(d));print(n,len(d)*3//4)
    # save/reload, client link
    g.evaluate('__t.X.save()');time.sleep(2)
    u=g.evaluate('''async()=>{document.querySelector('#dJoin').close();document.querySelector('#share').click();await new Promise(r=>setTimeout(r,3000));return document.querySelector('#lk').value}''');print('link',len(u))
    g.reload();g.wait_for_function('window.__t',timeout=60000);time.sleep(4);print('after reload',g.evaluate('JSON.stringify(__t.S.plan.items.at(-1))'))
    c=b.new_page(viewport={'width':390,'height':800});c.on('pageerror',lambda e:er.append('CL '+str(e)));c.goto(u);c.wait_for_function('window.__t',timeout=60000);time.sleep(4);print('client',c.evaluate('JSON.stringify(__t.S.plan.items.at(-1))'));c.screenshot(path='client.png')
    print('ERR',er);b.close()
