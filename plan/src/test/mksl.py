# plans with walls at an angle, drawn as a scan
import math,random,json
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np
F='/home/claude/pawvana/plan/src/app/font700.ttf';S=130;T={}
def plan(n,seed):
    r=random.Random(seed);W,H=r.choice([(11,8),(12,9),(10,8.5)]);c=r.uniform(1.6,2.6);m=round(W*r.uniform(.42,.55),2);dx=r.uniform(1.0,2.4)*r.choice([1,-1]);ow=.22;iw=.1
    walls=[((0,0),(W-c,0),ow),((W-c,0),(W,c),ow),((W,c),(W,H),ow),((W,H),(0,H),ow),((0,H),(0,0),ow),((m,0),(m+dx,H*.55),iw),((0,H*.55),(W,H*.55),iw)] 
    hatch=r.random()<.35;P=90
    im=Image.new('L',(int(W*S+2*P*2),int(H*S+2*P*2)),255);d=ImageDraw.Draw(im);X=lambda p:(p[0]*S+2*P,p[1]*S+2*P)
    def bar(a,b,t,fill):
        l=math.dist(a,b);u=((b[0]-a[0])/l,(b[1]-a[1])/l);n=(-u[1],u[0]);q=[(a[0]-u[0]*t/2,a[1]-u[1]*t/2),(b[0]+u[0]*t/2,b[1]+u[1]*t/2)]
        d.polygon([X((p[0]+s*n[0]*t/2,p[1]+s*n[1]*t/2)) for p,s in [(q[0],1),(q[1],1),(q[1],-1),(q[0],-1)]],fill=fill)
    for a,b,t in walls: bar(a,b,t,30)
    def gap(i,p,w,win):
        a,b,t=walls[i];l=math.dist(a,b);u=((b[0]-a[0])/l,(b[1]-a[1])/l);n=(-u[1],u[0]);s=[(a[0]+u[0]*q,a[1]+u[1]*q) for q in (p-w/2,p+w/2)]
        d.polygon([X((q[0]+k*n[0]*(t/2+.02),q[1]+k*n[1]*(t/2+.02))) for q,k in [(s[0],1),(s[1],1),(s[1],-1),(s[0],-1)]],fill=255)
        if win:
            for k in (-.5,0,.5): d.line([X((q[0]+k*n[0]*t,q[1]+k*n[1]*t)) for q in s],fill=40,width=3)
        else:
            e=(s[0][0]+n[0]*w,s[0][1]+n[1]*w);d.line([X(s[0]),X(e)],fill=40,width=3);A=[]
            for g in range(0,19):
                f=g/18*math.pi/2;A.append(X((s[0][0]+w*(u[0]*math.cos(f)+n[0]*math.sin(f)),s[0][1]+w*(u[1]*math.cos(f)+n[1]*math.sin(f)))))
            d.line(A,fill=40,width=3)
    gap(1,c*math.sqrt(2)/2,1.2,True);gap(5,1.6,.8,False);gap(6,1.2,.8,False);gap(6,W-1.5,.8,False);gap(0,1.8,1.4,True);gap(3,3,1.6,True);gap(4,2,1,False)
    f=ImageFont.truetype(F,34);names=[('סלון',(m/2-.2,H*.22)),('חדר הורים',((m+max(dx,0)+W)/2+.1,H*.36)),('מטבח',(W/2,H*.78))]
    for s,p in names: d.text(X(p),s[::-1],font=f,fill=30,anchor='mm')
    f2=ImageFont.truetype(F,26);y=-.75
    for a,b in [(0,W-c),(W-c,W)]:
        d.line([X((a,y+.2)),X((b,y+.2))],fill=60,width=2);d.text(X(((a+b)/2,y)),str(round((b-a)*100)),font=f2,fill=30,anchor='mm')
    yy=H+.75;d.line([X((0,yy-.2)),X((W,yy-.2))],fill=60,width=2);d.text(X((W/2,yy)),str(round(W*100)),font=f2,fill=30,anchor='mm')
    im=im.rotate(r.uniform(-1.2,1.2),fillcolor=255,resample=Image.BICUBIC).filter(ImageFilter.GaussianBlur(.8));a=np.asarray(im).astype(float)*.93+8+np.random.default_rng(seed).normal(0,6,(im.height,im.width));Image.fromarray(a.clip(0,255).astype('uint8')).convert('RGB').save(f'f/sl_{n}.png')
    T[f'sl_{n}.png']=dict(w=W,h=H,c=c,m=m,dx=dx,ang=round(math.degrees(math.atan2(H*.55,dx)),1),ch=round(c*math.sqrt(2),2))
for i in range(10): plan(i,i+3)
json.dump(T,open('sl.json','w'))
