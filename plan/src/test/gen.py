# made-up Israeli flats with known measures, drawn the way different offices draw
import random,math,json,sys,os
import ezdxf
from shapely.geometry import box,Polygon,LineString
from shapely.ops import unary_union
from shapely import affinity
def flat(r):
    W=round(r.uniform(8,15.5)*20)/20;H=round(r.uniform(6.8,12)*20)/20;R=[]
    def cut(x0,y0,x1,y1,d):
        w,h=x1-x0,y1-y0
        if w*h<9 or d>4 or (w*h<17 and r.random()<.55) or max(w,h)<4.2: R.append([x0,y0,x1,y1]);return
        v=w>h*r.uniform(.85,1.2);L=w if v else h
        c=round(r.uniform(.34,.66)*L*20)/20
        if min(c,L-c)<1.6: R.append([x0,y0,x1,y1]);return
        if v: cut(x0,y0,x0+c,y1,d+1);cut(x0+c,y0,x1,y1,d+1)
        else: cut(x0,y0,x1,y0+c,d+1);cut(x0,y0+c,x1,y1,d+1)
    while True:
        W=round(r.uniform(8,15.5)*20)/20;H=round(r.uniform(6.8,12)*20)/20;R.clear();cut(0,0,W,H,0)
        if 5<=len(R)<=11: break
    out=[]
    if r.random()<.35: # an L shaped building
        c=[q for q in R if (q[0]==0 or q[2]==W) and (q[1]==0 or q[3]==H) and (q[2]-q[0])*(q[3]-q[1])<.2*W*H]
        if c: out=[r.choice(c)];R=[q for q in R if q is not out[0]]
    # edges between rooms, on centre lines
    E=[];n=len(R)
    allr=R+out
    for i,a in enumerate(allr):
        for j,b in enumerate(allr):
            if j<=i: continue
            for ax in (0,1):
                o=1-ax
                for p,q in ((a,b),(b,a)):
                    if abs(p[2+ax]-q[ax])<1e-6:
                        s,e=max(p[o],q[o]),min(p[2+o],q[2+o])
                        if e-s>.02: E.append(dict(v=ax==0,c=p[2+ax],s=s,e=e,r=(i,j)))
    for i,a in enumerate(allr):
        for ax in (0,1):
            o=1-ax
            if a[ax]<1e-6: E.append(dict(v=ax==0,c=0.,s=a[o],e=a[2+o],r=(i,-1)))
            if abs(a[2+ax]-(W,H)[ax])<1e-6: E.append(dict(v=ax==0,c=(W,H)[ax],s=a[o],e=a[2+o],r=(i,-1)))
    isout=lambda i:i==-1 or i>=n
    E=[e for e in E if not(isout(e['r'][0]) and isout(e['r'][1]))]
    names=['סלון','מטבח','חדר הורים','ממ"ד','חדר שינה','חדר ילדים','חדר עבודה','חדר ארונות','חדר כביסה'];small=['חדר רחצה','שירותים','מחסן','מקלחת']
    order=sorted(range(n),key=lambda i:-(R[i][2]-R[i][0])*(R[i][3]-R[i][1]));N={};k=0;s=0
    for i in order:
        A=(R[i][2]-R[i][0])*(R[i][3]-R[i][1])
        if A<6.5 and s<4: N[i]=small[s];s+=1
        else: N[i]=names[k] if k<len(names) else 'חדר %d'%k;k+=1
    ms=next((i for i in N if N[i]=='ממ"ד'),None);te=r.choice([.2,.22,.25,.3]);ti=r.choice([.08,.1,.1,.12])
    for e in E:
        ext=any(isout(i) for i in e['r']);e['ext']=ext;e['t']=te if ext else ti
        if ms in e['r']: e['t']=max(.3,te)
        e['ops']=[]
    # doors: a spanning tree, then the entrance; windows on outer walls
    par=list(range(n));f=lambda i:i if par[i]==i else f(par[i])
    I=[e for e in E if not e['ext']];r.shuffle(I);I.sort(key=lambda e:-(0 in e['r'] or order[0] in e['r']))
    def put(e,L,ty,**k):
        a,b=e['s']+.28,e['e']-.28
        for o in e['ops']: 
            if o['p']+o['l']/2+.1>a and o['p']<(a+b)/2: a=o['p']+o['l']/2+.12
            elif o['p']-o['l']/2-.1<b: b=o['p']-o['l']/2-.12
        if b-a<L: return False
        p=round(r.uniform(a+L/2,b-L/2)*100)/100;e['ops'].append(dict(p=p,l=L,ty=ty,sw=r.choice([1,-1]),hg=r.choice([0,1]),**k));return True
    for e in I:
        i,j=f(e['r'][0]),f(e['r'][1])
        if i!=j and put(e,r.choice([.7,.8,.8,.9]),'door'): par[i]=j
    X=[e for e in E if e['ext']];r.shuffle(X)
    for e in X:
        i=e['r'][0]
        if i==order[0] or n>0 and N.get(i)=='מטבח':
            if put(e,1.,'door'): break
    for e in X:
        i=[q for q in e['r'] if not isout(q)][0];A=(R[i][2]-R[i][0])*(R[i][3]-R[i][1])
        if A<6.5: put(e,.6,'window')
        elif i==order[0] and r.random()<.6: put(e,2.4,'slide')
        else: put(e,r.choice([1.,1.2,1.5,1.8]),'window')
    return dict(W=W,H=H,rooms=[dict(n=N[i],b=R[i]) for i in range(n)],E=E,ti=ti,te=te)
