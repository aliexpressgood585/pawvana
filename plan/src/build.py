import re,shutil,os,subprocess,hashlib,json,sys,base64
# Builds ../ (the published folder) from app/. Run `npm ci` once, then `python3 build.py`.
R=os.path.dirname(os.path.abspath(__file__))+'/';L=R+'.build/';A='app';OUT=R+'../'
os.makedirs(L,exist_ok=True)
if not os.path.lexists(L+'node_modules'): os.symlink(R+'node_modules',L+'node_modules')
SITE='https://aliexpressgood585.github.io/pawvana/plan/'
shutil.rmtree(L+'src',ignore_errors=True);shutil.copytree(R+A,L+'src')
def sub(f,pairs):
    s=open(f).read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]);s=s.replace(a,b)
    open(f,'w').write(s)
def worker(name,src,mod):
    # minify the worker on its own
    m=subprocess.run(['npx','esbuild',L+'src/'+name,'--minify','--target=safari16','--legal-comments=none'],cwd=L,check=True,capture_output=True,text=True).stdout
    open(L+f'src/{mod}.js','w').write('export default '+json.dumps(m,ensure_ascii=False)+';')
def bundled(name,mod):
    # a worker with its imports, as one text
    m=subprocess.run(['npx','esbuild','src/'+name,'--bundle','--format=iife','--minify','--target=safari16','--legal-comments=none','--define:import.meta.url="https://plan.invalid/"'],cwd=L,check=True,capture_output=True,text=True).stdout
    open(L+f'src/{mod}.js','w').write('export default '+json.dumps(m,ensure_ascii=False)+';')
bundled('segwork.js','segtext');bundled('fitwork.js','fittext')
worker('bake.js',0,'baketext');worker('texgen.js',0,'gentext');worker('rt.js',0,'rttext')
sub(L+'src/scene.js',[("const src = await (await fetch(new URL('./bake.js', import.meta.url))).text();","const src = BAKE;")])
s=open(L+'src/scene.js').read();open(L+'src/scene.js','w').write("import BAKE from './baketext.js';\n"+s)
sub(L+'src/textures.js',[("[await (await fetch(new URL('./texgen.js', import.meta.url))).text()]","[GEN]")])
s=open(L+'src/textures.js').read();open(L+'src/textures.js','w').write("import GEN from './gentext.js';\n"+s)
sub(L+'src/trace.js',[("js: await (await fetch(new URL('./rt.js', import.meta.url))).text(),","js: RT,")])
s=open(L+'src/trace.js').read();open(L+'src/trace.js','w').write("import RT from './rttext.js';\n"+s)
sub(L+'src/app.js',[
("const PDFJS = self.PLAN_PDFJS || 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';","const BASE = location.pathname.replace(/\\/?(index\\.html)?$/, '/'), PDFJS = BASE;"),
("fetch(`./p/${lock[1]}.bin`)","fetch(`${BASE}p/${lock[1]}.bin`)"),
("קריאה אוטומטית דורשת כניסה לחשבון Claude.","סריקה או צילום לא נקראים כאן לבד."),
("use('downloads').then(d => { if (!d) return;","use('downloads').then(d => { if (!d && self === top) d = { save: async ({ filename, data }) => { const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); } }; if (!d) return;"),
("/^app\\.test$/.test(location.hostname)","/^(app\\.test|localhost)$/.test(location.hostname)"),
("run('Claude קורא את התוכנית', 'מאתר קירות, פתחים, חדרים ומידות. זה לוקח בערך דקה עד שתיים.');","run('פותח את התמונה', '');"),
])
O=(sys.argv[1].rstrip('/')+'/' if len(sys.argv)>1 else OUT);os.makedirs(O,exist_ok=True)
for f in os.listdir(O):
    if len(sys.argv)>1 and re.match(r'(app|chunk)[\w.-]*\.js$',f): os.remove(O+f)
subprocess.run(['npx','esbuild','src/app.js','--bundle','--splitting','--format=esm','--target=safari16','--outdir='+O,'--entry-names=app-[hash]','--chunk-names=chunk-[hash]','--legal-comments=none','--minify','--metafile=meta.json'],cwd=L,check=True,capture_output=True)
META=json.load(open(L+'meta.json'))['outputs'];NEW=[os.path.basename(k) for k in META]
for f in NEW:
    if True:
        b=open(O+f,'rb').read()
        if '\ufffd'.encode() in b: open(O+f,'wb').write(b.replace('\ufffd'.encode(),b'\\uFFFD'))
