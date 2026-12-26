import json,base64
from playwright.sync_api import sync_playwright
T=json.load(open('psl.json'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.on('pageerror',lambda e:print('PE',str(e)[:300]));g.goto('http://localhost:4191/psl.html')
    for f,t in T.items():
        try:r=g.evaluate('f=>sl(f)',f)
        except Exception as e:print(f,'X',str(e)[:300]);continue
        if not r: print(f,'none');continue
        open('/tmp/bk/'+f+'.png','wb').write(base64.b64decode(r.pop('png').split(',')[1]));print(f,'want ang',t['ang'],'len',t['len'],'chamfer',t['ch'],'|',json.dumps(r))
    b.close()