def geom(P):
    S=[];H=[]
    for e in P['E']:
        t=e['t']/2;S.append(box(e['c']-t,e['s']-t,e['c']+t,e['e']+t) if e['v'] else box(e['s']-t,e['c']-t,e['e']+t,e['c']+t))
        for o in e['ops']: 
            a,b=o['p']-o['l']/2,o['p']+o['l']/2;H.append(box(e['c']-t-.001,a,e['c']+t+.001,b) if e['v'] else box(a,e['c']-t-.001,b,e['c']+t+.001))
    full=unary_union(S);W=full.difference(unary_union(H)) if H else full
    A=box(-5,-5,P['W']+5,P['H']+5).difference(full);fr=[g for g in (A.geoms if A.geom_type=='MultiPolygon' else [A])]
    T=[]
    for q in P['rooms']:
        b=q['b'];c=((b[0]+b[2])/2,(b[1]+b[3])/2);g=next((g for g in fr if g.buffer(1e-6).contains(__import__('shapely').geometry.Point(c))),None);T.append(dict(n=q['n'],c=c,a=g.area if g else 0))
    return W,full,T
polys=lambda g:[g] if g.geom_type=='Polygon' else [q for q in getattr(g,'geoms',[]) if q.geom_type=='Polygon']
# ---- one drawing as plain primitives: (kind, layer role, data)
def draw(P,r,st):
    W,full,T=geom(P);D=[]
    ln=lambda L,*p:D.append(('l',L,[tuple(map(float,q)) for q in p]))
    if st['wall']=='outline':
        for g in polys(W):
            for c in [g.exterior,*g.interiors]: D.append(('p','wall',list(c.coords)[:-1]))
    if st['wall']=='lines':
        for g in polys(W):
            for c in [g.exterior,*g.interiors]:
                q=list(c.coords)
                for a,b in zip(q,q[1:]): ln('wall',a,b)
    if st['wall'] in('solid','solidline'):
        for g in polys(W): D.append(('h','wall',[list(c.coords)[:-1] for c in [g.exterior,*g.interiors]]))
        if st['wall']=='solidline':
            for g in polys(W):
                for c in [g.exterior,*g.interiors]: D.append(('p','wall',list(c.coords)[:-1]))
    if st['wall']=='pieces': # every wall a separate rectangle, overlapping at the corners
        for e in P['E']:
            t=e['t']/2;c=[e['s']-t]
            for o in sorted(e['ops'],key=lambda o:o['p']): c+=[o['p']-o['l']/2,o['p']+o['l']/2]
            c.append(e['e']+t)
            for a,b in zip(c[::2],c[1::2]):
                if b-a<.01: continue
                D.append(('p','wall',[(e['c']-t,a),(e['c']+t,a),(e['c']+t,b),(e['c']-t,b)] if e['v'] else [(a,e['c']-t),(b,e['c']-t),(b,e['c']+t),(a,e['c']+t)]))
    if st.get('hatch'):
        for g in polys(W):
            b=g.bounds;k=b[0]-(b[3]-b[1])
            m=min(b[2],1e9)
            while k<m:
                q=LineString([(k,b[1]),(k+b[3]-b[1],b[3])]).intersection(g)
                for s in ([q] if q.geom_type=='LineString' else getattr(q,'geoms',[])):
                    if s.geom_type=='LineString' and s.length>.02: ln('hatch',*s.coords)
                k+=.09
    for e in P['E']:
        t=e['t']/2;at=lambda s,n:(e['c']+n,s) if e['v'] else (s,e['c']+n)
        for o in e['ops']:
            a,b=o['p']-o['l']/2,o['p']+o['l']/2
            if o['ty']=='door':
                h,d=(a,1) if o['hg'] else (b,-1);n0=t*o['sw'];L=o['l'];ds=st['door']
                if ds=='none': continue
                A=[at(h+d*L*math.cos(q/16*math.pi/2),n0+o['sw']*L*math.sin(q/16*math.pi/2)) for q in range(17)]
                D.append(('a','door',dict(c=at(h,n0),r=L,p=A)))
                if ds=='leaf': ln('door',at(h,n0),at(h,n0+o['sw']*L))
                else: D.append(('p','door',[at(h,n0),at(h+d*.04,n0),at(h+d*.04,n0+o['sw']*L),at(h,n0+o['sw']*L)]))
                if st.get('thresh'): ln('door',at(a,-t),at(b,-t));ln('door',at(a,t),at(b,t))
            else:
                for n in ([-t,0,t] if st['win']==3 else [-t,-.03,.03,t]): ln('win',at(a,n),at(b,n))
                if st.get('jamb',1): ln('win',at(a,-t),at(a,t));ln('win',at(b,-t),at(b,t))
                if o['ty']=='slide': m=(a+b)/2;ln('win',at(m,-t),at(m,t))
    for q,t in zip(P['rooms'],T):
        s=st.get('th',.16)
        D.append(('t','text',dict(s=q['n'],p=(t['c'][0],t['c'][1]+.1),h=s,a=0)))
        if st.get('areas'): D.append(('t','text',dict(s='%.1f מ"ר'%t['a'],p=(t['c'][0],t['c'][1]-.25),h=s*.8,a=0)))
    if st.get('furn'):
        for q,t in zip(P['rooms'],T):
            b=q['b'];w,h=b[2]-b[0],b[3]-b[1];m=.25
            def rc(x,y,a,c,L='furn'): D.append(('p',L,[(x,y),(x+a,y),(x+a,y+c),(x,y+c)]))
            if 'חדר' in q['n'] and w>2.6 and h>2.8 and t['a']>7: x,y=b[0]+m+.3,b[1]+m;rc(x,y,1.4,2);rc(x+.1,y+.08,.55,.38);rc(x+.75,y+.08,.55,.38)
            elif q['n']=='סלון' and w>3 and h>3: x,y=b[0]+m+.4,b[1]+m;rc(x,y,2.1,.9);rc(x,y,2.1,.22);rc(x,y,.2,.9);rc(x+1.9,y,.2,.9);rc(x+.5,y+1.4,1.1,.6)
            elif q['n'] in('שירותים','חדר רחצה') : x,y=b[0]+m,b[1]+m;rc(x,y,.4,.18,'san');D.append(('p','san',[(x+.2+.18*math.cos(i/16*6.2832),y+.42+.24*math.sin(i/16*6.2832)) for i in range(16)]))
    if st.get('dims'):
        u=st['du'];f=lambda v:('%.2f'%v if u==1 else str(round(v/u)));x0,y0,x1,y1=full.bounds
        def dim(a,b,k,v,h=.14):
            if v: ln('dim',(k,a),(k,b));[ln('dim',(k-.06,q-.06),(k+.06,q+.06)) or ln('dim',(k-.12,q),(k+.35,q)) for q in(a,b)];D.append(('t','dimtext',dict(s=f(b-a),p=(k-.12,(a+b)/2),h=h,a=90)))
            else: ln('dim',(a,k),(b,k));[ln('dim',(q-.06,k-.06),(q+.06,k+.06)) or ln('dim',(q,k-.12),(q,k+.35)) for q in(a,b)];D.append(('t','dimtext',dict(s=f(b-a),p=((a+b)/2,k+.12),h=h,a=0)))
        dim(x0,x1,y0-1.6,0);dim(y0,y1,x0-1.6,1)
        for q in P['rooms']: # clear sizes inside
            pass
        xs=sorted({e['c'] for e in P['E'] if e['v'] and any(e['s']<.5 for _ in [0])});c=[x0]+[x for x in xs if x0+.4<x<x1-.4]+[x1]
        for a,b in zip(c,c[1:]): dim(a,b,y0-1.,0)
        ys=sorted({e['c'] for e in P['E'] if not e['v'] and e['s']<.5});c=[y0]+[y for y in ys if y0+.4<y<y1-.4]+[y1]
        for a,b in zip(c,c[1:]): dim(a,b,x0-1.,1)
    if st.get('title'):
        x0,y0,x1,y1=full.bounds;X0,Y0,X1,Y1=x0-3,y0-4.2,x1+3,y1+2.5
        D.append(('p','title',[(X0,Y0),(X1,Y0),(X1,Y1),(X0,Y1)]));ln('title',(X0,Y0+1.3),(X1,Y0+1.3));D.append(('t','text',dict(s='תוכנית קומה',p=((X0+X1)/2,Y0+.8),h=.3,a=0)));D.append(('t','text',dict(s='קנ"מ 1:%d'%st.get('sc',50),p=((X0+X1)/2,Y0+.35),h=.2,a=0)))
    if st.get('rot'):
        c,s=math.cos(st['rot']),math.sin(st['rot']);R=lambda p:(p[0]*c-p[1]*s,p[0]*s+p[1]*c)
        for d in D:
            if d[0] in'lp': d[2][:]=[R(p) for p in d[2]]
            elif d[0]=='h': d[2][:]=[[R(p) for p in q] for q in d[2]]
            elif d[0]=='a': d[2]['c']=R(d[2]['c']);d[2]['p']=[R(p) for p in d[2]['p']]
            else: d[2]['p']=R(d[2]['p']);d[2]['a']+=math.degrees(st['rot'])
    return D,T,full
