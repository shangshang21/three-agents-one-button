// 公用画风：平涂 + 排线 + 沸腾的墨线。形状和颜色由别处给。
//
// 做法来源（只学做法，代码自己写）：
//   色阶边界叠笔触噪声、暗部不压黑——AI-All-Round-Bench《秋庭观星画室》
//   反壳描边——threejsresources.com/guides/toon-shading-outlines
// 线稿和实体共用同一个 rise()：同一个顶点，躺着时在纸上，站起来就在街上。

export const COMMON = /* glsl */`
precision highp float;
uniform float uRise;      // 0 躺在纸上，1 站起来
uniform float uFrame;     // 沸腾帧号，一秒跳八次
uniform vec2  uRes;       // 画布像素
uniform float uPx;        // 一个“设计像素”等于多少画布像素
const float KX = .36, KY = .27;   // 纸上斜画法：越靠后越往右上
uniform vec2 uKey[6]; // 被踩下去的键：编号、沉多少
vec3 rise(vec3 p,float a,float b){ if(a>.5) for(int i=0;i<6;i++) if(abs(uKey[i].x-a)<.4) p.y-=uKey[i].y; return p; }
`;

export const NOISE = /* glsl */`
uniform sampler2D uNoise;   // R 云状  G 笔触  B 纸粒  A 细点
`;

// ---------- 实体 ----------
export const fillVS = `
${COMMON}
uniform mat4 uShadowM;
attribute vec3 color; attribute vec4 aK; attribute vec2 aUv;
varying vec3 vC, vN, vW, vL; varying vec4 vK, vS; varying vec2 vU;
void main(){ vec4 w=modelMatrix*vec4(position,1.); w.xyz=rise(w.xyz,aK.x,0.); vL=vW=w.xyz; vC=color; vK=aK; vU=aUv; vN=normalize(mat3(modelMatrix)*normal); vS=uShadowM*w; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const TONE = `
uniform sampler2D uShadow, uDecal; uniform vec3 uInk, uPaper; uniform float uHatch, uShadowOn;
uniform vec4 uPool; uniform vec3 uLampP; uniform vec3 uLampC;          // 台灯：光圈中心和半径、灯头位置、颜色
uniform vec4 uScrP[3]; uniform vec3 uScrN[3]; uniform vec3 uScrC[3];     // 屏：中心、够多远、朝哪、什么颜色
uniform float uDay;
float nz(vec2 p){ return texture2D(uNoise,p).r; }
float sun(vec3 w, vec3 n, float j){ float k=mix(.42,.80,uDay); vec3 d=normalize(vec3(-1.25,k,-1.)); float dz=w.z+10.3; vec2 h=vec2(w.x-1.25*dz,w.y+k*dz)+j*.25; vec2 a=smoothstep(vec2(4.45,5.15),vec2(4.35,5.05),abs(h-vec2(-15.5,10.5))), m=smoothstep(vec2(.16),vec2(.24),abs(h-vec2(-15.5,10.8))); return a.x*a.y*m.x*m.y*step(0.,dz)*smoothstep(.0,.08,dot(n,d))*smoothstep(.25,.7,uDay); }
// 排线：沿固定斜面切物体，线就粘在物体上；间距按屏幕像素挑档，远近一样密
float hatch(vec3 p, vec3 dir, float dens, float amt){
  float s = dot(p, dir);
  float fw = max(fwidth(s), 1e-5);
  float want = uPx*dens*fw;
  float lv = log2(want); float f0 = exp2(floor(lv)); float bl = fract(lv);
  vec2 q = vec2(dot(p, vec3(dir.y,-dir.x,dir.z*.3)), s);
  float wob = (nz(q*.045 + uFrame*.37)-.5)*.9;
  float brk = texture2D(uNoise, vec2(q.x*.12, q.y*.021) + uFrame*.113).g;
  float a = abs(fract(s/(f0*2.)+wob*.35)-.5)*2.*(f0*2.)/fw*.5;
  float b = abs(fract(s/(f0*2.)+wob*.35+.5)-.5)*2.*(f0*2.)/fw*.5;
  float w = uPx*(.55+amt*1.5)*(.55+brk*.95);
  float la = 1.-smoothstep(w-.8, w+.8, a);
  float lb = (1.-smoothstep(w-.8, w+.8, b))*(1.-smoothstep(.35,.95,bl));
  return max(la, lb)*step(.2,brk+amt*.35);
}
float shadowAt(vec4 s, float bias){
  if(uShadowOn<.5) return 0.;
  vec3 q = s.xyz/s.w*.5+.5;
  if(q.x<.002||q.y<.002||q.x>.998||q.y>.998||q.z>1.) return 0.;
  vec2 j = (vec2(nz(q.xy*3.1+uFrame*.21), nz(q.yx*3.7+uFrame*.17))-.5)*.006;
  float v = 0.; vec2 e = vec2(.0007,0.);
  v += step(texture2D(uShadow,q.xy+j+e.xy).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j-e.xy).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j+e.yx).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j-e.yx).r+bias, q.z);
  return smoothstep(.3,.7,v*.25);
}

