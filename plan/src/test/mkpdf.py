# the plans of mksl.py as PDF without layers: walls filled, or drawn as two lines
import re,math,random,json,fitz
src=open('mksl.py').read();T=json.load(open('sl.json'));P={}
S=1/.017639  # points per metre at 1:50
def rect(a,b,t):
    l=math.dist(a,b);u=((b[0]-a[0])/l,(b[1]-a[1])/l);n=(-u[1],u[0]);return u,n,l
def make(name,W,H,c,m,dx,fill):
    d=fitz.open();pg=d.new_page(width=(W+4)*S,height=(H+4)*S);X=lambda p:fitz.Point((p[0]+2)*S,(p[1]+2)*S);ow,iw=.22,.1
    walls=[((0,0),(W-c,0),ow,[(1.8,1.4,1)]),((W-c,0),(W,c),ow,[(c*math.sqrt(2)/2,1.2,1)]),((W,c),(W,H),ow,[(3,1.6,1)]),((W,H),(0,H),ow,[(2,1,0)]),((0,H),(0,0),ow,[]),((m,0),(m+dx,H*.55),iw,[(1.6,.8,0)]),((0,H*.55),(W,H*.55),iw,[(1.2,.8,0),(W-1.5,.8,0)])]
    for a,b,t,ops in walls:
        u,n,l=rect(a,b,t);e=t/2 if t==ow else -.0;cuts=sorted((p-w/2,p+w/2,win) for p,w,win in ops);s=-e;at=lambda s,k:X((a[0]+u[0]*s+n[0]*k*t/2,a[1]+u[1]*s+n[1]*k*t/2))
        for q in cuts+[(l+e,None,None)]:
            pts=[at(s,1),at(q[0],1),at(q[0],-1),at(s,-1)]
            if fill: pg.draw_polyline(pts+[pts[0]],color=None,fill=(.2,.2,.2),closePath=True)
            else:
                pg.draw_line(pts[0],pts[1],width=.9);pg.draw_line(pts[3],pts[2],width=.9);
                if q[1]: pg.draw_line(pts[1],pts[2],width=.9)
                if s>0: pg.draw_line(pts[0],pts[3],width=.9)
            if q[1] is None: break
            x,y,win=q
            if win:
                for k in (-1,0,1): pg.draw_line(at(x,k),at(y,k),width=.4)
            else:
                w=y-x;h=X((a[0]+u[0]*x,a[1]+u[1]*x));f=X((a[0]+u[0]*x+n[0]*w,a[1]+u[1]*x+n[1]*w));g=X((a[0]+u[0]*y,a[1]+u[1]*y));pg.draw_line(h,f,width=.4);L=[X((a[0]+u[0]*x+w*(u[0]*math.cos(z)+n[0]*math.sin(z)),a[1]+u[1]*x+w*(u[1]*math.cos(z)+n[1]*math.sin(z)))) for z in [i*math.pi/36 for i in range(19)]];pg.draw_polyline(L,width=.4)
            s=y
    pg.insert_font(fontname='he',fontfile='/home/claude/pawvana/plan/src/app/font400.ttf')
    for s,p in [('סלון',(m/2-.2,H*.22)),('חדר הורים',((m+max(dx,0)+W)/2+.1,H*.36)),('מטבח',(W/2,H*.78))]: pg.insert_text(X(p),s[::-1],fontname='he',fontsize=9)
    for a,b,y in [((0),(W-c),-.8),((W-c),W,-.8),(0,W,H+.8)]:
        pg.draw_line(X((a,y)),X((b,y)),width=.25);[pg.draw_line(X((q,y-.1)),X((q,y+.1)),width=.25) for q in (a,b)];pg.insert_text(X(((a+b)/2-.15,y-.05)),str(round((b-a)*100)),fontname='he',fontsize=8)
    d.save('f/'+name);P[name]=dict(w=W,h=H,c=c,ang=round(math.degrees(math.atan2(H*.55,dx)),1),ch=round(c*math.sqrt(2),2),len=round(math.hypot(dx,H*.55),2))
for i,(k,t) in enumerate(T.items()):
    for f in (1,0): make(f"{'pf' if f else 'pl'}sl_{i}.pdf",t['w'],t['h'],t['c'],t['m'],t['dx'],f)
json.dump(P,open('psl.json','w'))