LAY=dict(aia=dict(wall='A-WALL',door='A-DOOR',win='A-GLAZ',text='A-ANNO-TEXT',dim='A-DIMS',dimtext='A-DIMS',hatch='A-WALL-PATT',furn='A-FURN',san='A-SANR',title='A-TTLB'),
 heb=dict(wall='קירות',door='דלתות',win='חלונות',text='טקסט',dim='מידות',dimtext='מידות',hatch='מילוי קירות',furn='ריהוט',san='כלים סניטריים',title='מסגרת'),
 zero={}, num=dict(wall='1',door='3',win='4',text='5',dim='6',dimtext='6',hatch='2',furn='7',san='7',title='8'),
 odd=dict(wall='WALL-NEW',door='D',win='ALUM',text='TXT',dim='DIM',dimtext='DIM',hatch='HATCH',furn='FUR',san='SAN',title='FRAME'))
def dxf(D,st,fn):
    u=st['u'];doc=ezdxf.new(st.get('ver','R2010'));doc.header['$INSUNITS']={.01:5,.001:4,1:6}[u] if st.get('decl',1) else 0;ms=doc.modelspace();L=LAY[st['lay']];lay=lambda k:L.get(k,'0')
    ox,oy=st.get('off',(0,0));Z=lambda p:(p[0]/u+ox,p[1]/u+oy)
    for k in set(L.values()): doc.layers.add(k)
    if st.get('ver')=='R12': doc.encoding='cp1255'
    for i,(k,l,d) in enumerate(D):
        a=dict(layer=lay(l))
        if k=='l': ms.add_line(Z(d[0]),Z(d[1]),dxfattribs=a) if len(d)==2 else ms.add_lwpolyline([Z(p) for p in d],dxfattribs=a)
        elif k=='p':
            if st.get('ver')=='R12': ms.add_polyline2d([Z(p) for p in d],close=True,dxfattribs=a)
            else: ms.add_lwpolyline([Z(p) for p in d],close=True,dxfattribs=a)
        elif k=='h':
            h=ms.add_hatch(dxfattribs=a)
            for j,q in enumerate(d): h.paths.add_polyline_path([Z(p) for p in q],is_closed=True,flags=1 if j==0 else 16)
        elif k=='a':
            c=d['c'];an=[math.degrees(math.atan2(p[1]-c[1],p[0]-c[0])) for p in (d['p'][0],d['p'][8],d['p'][-1])];s,m,e=an;ccw=((m-s)%360)<180
            if not ccw: s,e=e,s
            if st.get('blk') and l=='door':
                n='DR%d'%i;b=doc.blocks.new(n);b.add_arc((0,0),d['r']/u,s,e,dxfattribs=a);ms.add_blockref(n,Z(c),dxfattribs=a)
            else: ms.add_arc(Z(c),d['r']/u,s,e,dxfattribs=a)
        else:
            t=ms.add_text(d['s'],height=d['h']/u,rotation=d['a'],dxfattribs=a);t.set_placement(Z(d['p']),align=ezdxf.enums.TextEntityAlignment.MIDDLE_CENTER)
    doc.saveas(fn)