vec3 grain(vec3 c){ vec2 g=gl_FragCoord.xy/uPx; float a=texture2D(uNoise,g/300.).b,b=texture2D(uNoise,g/900.).r; return c*(1.-(a-.5)*.15-(b-.5)*.09); }
vec3 night(vec3 c){ float l=dot(c,vec3(.3,.55,.15)); return mix(vec3(l),c,.62)*vec3(.41,.29,.47)+vec3(.022,.006,.034); }
// 网点：斜 18 度，tone 越大点越大
float dots(float tone, float size){ vec2 g=gl_FragCoord.xy/(uPx*size); g=mat2(.951,.309,-.309,.951)*g; vec2 q=fract(g)-.5; float r=sqrt(clamp(tone,0.,1.)/3.1416)*1.12, w=.9/(uPx*size); return smoothstep(r+w,r-w,length(q))*step(.02,tone); }
// 返回颜色；D 是要排多少线
vec3 light(vec3 base, vec3 w, vec3 n, float sh, float dark, out float D){
  float j=nz(w.xz*.05+w.y*.07+uFrame*.05)-.5, j2=texture2D(uNoise,vec2(w.x+w.z*.4,w.y+w.z*.7)*.07).g-.5;
  vec3 tl=uLampP-w; float hh=clamp(w.y/uLampP.y,0.,1.); vec2 pc=mix(uPool.xy,uLampP.xz,hh); float r=length(w.xz-pc), R=uPool.z*(1.-hh*.8);
  float ndl=dot(n,normalize(tl)), on=step(w.y,uLampP.y)*uPool.w;
  float pool=smoothstep(R+.06,R-.06,r+j*.7)*on;
  float face=smoothstep(.02,.12,ndl+(j+j2)*.10), lit=pool*face*(1.-sh);
  float pt=clamp(1.-(r-R)/(R*.34+.6),0.,1.)*(1.-pool)*on*face*(1.-sh);
  float form=.60+.40*smoothstep(-.1,.9,n.y)+.12*n.x;                      // 暗处靠朝向分面：顶面亮，侧面暗
  vec3 dk=mix(night(base)*form*1.45, base*vec3(.64,.63,.82)*mix(form,1.,.35), uDay), wm=base*uLampC, c=mix(dk,wm,lit); c=mix(c,mix(dk,wm,.62),dots(pt*.85,5.6));
  D=(1.-lit)*(.30+.34*(1.-smoothstep(.2,.8,n.y)))+pool*(1.-lit)*.22+dark*.6;
  for(int i=0;i<3;i++){ vec4 P=uScrP[i]; if(P.w<.01) continue; vec3 d=w-P.xyz; float q=length(d), f=dot(d/q,uScrN[i]);
    float fc=smoothstep(-.02,.06,dot(n,-d/q)+j2*.08)*smoothstep(-.02,.10,f), k=q/P.w*(1.3-.3*clamp(f,0.,1.))+j*.16;
    float t=clamp((1.-k)*1.9,0.,1.)*fc, a=smoothstep(.93,.97,t);
    vec3 lc=(dot(base,vec3(.3,.55,.15))*.6+base*.4)*uScrC[i]*1.05;
    c=mix(c, max(c*.6,lc), max(a,dots(t*.75,5.6))*(1.-lit*.82)); D-=a*.3*(1.-lit)+t*.12; }
  float sn=sun(w,n,j); c=mix(c,base*vec3(1.36,1.14,.80)+vec3(.09,.045,0.),sn); D=mix(D,D*.62,uDay)*(1.-sn);
  return c; }