n=[f for f in NEW if f.startswith('app-')][0]
# fonts: only the letters the page needs, embedded files next to it
FF=[]
for fam,name,pk,ws in (('Miriam Lib','miriam-libre','miriam-libre',(700,)),('Plex Heb','ibm-plex-sans-hebrew','ibm-plex-sans-hebrew',(400,700))):
    for w in ws:
        for sset,rng in (('hebrew','U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F'),('latin','U+0000-00FF,U+2000-206F,U+2122')):
            src=f'{L}node_modules/@fontsource/{pk}/files/{name}-{sset}-{w}-normal.woff2';dst=f'{name}-{sset}-{w}.woff2'
            os.makedirs(O+'f',exist_ok=True);shutil.copy(src,O+'f/'+dst);FF.append(f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:swap;src:url(./f/{dst}) format("woff2");unicode-range:{rng}}}')
h=open(L+'src/index.html').read()
h,k=re.subn(r'<script type="importmap">.*?</script>\s*','',h,flags=re.S);assert k==1
v=re.search(r':root\{color-scheme:light dark;(.*?)\}',h);plain=re.sub(r'light-dark\((#\w+),#\w+\)',r'\1',v.group(1))
h=h.replace(v.group(0),':root{'+plain+'}\n@supports(color:light-dark(#fff,#000)){'+v.group(0)+'}')
head=f'''<meta property="og:type" content="website"><meta property="og:title" content="מתוכנית לסיור"><meta property="og:description" content="סיור תלת־ממדי במידות אמיתיות, לפי תוכנית האדריכלית."><meta property="og:image" content="{SITE}cover.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="he_IL"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="./icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="./icon.png"><link rel="manifest" href="./app.webmanifest"><meta name="robots" content="noindex">
<style>{"".join(FF)}</style><link rel="modulepreload" href="./{n}">'''
assert '<!--HEAD-->' in h;h=h.replace('<!--HEAD-->',head)
assert './app.js' in h;h=h.replace('./app.js','./'+n)
a='סריקה או צילום. Claude מזהה קירות ופתחים, ובודקים בלשונית ״תוכנית״.';assert a in h
h=h.replace(a,'סריקה ישרה וברורה. הקירות מזוהים לבד, ואתם כותבים את הרוחב הכולל.')
open(O+'index.html','w').write(h)
open(O+'icon.svg','w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30"><rect width="30" height="30" fill="#fff"/><path d="M4 27V9.500L15 4l11 5.500V27z" fill="#f5d547"/><path d="M4 27V9.500L15 4l11 5.500V27zM11.500 27V17h7v10" fill="none" stroke="#18222b" stroke-width="2"/></svg>')
open(O+'app.webmanifest','w').write(json.dumps({"name":"מתוכנית לסיור","short_name":"לסיור","lang":"he","dir":"rtl","start_url":"./","display":"standalone","background_color":"#ffffff","theme_color":"#ffffff","icons":[{"src":"icon.png","sizes":"512x512","type":"image/png"}]},ensure_ascii=False))
import cairosvg;cairosvg.svg2png(url=O+'icon.svg',write_to=O+'icon.png',output_width=512)
for f in ['pdf.min.js','pdf.worker.min.js']:
    if not os.path.exists(O+f): shutil.copy(OUT+f,O+f)
if not os.path.exists(O+'p'): shutil.copytree(OUT+'p',O+'p')
for f in ('catalog.jpg','chairs.jpg','pt.wasm','font400.ttf','font700.ttf'): shutil.copy(R+A+'/'+f,O+f)
os.makedirs(O+'draco',exist_ok=True)
for f in ['draco_decoder.wasm','draco_wasm_wrapper.js','draco_decoder.js']: shutil.copy(L+'node_modules/three/examples/jsm/libs/draco/gltf/'+f,O+'draco/'+f)
if not os.path.exists(O+'dwg'): shutil.copytree(OUT+'dwg',O+'dwg')
if not os.path.exists(O+'cover.jpg'): shutil.copy(OUT+'cover.jpg',O+'cover.jpg')
for f in sorted(os.listdir(O)):
    if os.path.isfile(O+f): print(f,os.path.getsize(O+f),end=' | ')
print('gz',subprocess.run(f'gzip -c {O+n} | wc -c',shell=True,capture_output=True,text=True).stdout.strip(),re.findall(r'https?://(?!aliexpressgood585)[^"\'\s)<]+',h))
