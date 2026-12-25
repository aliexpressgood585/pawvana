import asyncio,json,sys,base64,statistics as st
from playwright.async_api import async_playwright
T=json.load(open('truth.json'));A=[a for a in sys.argv[1:] if not a.startswith('-')];PIC='-p' in sys.argv
F=[f for f in T if not A or any(f.startswith(a) for a in A)]
def score(t,r):
    if not r: return 0,['לא נקרא'],{}
    bad=[];S=[]
    U=[q for q in r['rooms']];TR=t['rooms'];used=set();ok=0
    for q in TR:
        c=[i for i,u in enumerate(U) if i not in used and abs(u['a']-q['a'])<max(.35,.05*q['a']) and (r['ras'] or not any(u['n']) or q['n'].replace('"','״') in [x.replace('"','״') for x in u['n']] or q['n'] in u['n'])]
        if c: used.add(min(c,key=lambda i:abs(U[i]['a']-q['a'])));ok+=1
    S.append(ok/len(TR))
    if ok<len(TR): bad.append(f"rooms {ok}/{len(TR)} got{len(U)}")
    e=[abs(a-b) for a,b in zip(sorted(r['ext']),sorted((t['w'],t['h'])))]
    if not t['rot']: S.append(1 if max(e)<.03 or r['ras'] and max(e)<.12 else 0); 
    if not t['rot'] and max(e)>=(.12 if r['ras'] else .03): bad.append('ext %.2f/%.2f want %.2f/%.2f'%(*r['ext'],t['w'],t['h']))
    d=r['doors']
    if not t['nodoor']: S.append(max(0,1-abs(d-t['doors'])/t['doors']));bad+= [f"doors {d}/{t['doors']}"] if d!=t['doors'] else []
    S.append(max(0,1-abs(r['wins']-t['wins'])/max(1,t['wins'])));bad+=[f"wins {r['wins']}/{t['wins']}"] if r['wins']!=t['wins'] else []
    return sum(S)/len(S),bad,r
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome');p=await b.new_page();p.on('pageerror',lambda e:print('ERR',str(e)[:200]));p.on('console',lambda m:print('C',m.text[:200]) if m.type=='log' else 0)
        await p.goto('http://localhost:4191/w.html');G={};perfect=0
        for f in F:
            try: r=await asyncio.wait_for(p.evaluate('([f,k,w])=>go(f,k,w)',[f,T[f]['kind'],T[f]['w']]),60)
            except Exception as e: r=None;print('X',f,str(e)[:160])
            s,bad,r=score(T[f],r);G.setdefault(f.rsplit('_',1)[0],[]).append(s);perfect+=not bad
            if bad: print(f"{f:18} {s:.2f} {r.get('mode','')} {r.get('from','')} {'ASK' if r.get('asked') else ''} {'RAS' if r.get('ras') and T[f]['kind']!='png' else ''} | {'; '.join(bad)} {r.get('ms','')}ms")
            if PIC and T[f]['kind']=='png':
                u=await p.evaluate('trace()'); open(f'/tmp/t_{f}.jpg','wb').write(base64.b64decode(u.split(',')[1])) if u else print('no trace')
            if PIC: open(f'/tmp/b_{f}.png','wb').write(base64.b64decode((await p.evaluate('pic()')).split(',')[1]))
        for k,v in G.items(): print(f'{k}:{st.mean(v):.2f}',end='  ')
        K={}
        for f in F: K.setdefault(T[f]['kind'],[]).append(G[f.rsplit('_',1)[0]][int(f.rsplit('_',1)[1].split('.')[0])] if not A else 0)
        print();print({k:round(st.mean(v),3) for k,v in K.items()},'perfect',perfect,'/',len(F));await b.close()
asyncio.run(main())