`;
export const fillFS = `
${COMMON}
${NOISE}
${TONE}
varying vec3 vC, vN, vW, vL; varying vec4 vK, vS; varying vec2 vU;
void main(){
  vec3 n=normalize(vN); float D; float sh=shadowAt(vS,.0016);
  vec3 base=vC; if(vU.x>-.5){ vec4 t=texture2D(uDecal,vU); base=mix(base,t.rgb,t.a); }
  vec3 c=light(base,vW,n,sh,vK.z,D);
  if(vK.w>.5&&vU.x>-.5){ float y=smoothstep(8.,15.5,vW.y); vec3 sk=mix(vec3(1.,.74,.52),vec3(.66,.76,.90),y); base=mix(base, dot(base,vec3(.3,.55,.15))<.165? sk*vec3(.56,.50,.62):sk, uDay); }
  c=mix(c,base,vK.w); D*=1.-vK.w; float j=nz(vL.xy*.16+vL.z*.11)-.5;
  c*=mix(1.,.84,smoothstep(.60,.66,D+j*.1)); 
  float h1=hatch(vL,vec3(.62,.70,.35),6.4,smoothstep(.3,1.,D)*.75)*smoothstep(.40,.46,D+j*.18);
  float h2=hatch(vL,vec3(-.55,.72,.42),7.4,.35)*smoothstep(.82,.88,D+j*.18);
  c=mix(c,mix(uInk,c*.35,.35),max(h1,h2)*uHatch*.85);
  gl_FragColor=vec4(grain(c),1.); }`;
// ---------- 发光的屏：画出来的界面，像印上去的 ----------
export const scrVS = `varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
export const scrFS = `
${COMMON}
${NOISE}
uniform sampler2D map; uniform float uOn; varying vec2 vU; varying vec3 vW; uniform vec3 uInk; uniform vec4 uFeet[4];
void main(){ vec2 g=gl_FragCoord.xy/uPx; float a=texture2D(uNoise,g/300.).b,b=texture2D(uNoise,g/900.).r;
  vec4 t=texture2D(map,vU); if(t.a<.5) discard; vec3 c=mix(uInk*.8,t.rgb,uOn);
  for(int i=0;i<4;i++){ vec4 q=uFeet[i]; if(q.w<.01) continue; vec2 d=(vW.xz-q.xy)*vec2(1.,1.9); float r=length(d)/q.z; c*=1.-q.w*.80*smoothstep(1.,.25,r); float e=length((vW.xz-q.xy-vec2(.10,.05))*vec2(1.,3.6))/q.z; c*=1.-q.w*.55*smoothstep(.98,.9,e); }
  gl_FragColor=vec4(c*(1.-(a-.5)*.10-(b-.5)*.06),1.); }`;
// ---------- 贴纸：全彩，白边，脚下的光往上打 ----------
export const stkVS = `uniform float uZ; varying vec2 vU; varying vec3 vW; varying float vR; uniform float uCurl,uBend,uTime; uniform vec4 uPeel;  // 顶上翘多少；扭；撕：折线位置、半径、方向
void main(){ vU=uv; vec3 p=position; p.z-=uZ; vR=0.; float k=max(uv.y-.4,0.); p.z+=k*k*uCurl; p.x+=sin(uv.y*5.+uTime*16.)*uBend*uv.y; p.z+=(sin(uv.x*6.+uTime*13.)*.5+.5)*uBend*1.4;
  if(uPeel.y>0.){ vec2 d=normalize(uPeel.zw); float q=dot(p.xy,d), e=q-uPeel.x, R=uPeel.y; if(e>0.){ float a=e/R, nq; if(a<3.14159){ nq=uPeel.x+R*sin(a); p.z+=R*(1.-cos(a)); } else { nq=uPeel.x-(e-3.14159*R); p.z+=2.*R; } p.xy+=d*(nq-q); vR=min(a/3.14159,1.); } }
  vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const stkFS = `
