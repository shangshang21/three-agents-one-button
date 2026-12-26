# 用法：python3 tools/fonts.py 放原字体的文件夹（NotoSansSC.ttf、NotoSerifSC.ttf 两个可变字体）
# 字体子集：用到哪些字就抠哪些字（思源黑体留 400–900 粗细，思源宋体只要 900）
import subprocess,sys,os,re,glob
import tempfile
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; RAW=sys.argv[1].rstrip('/')+'/'; TMP=tempfile.mkdtemp()+'/'
t=''.join(open(f,encoding='utf8').read() for f in glob.glob(R+'src/*.js')+glob.glob(R+'web/*.*') if not f.endswith('.css')); t=re.sub(r'(?m)(?<!:)//.*$|/\*[\s\S]*?\*/','',t)
c=''.join(sorted(set(x for x in t if ord(x)>0x7f)|set(map(chr,range(32,127)))))
os.makedirs(R+'public/fonts',exist_ok=True)
for src,out,ax in (('NotoSansSC.ttf','ui','wght=400:900'),('NotoSerifSC.ttf','serif','wght=900')):
    sm=TMP+out+'-s.ttf'; tm=TMP+out+'-v.ttf'
    subprocess.check_call([sys.executable,'-m','fontTools.subset',RAW+src,'--text='+c,'--layout-features=','--no-hinting','--name-IDs=0,1,2,13,14','--output-file='+sm])
    subprocess.check_call([sys.executable,'-m','fontTools.varLib.instancer',sm,ax,'-o',tm],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    subprocess.check_call([sys.executable,'-m','fontTools.subset',tm,'--text='+c,'--flavor=woff2','--layout-features=','--name-IDs=0,1,2,13,14','--output-file='+R+f'public/fonts/{out}.woff2'])
    print(out,os.path.getsize(R+f'public/fonts/{out}.woff2')//1024,'KB',len(c),'字')
