import json,sys,re
from playwright.sync_api import sync_playwright
T=json.load(open('truth.json'));F=[f for f in T if f.endswith('.png') and (len(sys.argv)<2 or any(f.startswith(a) for a in sys.argv[1:]))]
n=ok=sc=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.on('pageerror',lambda e:print('PE',str(e)[:300]));g.on('console',lambda m:print('C',m.text[:200]) if m.type in('error','warning') else None);g.goto('http://localhost:4191/oc.html')
    for f in F:
        try:r=g.evaluate('f=>oc(f)',f)
        except Exception as e:print(f,'X',str(e)[:300]);continue
        if not r: print(f,'none');continue
        t=T[f];nm=lambda s:s.replace('"','').replace('״','');want=[nm(q['n']) for q in t['rooms']];got=[nm(x) for x in (r['names'] or [])];h=0
        for w in want:
            if w in got: got.remove(w);h+=1
        n+=len(want);ok+=h;e=max(abs(a-b) for a,b in zip(sorted(r['ext']),sorted((t['w'],t['h'])))) if r['ext'] else 9;sc+=e<.06
        print(f,f"names {h}/{len(want)}",'scale',r['from'] and (r['from'].get('from'),r['from'].get('n')),'err %.2f'%e,r['ms'],'ms',' '.join(r['T'])[:230],r['e0'][:80])
    print('names',ok,'/',n,'scale ok',sc,'/',len(F));b.close()