${COMMON}
${NOISE}
uniform sampler2D map; varying vec2 vU; varying vec3 vW; varying float vR; uniform vec4 uUnder; uniform vec3 uUnderC; uniform float uLit,uSide,uMir,uFoot; uniform vec4 uPh;
void main(){ vec4 t=texture2D(map,vU); if(t.a<.5) discard; vec2 g=gl_FragCoord.xy/uPx; float n=texture2D(uNoise,g/300.).b-.5;
  vec3 c=t.rgb; if(!gl_FrontFacing&&uSide>-.5) c=vec3(.93,.89,.82); c*=1.-.35*sin(clamp(vR,0.,1.)*3.1416);
  float h=(vW.y-uUnder.y), u=smoothstep(uUnder.w,0.,h+(texture2D(uNoise,vW.xy*.2).r-.5)*.5);
  c*=mix(.80,1.,uLit); c=mix(c, c*.35+uUnderC*(.25+dot(c,vec3(.33))*.75), floor(u*3.+.5)/3.*.42);
  if(uSide>.5) c=vec3(.86,.79,.68)*mix(.62,1.,uSide-1.)*mix(.85,1.,uLit);
  if(uMir>.5){ vec3 e=cameraPosition, q=e+(vW-e)*(uFoot-e.y)/(vW.y-e.y); vec2 dd=q.xz-uPh.xy, lq=abs(vec2(dd.x*uPh.z-dd.y*uPh.w,dd.x*uPh.w+dd.y*uPh.z)); if(vW.y>uFoot||lq.x>1.70||lq.y>3.70) discard; float a=(1.-smoothstep(.0,.95,uFoot-vW.y))*.42; gl_FragColor=vec4(c*.8,a); return; }
  gl_FragColor=vec4(c*(1.-n*.05),1.); }`;
export const stkDepthFS = `precision highp float; uniform sampler2D map; varying vec2 vU; void main(){ if(texture2D(map,vU).a<.5) discard; gl_FragColor=vec4(1.); }`;

// ---------- 圆东西的外轮廓：反壳 ----------
export const hullVS = /* glsl */`
${COMMON}
${NOISE}
#ifdef DYN
uniform vec2 uObj;
#endif
uniform float uHullPx, uHullBack;
attribute vec4 aK;
varying vec3 vL;
void main(){
  vec4 w = modelMatrix*vec4(position,1.);
  vec3 n = normalize(mat3(modelMatrix)*normal);
  vec2 o = aK.xy;
  #ifdef DYN
  o = uObj;
  #endif
  vL = w.xyz;
  vec3 a = rise(w.xyz, o.x, o.y), b = rise(w.xyz+n*.02, o.x, o.y);
  vec4 ca = projectionMatrix*viewMatrix*vec4(a,1.), cb = projectionMatrix*viewMatrix*vec4(b,1.);
  vec2 d = cb.xy/cb.w-ca.xy/ca.w; d *= uRes; float l = length(d); d = l>1e-6? d/l : vec2(0.);
  float nn = textureLod(uNoise, w.xy*.31+w.z*.17+uFrame*.23, 0.).r;
  float px = uHullPx*uPx*(.55+nn*.95)*clamp(pow(13./ca.w,.35),.55,1.9);
  ca.xy += d*px*2./uRes*ca.w;
  float hb=uHullBack;
  #ifdef DYN
  hb=min(hb,.04);
  #endif
  float ew=ca.w+hb; ca.z=(projectionMatrix[2][2]*(-ew)+projectionMatrix[3][2])/ew*ca.w;
  gl_Position = ca;
}`;
export const hullFS = /* glsl */`
precision highp float;
uniform vec3 uInk; uniform float uHullShow;
varying vec3 vL;
void main(){ if(uHullShow<.01) discard; gl_FragColor = vec4(uInk,1.); }`;

// ---------- 墨线：每段一个实例，屏幕上铺成一条带子 ----------
export const lineVS = /* glsl */`
${COMMON}
${NOISE}
uniform float uDraw;        // 0..1 画到哪了
uniform float uBoil, uMis, uWide, uBias;
#ifdef DYN
uniform vec2 uObj;
#endif
attribute vec3 iA, iB;
attribute vec4 iP;          // 笔画内起止长度、总长、种子
attribute vec4 iQ;          // 粗细、起身先后、折线 z、夜里变白
attribute vec3 iT;          // 起笔、收笔、另一头的起身先后
varying float vS, vU, vPxW, vChalk, vSeed;
#ifdef CLIP
varying float vWy;
#endif
float n1(float x, float s){ return textureLod(uNoise, vec2(x*.071, s), 0.).r-.5; }
void main(){
  float q = clamp((uDraw-iT.x)/max(iT.y-iT.x,1e-5),0.,1.);
  vec4 bad = vec4(2.,2.,2.,1.);
  float lim = q*iP.z;
  if(q<=0.||iP.x>lim){ gl_Position = bad; return; }
  #ifdef DYN
  vec4 a = projectionMatrix*viewMatrix*vec4(rise((modelMatrix*vec4(iA,1.)).xyz,uObj.x,uObj.y),1.);
  vec4 b = projectionMatrix*viewMatrix*vec4(rise((modelMatrix*vec4(iB,1.)).xyz,uObj.x,uObj.y),1.);
  #else
  vec4 a = projectionMatrix*viewMatrix*vec4(rise(iA,iQ.y,iQ.z),1.);
  vec4 b = projectionMatrix*viewMatrix*vec4(rise(iB,iT.z,iQ.z),1.);
  #endif
  float nr = .12;
  if(a.w<nr&&b.w<nr){ gl_Position = bad; return; }
  float ta=0., tb=1.;
  if(a.w<nr) ta=(nr-a.w)/(b.w-a.w); if(b.w<nr) tb=(nr-a.w)/(b.w-a.w);
  vec4 a2=mix(a,b,ta), b2=mix(a,b,tb);
  vec2 sa=a2.xy/a2.w*uRes*.5, sb=b2.xy/b2.w*uRes*.5;
  vec2 d=sb-sa; float L=max(length(d),.001); d/=L; vec2 nn=vec2(-d.y,d.x);
  float seed=iP.w;
  // 起笔收笔都多出去一点，像手快画过了头
  float os=0.,oe=0.;
  if(iP.x<=.0001) os=uPx*(1.5+5.*fract(seed*7.31));
  if(iP.y>=iP.z-.0001) oe=uPx*(1.5+6.*fract(seed*3.17));
  float len01=(iP.y-iP.x)/iP.z;
  float t=position.x;
  float tEnd=min(1., (lim-iP.x)/max(iP.y-iP.x,1e-5));
  t=mix(-os/L, tEnd<1.?tEnd:1.+oe/L, t);
  float u=mix(iP.x,iP.y,clamp(mix(ta,tb,t),-.2,1.2));
  float amp=min(uPx*2.6, L/len01*.022+uPx*.25);
  float wob=n1(u*1.6+seed*31., seed*5.7)*2.2 + n1(u*4.3+seed*11., seed*9.1+uFrame*.173)*uBoil*1.5;
  float e=u/iP.z;
  float press=.38+.62*smoothstep(-.02,.10,e)*(1.-smoothstep(.86,1.04,e));
  #ifdef CORD
  press=1.;
  #endif
  press*=.72+.75*(n1(u*2.1+seed*3., seed*2.3+uFrame*.091)+.5);
  float s2=mix(a2.w,b2.w,.5);
  float wd=iQ.x*uWide*uPx*press*clamp(pow(13./s2,.38),.45,2.2);
  wd=max(wd,.9);
  float pad=1.;
  vec2 p=mix(sa,sb,t)+nn*(wob*amp+position.y*(wd*.5+pad))+vec2(1.5,-1.2)*uPx*uMis;
  float tc=t*a2.w/max(b2.w+t*(a2.w-b2.w),1e-4);
  vec4 c=mix(a2,b2,clamp(tc,0.,1.));
  // 往镜头方向挪几厘米（世界单位），线就压在自己的面上，又不会穿到前面的东西外头
  float ew=max(c.w-uBias,.05); float zz=(projectionMatrix[2][2]*(-ew)+projectionMatrix[3][2])/ew*c.w;
  gl_Position=vec4(p/(uRes*.5)*c.w,zz,c.w);
  #ifdef CLIP
  vWy=(modelMatrix*vec4(mix(iA,iB,clamp(t,0.,1.)),1.)).y;
  #endif
  vS=position.y*(wd*.5+pad); vPxW=wd*.5; vU=u; vChalk=iQ.w; vSeed=seed;
}`;
export const lineFS = /* glsl */`
precision highp float;
uniform vec3 uInk, uChalk; uniform float uNight, uFrame, uLineA; uniform sampler2D uNoise;
varying float vS, vU, vPxW, vChalk, vSeed;
#ifdef CLIP
varying float vWy; uniform float uClipY;
#endif
void main(){
  #ifdef CLIP
  if(vWy>uClipY) discard;
  #endif
  float g=texture2D(uNoise, vec2(vU*.35+vSeed, vS*.03+uFrame*.13)).g;
  float r=vPxW*(.82+g*.36);
  float a=1.-smoothstep(r-.7,r+.7,abs(vS));
  gl_FragColor=vec4(mix(uInk,uChalk,vChalk*uNight), a*uLineA);
}`;

export const depthFS = `precision highp float; void main(){ gl_FragColor=vec4(1.); }`;

// ---------- 最后一道：套色没对准 ----------
export const postVS = `varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`;
export const postFS = `precision highp float; varying vec2 v; uniform sampler2D map,map2; uniform vec2 uRes; uniform float uPx,uSplit,uTwo,uImp,uFast,uFr,uDark,uSepia; uniform vec4 uFoc,uStop; uniform vec3 uInk,uPaper;
float h(float x){ return fract(sin(x*91.7+uFr*13.1)*43758.5); }
vec3 pic(vec2 q, vec2 o, float two){ return two>.5? vec3(texture2D(map2,q-o).r,texture2D(map2,q).g,texture2D(map2,q+o).b) : vec3(texture2D(map,q-o).r,texture2D(map,q).g,texture2D(map,q+o).b); }
void main(){ vec2 asp=vec2(uRes.x/uRes.y,1.), d=(v-uFoc.xy)*asp; float k=smoothstep(uFoc.z,uFoc.w,length(d)); vec2 o=vec2(1.,.35)*uPx*uSplit*(.18+k*2.2)/uRes;
  float e=(v.x-.5)*asp.x+(v.y-.5)*-.32, two=uTwo>.001?step(0.,e):0.; vec3 c=pic(v,o,two);
  c*=1.-.22*smoothstep(.55,1.15,length((v-.5)*vec2(1.5,1.3)));
  if(uTwo>.001){ float g=.011*uTwo, w=.0045; c=mix(c,uPaper,smoothstep(g+.001,g-.001,abs(e))); c=mix(c,uInk,smoothstep(w,w-.001,abs(abs(e)-g-w))); }
  float an=atan(d.y,d.x)*14.; float sl=0.; for(int i=0;i<2;i++){ float f=an*(i==0?2.1:3.7)+float(i)*3., id=floor(f), r0=.42+.35*h(id); sl=max(sl,step(.62,h(id+7.))*smoothstep(r0,r0+.25,length(d))*smoothstep(.5,.1,abs(fract(f)-.5)*(1.3-length(d)*.6))); }
  c=mix(c,uPaper,sl*uFast*.8);
  if(uImp>.01){ float l=dot(c,vec3(.3,.55,.15)); float s=step(.34,l); vec3 q=uImp>1.5? mix(uPaper,uInk,s):mix(uInk,uPaper,s); q=mix(q,uImp>1.5?uInk:uPaper,step(.4,sl)); c=q; }
  // 时停：一圈反色从手机侧键炸开又收回去，剩下的世界没了颜色
  { float l=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(l),c,.10)*vec3(.92,.94,1.08),uStop.w); if(uStop.z>.001){ float d2=length((v-uStop.xy)*asp), in1=smoothstep(uStop.z,uStop.z-.006,d2), rg=smoothstep(.030,.0,abs(d2-uStop.z)); vec3 inv=vec3(1.)-c; inv=mix(inv,inv.brg*vec3(1.1,.9,1.15),.55); c=mix(c,inv,in1); c=mix(c,uPaper,rg*.9); } }
  if(uSepia>.001){ float l=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(.13,.06,.03),vec3(1.,.86,.58),smoothstep(.0,.85,l*1.15)),uSepia*.82); }
  gl_FragColor=vec4(c*(1.-uDark),1.); }`;
