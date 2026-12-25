import random,json,os,subprocess,sys
from gen import *
os.makedirs('f',exist_ok=True);T={}
ST=[]
B=dict(wall='outline',door='leaf',win=3,lay='aia',u=.01,dims=1,du=.01,sc=50,furn=1)
def S(kind,name,**k): ST.append((kind,name,{**B,**k}))
S('dxf','base');S('dxf','lines',wall='lines');S('dxf','heb',lay='heb',areas=1);S('dxf','hebmm',lay='heb',u=.001,wall='pieces',win=4);S('dxf','zero',lay='zero',wall='lines');S('dxf','zeronodim',lay='zero',wall='outline',dims=0,furn=0)
S('dxf','num',lay='num',hatch=1);S('dxf','odd',lay='odd',door='rect',thresh=1);S('dxf','solid',wall='solid');S('dxf','solidline',wall='solidline',lay='heb');S('dxf','pieces',wall='pieces',decl=0,u=.001)
S('dxf','meters',u=1,du=1,lay='heb');S('dxf','undecl',decl=0,u=.01,dims=0);S('dxf','rot17',rot=.297);S('dxf','rot90',rot=math.pi/2);S('dxf','rot45',rot=.785,lay='heb',dims=0);S('dxf','far',off=(1.8e7,6.6e7),u=.01);S('dxf','r12',ver='R12',lay='odd',u=.01);S('dxf','block',blk=1,lay='aia',thresh=1);S('dxf','nodoor',door='none');S('dxf','title',title=1,lay='heb',areas=1);S('dxf','hatchheb',hatch=1,lay='heb',title=1);S('dxf','zerohatch',hatch=1,lay='zero')
S('pdf','p50');S('pdf','p100',sc=100,title=1);S('pdf','psolid',wall='solid',sc=50);S('pdf','pgray',wall='solid',fillg=.55,sc=100,areas=1);S('pdf','ponepen',pens=0,sc=50);S('pdf','phatch',hatch=1,sc=50);S('pdf','pmm',du=.001,sc=100,door='rect',thresh=1);S('pdf','pnodim',dims=0,title=1,sc=50);S('pdf','pnodim2',dims=0,sc=100,wall='solid',areas=1);S('pdf','prot',rot=.3,sc=100);S('pdf','ppieces',wall='pieces',sc=50,win=4)
S('png','s1',wall='solid',sc=50,dpi=150);S('png','s2',wall='outline',sc=50,dpi=150);S('png','s3',wall='solid',sc=100,dpi=200,skew=1.3,noise=1);S('png','s4',wall='solidline',sc=100,dpi=150,noise=2,title=1);S('png','s5',wall='outline',sc=50,dpi=130,noise=1);S('png','s6',wall='solid',fillg=.5,sc=100,dpi=200);S('png','s7',wall='solid',sc=50,dpi=120,photo=1)
import numpy as np
for i,(k,n,s) in enumerate(ST):
    for v in range(int(sys.argv[1]) if len(sys.argv)>1 else 2):
        r=random.Random(1000*i+v);P=flat(r);D,t,full=draw(P,r,s);f=f'{n}_{v}.{k}'
        W,_,_=geom(P);ops=[o for e in P['E'] for o in e['ops']];T[f]=dict(kind=k,rot=s.get('rot',0),w=full.bounds[2]-full.bounds[0],h=full.bounds[3]-full.bounds[1],rooms=[dict(n=q['n'],a=round(q['a'],2)) for q in t],doors=sum(o['ty']=='door' for o in ops),wins=sum(o['ty']!='door' for o in ops),nodoor=s['door']=='none',wall=sum(e['e']-e['s'] for e in P['E']))
        if k=='dxf': dxf(D,s,'f/'+f)
        else:
            p='f/'+f if k=='pdf' else '/tmp/x.pdf';pdf(D,s,p,full)
            if k=='png':
                import cv2,fitz
                g=fitz.open(p)[0].get_pixmap(dpi=s['dpi'],colorspace=fitz.csGRAY);a=np.frombuffer(g.samples,np.uint8).reshape(g.h,g.stride)[:,:g.w].copy();R=np.random.RandomState(i*10+v)
                if s.get('skew'): M=cv2.getRotationMatrix2D((g.w/2,g.h/2),s['skew'],1);a=cv2.warpAffine(a,M,(g.w,g.h),borderValue=255)
                if s.get('noise'): a=cv2.GaussianBlur(a,(0,0),.8*s['noise']);x=np.linspace(0,1,g.w);a=np.clip(a.astype(np.float32)*(1-.18*s['noise']*x*.5)+R.normal(0,7*s['noise'],a.shape),0,255).astype(np.uint8)
                if s.get('photo'): h,w=a.shape;q=np.float32([[0,0],[w,0],[w,h],[0,h]]);z=q+np.float32([[w*.05,h*.04],[-w*.02,h*.02],[-w*.03,-h*.03],[w*.02,-h*.01]]);a=cv2.warpPerspective(a,cv2.getPerspectiveTransform(q,z),(w,h),borderValue=170);a=np.clip(cv2.GaussianBlur(a,(0,0),.9)*np.linspace(.95,.7,h)[:,None]+R.normal(0,5,a.shape),0,255).astype(np.uint8)
                cv2.imwrite('f/'+f,a)
json.dump(T,open('truth.json','w'),ensure_ascii=False);print(len(T))
