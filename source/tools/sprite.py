# 网页用的声音：一声一声用代码合成，拼成一条，附一张时间表。用法：python3 tools/sprite.py
# 然后 ffmpeg -y -i out/sprite.wav -c:a aac -b:a 96k public/sound/s.m4a
import json,os,wave,numpy as np
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); os.makedirs('out',exist_ok=True)
R=48000; g=np.random.default_rng(8)
def bp(x,lo,hi): F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/R); F*=np.exp(-(np.log2(np.maximum(f,1)/np.sqrt(lo*hi))/(np.log2(hi/lo)/2))**2); y=np.fft.irfft(F,len(x)); return y/np.abs(y).max()
sm=lambda x,a,b:(lambda k:k*k*(3-2*k))(np.clip((x-a)/(b-a),0,1))
def crinkle(d,dens,lo=1200,hi=9000):
    m=int(d*R); x=np.zeros(m); k=max(1,int(d*dens))
    for i in g.integers(0,m,k): x[i]+=g.normal()*g.random()**2
    y=np.convolve(x,g.normal(size=260)*np.exp(-np.arange(260)/45))[:m]; y=bp(y,lo,hi); u=np.arange(m)/m; return y*np.sin(np.pi*np.clip(u,0,1))**.5
def thud(f,d=.12,k=40): u=np.arange(int(d*R))/R; return np.sin(6.2832*f*u*(1-u*1.2))*np.exp(-k*u)
def slap(d=.09): m=int(d*R); return bp(g.normal(size=m+4000),500,5000)[:m]*np.exp(-np.arange(m)/R*60)
def bell(f,d=.6,k=7): u=np.arange(int(d*R))/R; return (np.sin(6.2832*f*u)+.3*np.sin(6.2832*f*2.76*u)*np.exp(-u*12))*np.exp(-u*k)*np.minimum(1,u*400)
def click(f=2600): m=int(.03*R); return bp(g.normal(size=m+3000),f*.6,f*1.7)[:m]*np.exp(-np.arange(m)/R*180)
def key(v=1): m=int(.12*R); x=np.zeros(m); q=click(3100); x[:len(q)]+=q; w=thud(210,.08,60); x[:len(w)]+=w*.8; q=click(2100)*.5; j=int(.055*R); x[j:j+len(q)]+=q; return x
def air(d,lo,hi): m=int(d*R); return bp(g.normal(size=m),lo,hi)*np.sin(np.pi*np.arange(m)/m)**1.6

S={}
def mix(d,*L):
    x=np.zeros(int(d*R))
    for s,y,v in L: i=int(s*R); y=y[:max(0,len(x)-i)]; x[i:i+len(y)]+=y*v
    return x
for i in range(4): S[f'key{i}']=mix(.16,(0,key(),.75))
for i,f in enumerate((110,150,190)): S[f'step{i}']=mix(.2,(0,thud(f,.1,36),.5),(0,crinkle(.07,500),.14))
for i,f in enumerate((82,105,125)): S[f'big{i}']=mix(.4,(0,slap(.09),.8),(0,thud(f,.3,14),.8))
for i,f in enumerate((330,440,523.25)):
    S[f'in{i}']=mix(1.4,(0,slap(.08),.55),(0,thud(95,.2,20),.35),(.05,bell(f*2,1.2,3),.10))
    m=int(.95*R); u=np.arange(m)/R; e=sm(u,0,.08)*(1-sm(u,.85,.95)); S[f'ring{i}']=np.sin(6.2832*np.cumsum(f*2**(u/.95))/R)*e*(.6+.4*np.sin(u*38))*.07+bp(g.normal(size=m),4000,12000)*e*(.5+.5*np.abs(np.sin(u*19)))*.08
    m=int(.62*R); u=np.arange(m)/m; S[f'peel{i}']=mix(1.5,(.08,(bp(g.normal(size=m),1500,7500)*(.35+.65*(np.sin(u*170)>-.2)))*np.sin(np.pi*u)**.6,.32),(.05,crinkle(.6,500),.32),(.66,slap(.05),.4),*[(.68+j*.06,bell(f*2*q),.08) for j,q in enumerate((1,1.5,2))])
S['leap']=air(1.0,250,1800)*.38; S['wake']=mix(.8,(0,bell(880,.5,7),.14),(.08,bell(1318.5,.6,6),.11))
sc=[0,3,5,7,10,12,15,17,19]
for i in range(9):
    S[f'buy{i}']=mix(.6,(0,slap(.05),.6),(0,thud(92,.2,18),.6),(0,click(3400),.35),(.02,bell(293.66*2**(sc[i]/12),.5,7)+.6*bell(440*2**(sc[i]/12),.5,8),.17))
    S[f'cancel{i}']=mix(.45,(0,slap(.04),.4),(0,click(1700),.5),(0,thud(150,.12,30),.4),(.02,bell(220*2**(sc[i]/12)*.944,.35,11)+.5*bell(207.65*2**(sc[i]/12),.35,11),.17))