def pdf(D,st,fn,full):
    from reportlab.pdfgen import canvas
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont
    try: pdfmetrics.getFont('H')
    except Exception: pdfmetrics.registerFont(TTFont('H','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
    k=72/.0254/st['sc'];P=[p for q in D for p in (q[2] if q[0] in'lp' else [z for w in q[2] for z in w] if q[0]=='h' else [q[2]['p']] if q[0]=='t' else q[2]['p'])];x0=min(p[0] for p in P)-1;y0=min(p[1] for p in P)-1;x1=max(p[0] for p in P)+1;y1=max(p[1] for p in P)+1
    c=canvas.Canvas(fn,pagesize=((x1-x0)*k,(y1-y0)*k));Z=lambda p:((p[0]-x0)*k,(p[1]-y0)*k);LW=dict(wall=1.4,door=.5,win=.5,dim=.35,hatch=.25,furn=.35,san=.35,title=.7) if st.get('pens',1) else {}
    for t,l,d in D:
        c.setLineWidth(LW.get(l,.5));g=.55 if st.get('gray') and l in('furn','san','hatch') else 0;c.setStrokeColorRGB(g,g,g)
        if t in'lpa':
            q=d['p'] if t=='a' else d;p=c.beginPath();p.moveTo(*Z(q[0]));[p.lineTo(*Z(z)) for z in q[1:]]
            if t=='p': p.close()
            c.drawPath(p,stroke=1,fill=0)
        elif t=='h':
            p=c.beginPath()
            for q in d: p.moveTo(*Z(q[0]));[p.lineTo(*Z(z)) for z in q[1:]];p.close()
            f=.0 if not st.get('fillg') else st['fillg'];c.setFillColorRGB(f,f,f);c.drawPath(p,stroke=0,fill=1,fillMode=0);c.setFillColorRGB(0,0,0)
        else:
            import re;s=d['s'];s=re.sub(r'\d[\d.,:/]*',lambda m:m.group()[::-1],s[::-1]) if any('א'<=z<='ת' for z in s) else s;c.saveState();c.translate(*Z(d['p']));c.rotate(d['a']);c.setFont('H',d['h']*k*1.35);c.drawCentredString(0,-d['h']*k*.5,s);c.restoreState()
    c.save()
