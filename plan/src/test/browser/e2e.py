import sys,time
from playwright.sync_api import sync_playwright
mob='mob' in sys.argv
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    c=b.new_context(viewport={'width':390,'height':800} if mob else {'width':1280,'height':800},has_touch=mob,accept_downloads=True,device_scale_factor=1)
    g=c.new_page();er=[]
    g.on('pageerror',lambda e:er.append('PE '+str(e)));g.on('console',lambda m:er.append(m.type+' '+m.text) if m.type=='error' else None)
    g.goto('http://localhost:8123/');g.wait_for_function('window.__t&&document.querySelector("#dHi")',timeout=60000);time.sleep(4)
    g.evaluate('document.querySelectorAll("dialog[open]").forEach(d=>d.close())')
    g.click('[data-p=furn]');time.sleep(1);g.screenshot(path='a_panel.png')
    with g.expect_file_chooser() as f: g.click('#fUnit')
    f.value.set_files('/tmp/hard.jpg');g.wait_for_selector('#dPic[open]');time.sleep(1)
    r=g.locator('#pcv').bounding_box()
    # corners of the real front in the picture
    P=lambda x,y:(r['x']+x/1700*r['width'],r['y']+y/1200*r['height'])
    for f0,t in [((1500,140),(1500,230)),((1500,1060),(1500,930))]:
        g.mouse.move(*P(*f0));g.mouse.down();g.mouse.move(*P(*t),steps=4);g.mouse.up()
    g.screenshot(path='b_pic.png')
    g.fill('#pw','400');g.fill('#ph3','250');g.click('#pgo');g.wait_for_selector('#dUnit[open]',timeout=150000);time.sleep(1);g.screenshot(path='c_div.png');print(g.inner_text('#uinfo'))
    g.click('#ugo');g.wait_for_selector('#dJoin[open]',timeout=60000);time.sleep(4);g.screenshot(path='d_board.png')
    print(g.evaluate('JSON.stringify((i=>({a:i.a,j:i.j,m:i.m}))(__t.S.plan.items.at(-1)))'));print(g.inner_text('#jinfo'))
    if not mob:
        g.click('#jscope [data-s=one]')
        for k in ['board']:
            g.click('#j-'+k);g.wait_for_function('!document.querySelector("#mkGo").hidden',timeout=180000)
            ds=[];h=lambda d:ds.append(d);g.on('download',h);g.click('#mkGo');time.sleep(6 if k=='dxf' else 3);g.remove_listener('download',h)
            for d in ds: d.save_as(f'out/{k}_{d.suggested_filename}')
            print(k,[d.suggested_filename for d in ds]);g.evaluate('document.querySelector("#dMake").close();if(!document.querySelector("#dJoin").open)__t.X.joinery()');time.sleep(1.5)
        g.evaluate('document.querySelector("#dJoin").close()');time.sleep(3);g.screenshot(path='e_room.png')
    print('ERR',er[:10]);b.close()