for q in range(3): m=int(.2*R); S[f'tug{q}']=mix(.25,(0,crinkle(.22,700+300*q),.34),(0,bp(g.normal(size=m),300,2500)*np.sin(np.pi*np.arange(m)/m),.24))
m=int(.46*R); u=np.arange(m)/m; z=np.zeros(m); idx=np.cumsum(g.integers(18,90,2400)); idx=idx[idx<m]; z[idx]=g.normal(size=len(idx))*2.2; z=np.convolve(z,g.normal(size=120)*np.exp(-np.arange(120)/22))[:m]; z=z/np.abs(z).max()+.55*bp(g.normal(size=m),1500,9000); S['rip']=mix(.8,(0,z*np.minimum(1,u*30)*(1-u)**.6,.8),(.03,thud(46,.7,6),.7))
S['arm']=mix(.6,(0,thud(240,.06,55),.35),(.2,thud(240,.06,55),.18),(.35,thud(240,.06,55),.1),(0,crinkle(.06,400),.16))
for i,d in enumerate((.48,.48,.44)): m=int(d*R); u=np.arange(m)/m; S[f'tape{i}']=mix(.55,(0,bp(g.normal(size=m),1500+400*i,8000+900*i)*(.25+.75*(np.sin(u*(150+60*i))>0))*np.sin(np.pi*u)**.4,.55),(0,thud(140+30*i,.12,26),.35))
m=int(.35*R); u=np.arange(m)/R; S['snap']=mix(.5,(0,slap(.08),.8),(0,thud(78,.3,13),.8),(.02,click(2600),.6),(.03,crinkle(.35,500),.35),(.03,np.sin(6.2832*np.cumsum(500+260*np.sin(u*58)*np.exp(-u*7))/R)*np.exp(-u*9),.14))
S['stick']=mix(2.2,(0,slap(.07),.7),(0,thud(150,.14,24),.5),*[(.16+i*.09,bell(f,1.8,2.2),.10) for i,f in enumerate((293.66,369.99,440,587.33,739.99))])
S['off']=mix(.5,(0,click(1500),.9),(0,thud(120,.1,34),.6),(.02,np.sin(6.2832*np.cumsum(900*np.exp(-u*9))/R)*np.exp(-u*9),.12))
def bird(n):
    L=[]
    for j in range(n): m=int(.07*R); u=np.arange(m)/R; f=g.uniform(3200,4300); L.append((j*.11,np.sin(6.2832*(f*u+g.uniform(-9000,9000)*u*u))*np.sin(np.pi*u/.07)**2,.06))
    return mix(.6,*L)
for i in range(3): S[f'bird{i}']=bird(2+i)
S['wakeup']=mix(2.6,(0,air(1.5,200,1300),.24),*[(.9+i*.14,bell(f,1.4,2.6),.12) for i,f in enumerate((587.33,739.99,880))])
S['turn']=mix(1.3,(0,air(.9,150,600),.30),(.1,air(.7,900,4000),.16),(.35,np.sin(6.2832*np.cumsum(110-18*np.linspace(0,1,int(.6*R)))/R)*np.sin(np.pi*np.linspace(0,1,int(.6*R)))**1.5,.18))
S['flip']=mix(.5,(0,air(.4,700,3500),.3),(.05,crinkle(.3,350),.3),(.42,slap(.05),.35))
S['breath']=mix(3.6,(.2,air(1.05,180,700),.12),(1.3,air(1.15,260,1100),.09))
# 气氛、放话、时停
def shoutfx(f=65): m=int(.7*R); return mixin(.9,(0,slap(.1),.8),(0,thud(f,.6,7),1),(.0,bp(g.normal(size=m),180,900)*np.exp(-np.arange(m)/R*9),.5))
def stopfx(): m=int(1.1*R); u=np.arange(m)/R; f=np.where(u<.5,90+900*(u/.5)**2,990*np.exp(-(u-.5)*5)); return mixin(1.6,(0,np.sin(6.2832*np.cumsum(f)/R)*np.sin(np.pi*np.minimum(1,u/1.1))**.6,.16),(0,air(1.0,300,2600),.34),(.5,thud(52,.9,5),.9),*[(.62+i*.24,click(2300),.5*.6**i) for i in range(4)])
def mixin(d,*L):
    x=np.zeros(int(d*R))
    for s,y,v in L: i=int(s*R); y=y[:max(0,len(x)-i)]; x[i:i+len(y)]+=y*v
    return x
S['bam0']=shoutfx(65); S['bam1']=shoutfx(49)*1.15; S['stop']=stopfx()
out=[]; T={}; p=0; gap=np.zeros(int(.12*R))
for k,x in S.items(): out+=[gap,x]; p+=len(gap); T[k]=[round(p/R,4),round(len(x)/R,4)]; p+=len(x)
a=np.concatenate(out+[gap]); a=np.tanh(a*1.1); a=a/np.abs(a).max()*.8
w=wave.open('out/sprite.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((a*32767).astype('<i2').tobytes()); w.close(); json.dump(T,open('web/sprite.json','w')); print(len(S),'声',round(p/R,1),'秒')
