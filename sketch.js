/* sketch.js: the pencil, the guide, and everything that moves.
   The words live in index.html. This file only draws. */
(()=>{
'use strict';

/* ════════════════════════════════════════════════════════════════
   EDIT HERE: the PDFs in site/docs/ and the contact line at the end
   ════════════════════════════════════════════════════════════════ */
const DOCS={
  all:   {file:'docs/application.pdf',          title:'The whole application, as one PDF'},
  letter:{file:'docs/cover-letter.pdf',         title:'Cover letter'},
  cv:    {file:'docs/cv.pdf',                   title:'Curriculum vitae'},
  paper: {file:'docs/document.pdf',             title:'Achievements, an underrated paper and two follow-ups'},
  mtech: {file:'docs/certificate-mtech.pdf',    title:'Master of Technology (5-year integrated), University of Hyderabad'},
  ms:    {file:'docs/certificate-ms.pdf',       title:'Master of Science, The Pennsylvania State University'},
  ref1:  {file:'docs/reference-kapoor.pdf',     title:'Reference letter: Anuj Kapoor, IIM Ahmedabad'},
  ref2:  {file:'docs/reference-moiz.pdf',       title:'Reference letter: Salman Abdul Moiz, University of Hyderabad'},
  ref3:  {file:'docs/reference-chillarige.pdf', title:'Reference letter: Raghavendra Rao Chillarige, University of Hyderabad'}
};
const CONTACT={
  email:'ojaswyajs@gmail.com',
  links:[['github','https://github.com/Ojaswy'],['linkedin','https://www.linkedin.com/in/jish-akella']]
};
/* ════════════════════════════════════════════════════════════════ */

const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const NS='http://www.w3.org/2000/svg';
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const f1=n=>Math.round(n*10)/10;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- a small unsteady hand ---------- */
function rng(s){s=(s>>>0)||1;return()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);}
function wl(r,x1,y1,x2,y2,j){            // one stroke: a little bowed, never quite where it was aimed
  j=j==null?1:j;
  const L=Math.hypot(x2-x1,y2-y1)||1,nx=-(y2-y1)/L,ny=(x2-x1)/L,b=(r()-.5)*Math.min(7,L*.04)*j,k=()=>(r()-.5)*1.8*j;
  return 'M'+f1(x1+k())+' '+f1(y1+k())+'Q'+f1((x1+x2)/2+nx*b)+' '+f1((y1+y2)/2+ny*b)+' '+f1(x2+k())+' '+f1(y2+k());
}
function smooth(p){
  let d='M'+f1(p[0][0])+' '+f1(p[0][1]);
  for(let i=1;i<p.length-1;i++)d+='Q'+f1(p[i][0])+' '+f1(p[i][1])+' '+f1((p[i][0]+p[i+1][0])/2)+' '+f1((p[i][1]+p[i+1][1])/2);
  const l=p[p.length-1];return d+'L'+f1(l[0])+' '+f1(l[1]);
}
function loop(r,cx,cy,rx,ry,turns){      // a circle drawn round something, overshooting where it started
  const n=Math.round(20*(turns||1.12)),a0=-2.5+(r()-.5)*.5,p=[];
  for(let i=0;i<=n;i++){const a=a0+i/20*Math.PI*2,g=1+(i/n-.5)*.09;p.push([cx+Math.cos(a)*rx*g+(r()-.5)*1.4,cy+Math.sin(a)*ry*g+(r()-.5)*1.4]);}
  return smooth(p);
}

/* ════════════════════════════════════════════════════════════════
   THE GUIDE: one puppet, four ways of showing up
   ════════════════════════════════════════════════════════════════ */
const INK='#2a2622',SKIN='#f8d7b5',WHITE='#fffdf6';
const limb=(d,paint,w)=>`<path d="${d}" stroke-width="${w+5.6}"/><path d="${d}" stroke="${paint}" stroke-width="${w}"/>`;
const fist=(x,y)=>`<circle cx="${x}" cy="${y}" r="8.6" fill="${SKIN}" stroke-width="2.6"/>`;
const PENCIL=`<g><path d="M-8 26H8V206H-8Z" fill="url(#pY)"/><path d="M-2.6 32V200" stroke-width="1.4" opacity=".4"/><path d="M-8 16V7Q-8 0 0 0Q8 0 8 7V16Z" fill="#f0a595"/><path d="M-8 16H8V26H-8Z" fill="#d8d2c4"/><path d="M-8 19.5H8M-8 22.6H8" stroke-width="1.3"/><path d="M-8 206L0 232L8 206Z" fill="#f3e2bd"/><path d="M-2.7 223L0 232L2.7 223Z" fill="${INK}"/></g>`;
const eye=cx=>`<g class="eye"><ellipse cx="${cx}" cy="108" rx="13.5" ry="15.5" fill="${WHITE}" stroke-width="2.6"/><g class="pp"><circle cx="${cx+1.2}" cy="109.5" r="8.4" fill="${INK}" stroke="none"/><circle cx="${cx-2}" cy="105.2" r="3.1" fill="${WHITE}" stroke="none"/><circle cx="${cx+4.4}" cy="113.2" r="1.5" fill="${WHITE}" stroke="none"/></g></g>`;
const HEAD=`<g class="bob"><g class="g-head">
<circle cx="60" cy="106" r="9.5" fill="${SKIN}"/><circle cx="180" cy="106" r="9.5" fill="${SKIN}"/>
<path d="M58 94C58 54 86 38 120 38C154 38 182 54 182 94C182 130 156 150 120 150C84 150 58 130 58 94Z" fill="${SKIN}"/>
<path stroke="#ee8d78" stroke-width="2.6" opacity=".85" d="M67 129l5-7M75 131l5-7M83 132l4-6M153 132l4-6M160 131l5-7M168 129l5-7"/>
<g class="eyes-open">${eye(97)}${eye(143)}</g>
<g class="eyes-happy" stroke-width="3.4"><path d="M84 112Q97 95 110 112"/><path d="M130 112Q143 95 156 112"/></g>
<path class="m-smile" d="M110 130Q120 140 130 130"/>
<path class="m-open" d="M109 129Q120 147 131 129Z" fill="#7d3a33"/>
<ellipse class="m-o" cx="120" cy="134" rx="5" ry="6.5" fill="#7d3a33"/>
<path class="m-wavy" d="M108 134q3.8-5 7.6 0t7.6 0 7.6 0"/>
<path d="M54 102C44 58 76 24 122 26C168 24 196 60 186 102C183 94 179 86 174 80L164 94L153 77L140 92L127 75L113 91L100 76L88 91L78 79C70 85 60 93 54 102Z" fill="url(#pH)"/>
<path d="M106 30L98 10L116 24L122 6L130 26Z" fill="url(#pH)"/>
<path d="M74 52Q98 34 132 38M92 64Q112 52 146 56" stroke="#7a6f62" stroke-width="1.6" opacity=".7"/>
<path class="sweat" d="M193 58q8 13 0 18q-8-5 0-18Z" fill="#bcd7ee" stroke-width="2"/>
</g></g>`;
/* the cape he picks up halfway down the page */
const CAPE=`<g class="cape"><path d="M92 154C72 186 62 216 56 246L75 239L92 251L110 240L129 251L147 239L165 251L184 246C178 216 168 186 148 154Z" fill="url(#pB)"/><path d="M86 188Q80 214 78 234M120 170V236M154 188Q160 214 162 234" stroke-width="1.5" opacity=".4"/></g>`;
const KNOT=`<path d="M100 154Q120 165 140 154" stroke="#2c4b8e" stroke-width="5.5"/><circle cx="120" cy="160.5" r="4.6" fill="#4468b8" stroke-width="2"/>`;
const FLAP=`<g class="flap"><path d="M70 126L30 96L44 118L20 124L42 136L26 150L72 148Z" fill="url(#pB)"/></g>`;
function rig(o){
  let s=o.cape?CAPE:'';
  if(o.legs!==false)s+=limb('M101 210L99 248','url(#pN)',15)+limb('M139 210L141 248','url(#pN)',15)
    +`<ellipse cx="94" cy="255" rx="16.5" ry="8.5" fill="${WHITE}" stroke-width="2.6"/><ellipse cx="146" cy="255" rx="16.5" ry="8.5" fill="${WHITE}" stroke-width="2.6"/>`;
  s+=`<ellipse cx="120" cy="152" rx="35" ry="12" fill="url(#pR)"/>
<path d="M89 153Q84 190 89 216Q120 225 151 216Q156 190 151 153Q120 143 89 153Z" fill="url(#pR)"/>
<path d="M103 199Q120 190 137 199" stroke-width="1.6"/>
<path d="M112 160L111 177M128 160L129.5 175" stroke="${WHITE}" stroke-width="2.4"/>`;
  if(o.cape)s+=KNOT;
  if(o.arm==='rest')s+=limb('M93 166L79 190L81 207','url(#pR)',14)+fist(81,212);
  if(o.arm==='hip')s+=limb('M93 166L70 184L86 201','url(#pR)',14)+fist(89,204);
  if(o.arm==='wave')s+=`<g transform="translate(93 166)"><g class="wave">${limb('M0 0L-27 -6L-41 -34','url(#pR)',14)}${fist(-43,-40)}</g></g>`;
  s+=HEAD;
  if(o.pencil)s+=`<g transform="translate(207 26) rotate(4)">${PENCIL}</g>`+limb('M147 166L171 190L193 189','url(#pR)',14)+fist(196,189);
  return s;
}
const SVGA=`xmlns="${NS}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
/* standing in the open, pencil like a staff */
function standSVG(o){
  return `<svg class="guide ${o.expr}" viewBox="0 -4 260 272" ${SVGA}><g class="wob">${rig({arm:o.arm||'wave',pencil:true,cape:o.cape})}</g></svg>`;
}
/* chin on the top edge of a sheet, fingers over it */
function topSVG(o){
  const fing=x0=>[0,1,2,3].map(i=>`<ellipse cx="${x0+i*10.6}" cy="152" rx="5.5" ry="9.5" fill="${SKIN}" stroke-width="2.6"/>`).join('');
  const pen=o.pencil?`<g transform="translate(218 -4) rotate(3)">${PENCIL}</g>${fist(214,128)}`:'';
  return `<svg class="guide ${o.expr}" viewBox="0 -14 260 178" ${SVGA}><g clip-path="url(#clipTop)"><g class="wob"><g class="rise"><g class="tilt" style="--tilt:${o.tilt}deg">${o.cape?FLAP:''}${pen}${rig({legs:false})}</g></g></g></g><g class="wob fingers">${fing(27)}${o.pencil?'':fing(201)}</g></svg>`;
}
/* leaning out from behind the right edge of a sheet */
function sideSVG(o){
  const F=[0,1,2,3].map(i=>`<ellipse cx="132" cy="${124+i*10.6}" rx="9.5" ry="5.5" fill="${SKIN}" stroke-width="2.6"/>`).join('');
  return `<svg class="guide ${o.expr}" viewBox="116 50 176 214" ${SVGA}><g clip-path="url(#clipRight)"><g class="wob"><g class="rise"><g transform="rotate(42 120 230)">${rig({cape:o.cape})}</g></g></g></g><g class="wob fingers">${F}</g></svg>`;
}
/* in the air: head first, one fist out, the pencil dragging behind so its point draws the line.
   Drawn round the head, then shifted so that the pencil point sits at 0,0. */
function flyerSVG(){
  const cape=`<g class="cape-fly"><path d="M-30 36C-70 -4 -130 -26 -194 -14L-177 2L-200 13L-181 25L-202 38C-150 40 -92 36 -40 46Z" fill="url(#pB)"/><path d="M-62 14Q-120 -6 -176 -2M-72 33Q-130 24 -184 26" stroke-width="1.5" opacity=".4"/></g>`;
  const legs=limb('M-108 56L-170 51','url(#pN)',16)+limb('M-108 70L-166 80','url(#pN)',16)
    +`<ellipse cx="-183" cy="50" rx="14" ry="9" fill="${WHITE}" stroke-width="2.6"/><ellipse cx="-179" cy="82" rx="14" ry="9" fill="${WHITE}" stroke-width="2.6"/>`;
  const torso=limb('M-38 54L-106 62','url(#pR)',42);
  const pencil=`<g transform="translate(-40 84) rotate(77) scale(.8)">${PENCIL}</g>`;
  const back=limb('M-58 72L-86 94','url(#pR)',14)+fist(-89,97);
  const front=limb('M-40 60L32 68L92 54','url(#pR)',14)+fist(99,52);
  const head=`<g transform="rotate(-9) translate(-120 -94)" style="--lx:.9;--ly:.1">${HEAD}</g>`;
  const lines=`<path class="zip" d="M-250 30h-52M-262 64h-34M-244 150h-44" stroke-width="2.4"/>`;
  return `<g class="guide e-fly"><g transform="translate(221 -126)">${lines}<g class="wob">${cape}${legs}${torso}${pencil}${back}${front}${head}</g></g></g>`;
}
function buildGuides(){
  $$('[data-pose]').forEach(p=>{
    const o={expr:p.dataset.expr||'',tilt:+p.dataset.tilt||0,pencil:p.hasAttribute('data-pencil'),arm:p.dataset.arm,cape:p.hasAttribute('data-cape')},pose=p.dataset.pose;
    p.innerHTML=pose==='stand'?standSVG(o):pose==='top'?topSVG(o):sideSVG(o);
    if(p.dataset.say){const b=document.createElement('div');b.className='say';b.textContent=p.dataset.say;p.appendChild(b);}
    p.setAttribute('aria-hidden','true');
  });
}

/* only one of him is ever out: the perch nearest the middle of the window */
let peeks=[],stands=[],active=null,talkT=0;
function setActive(p){
  if(p===active)return;
  if(active)active.classList.remove('out','boil','talk');
  active=p;
  if(p){p.classList.add('out','boil');if(p.dataset.say){p.classList.add('talk');clearTimeout(talkT);talkT=setTimeout(()=>p.classList.remove('talk'),900);}eyeDirty=true;}
}
function updatePerch(){
  const vh=innerHeight;let best=null,bd=1e9;
  if(!stands.some(s=>(s._vis||0)>.6)&&!(!RM&&skies.some(S=>S.t>.02&&S.t<.98))){
    for(const p of peeks){
      const r=p.getBoundingClientRect();if(!r.width)continue;
      const c=r.top+r.height/2;if(c<vh*.05||c>vh*.92)continue;
      const d=Math.abs(c-vh*.44);if(d<bd){bd=d;best=p;}
    }
  }
  setActive(best);
}
/* he watches the cursor */
let mx=-1,my=-1,eyeDirty=false;
function updateEyes(){
  if(!eyeDirty||mx<0)return;eyeDirty=false;
  const list=stands.filter(s=>s.classList.contains('out'));if(active)list.push(active);
  for(const p of list){
    const h=$('.g-head',p),g=$('.guide',p);if(!h||!g)continue;
    const r=h.getBoundingClientRect(),dx=mx-(r.left+r.width/2),dy=my-(r.top+r.height/2),l=Math.hypot(dx,dy)||1,k=Math.min(1,l/170);
    let ux=dx/l*k,uy=dy/l*k;
    if(p.dataset.pose==='side'){const a=-42*Math.PI/180,c=Math.cos(a),s=Math.sin(a);[ux,uy]=[ux*c-uy*s,ux*s+uy*c];}
    g.style.setProperty('--lx',ux.toFixed(2));g.style.setProperty('--ly',uy.toFixed(2));
  }
}

/* ════════════════════════════════════════════════════════════════
   THE FLIGHT: a strip of empty paper between two parts. Scrolling
   through it moves him along a line, and the pencil draws the line.
   ════════════════════════════════════════════════════════════════ */
const CLOUD='M0 20q-15 0-15-12q0-12 15-12q4-15 21-15q15 0 19 13q17-4 21 11q13 2 11 13q-2 7-13 7z';
const BOOTH=`<g class="booth"><path d="M-52 0H52" stroke-width="3.4"/>
<path d="M-38 0V-112Q-38 -127 0 -131Q38 -127 38 -112V0Z" fill="url(#pR)"/>
<path d="M-29 -106H29V-93H-29Z" fill="${WHITE}" stroke-width="2"/><text class="ht xs" x="0" y="-95.6" text-anchor="middle">PHONE</text>
<path d="M-28 -84H28V-8H-28Z" fill="${INK}" stroke-width="2"/>
<g class="door"><path d="M-28 -84H28V-8H-28Z" fill="${WHITE}" stroke-width="2"/><path d="M-9.4 -84V-8M9.4 -84V-8M-28 -59H28M-28 -33H28" stroke-width="1.5"/></g>
<path class="burst" d="M48 -96l16 -12M54 -62h20M50 -24l16 10M-46 -118l-12 -12M-52 -70h-16" stroke-width="2.6"/></g>`;
let skies=[],flyRAF=0;
function buildSky(el){
  const W=document.documentElement.clientWidth,H=el.offsetHeight,dir=el.dataset.dir==='left'?-1:1,small=W<700;
  const s=small?.4:.58,by=H*.66,R=small?38:62,A=small?14:28,lam=small?300:520;
  const booth=el.hasAttribute('data-booth'),doLoop=el.hasAttribute('data-loop'),words=el.dataset.banner||'';
  const bX=small?48:Math.max(120,W*.11),gY=by+46,cx=W*(small?.6:.56),r=rng(el.dataset.seed||7);
  el.innerHTML=`<svg ${SVGA} style="left:${-el.getBoundingClientRect().left}px;width:${W}px" viewBox="0 0 ${W} ${H}" aria-hidden="true">
<g class="clouds" stroke="var(--faint)" stroke-width="2"><path class="cl" data-d=".5" transform="translate(${f1(W*.3)} ${f1(H*.2)})" d="${CLOUD}"/><path class="cl" data-d="1" transform="translate(${f1(W*.72)} ${f1(H*.12)}) scale(1.3)" d="${CLOUD}"/><path class="cl" data-d=".3" transform="translate(${f1(W*.9)} ${f1(H*.5)}) scale(.8)" d="${CLOUD}"/></g>
${booth?`<g transform="translate(${f1(bX)} ${f1(gY)}) scale(${small?.72:1})">${BOOTH}</g>`:''}
<ellipse class="shadow" cx="0" cy="${f1(gY+7)}" rx="40" ry="6" fill="${INK}" stroke="none"/>
<path class="trail"/>
${words?`<path class="rope"/><g class="banner"><path class="bn"/><text class="ht" x="18" y="-25">${words}</text></g>`:''}
<g class="fly">${flyerSVG()}</g></svg>`;
  const svg=$('svg',el),trail=$('.trail',svg),S={el,svg,trail,dir,s,H,booth,fly:$('.fly',svg),shadow:$('.shadow',svg),clouds:$$('.cl',svg),boothG:$('.booth',svg),banner:$('.banner',svg),rope:$('.rope',svg),bw:0,u:0,t:0,drawn:-1};
  if(S.banner){S.bw=Math.ceil($('text',S.banner).getComputedTextLength())+46;$('.bn',S.banner).setAttribute('d',`M0 -52H${S.bw}l-13 19l13 19H0Z`);}
  // the line, laid out as if he flew left to right, then mirrored if he does not
  const lead=S.bw?S.bw+60:0,xs=booth?bX+(small?20:30):-(330*s+20)-lead,xe=W+30,p=[];
  const wave=x=>by-A*(1-Math.cos(2*Math.PI*(x-cx)/lam));
  if(booth)p.push([xs,gY-(small?44:60)]);
  for(let x=xs+(booth?46:0);x<(doLoop?cx:xe);x+=14)p.push([x+(r()-.5)*1.6,wave(x)+(r()-.5)*1.6]);
  if(doLoop){
    for(let i=0;i<=28;i++){const a=i/28*Math.PI*2;p.push([cx+R*Math.sin(a)+(r()-.5)*1.4,by-R*(1-Math.cos(a))+(r()-.5)*1.4]);}
    for(let x=cx+14;x<xe;x+=14)p.push([x+(r()-.5)*1.6,wave(x)+(r()-.5)*1.6]);
  }
  p.push([xe,wave(xe)]);
  trail.setAttribute('d',smooth(dir>0?p:p.map(q=>[W-q[0],q[1]])));
  S.L=trail.getTotalLength();trail.style.strokeDasharray=S.L+' '+(S.L+20);
  return S;
}
function skyAim(S){
  const r=S.el.getBoundingClientRect(),vh=innerHeight;
  return RM?.5:clamp((vh*.86-r.top)/(vh*.6+r.height),0,1);
}
function flyTo(S,u){
  const L=S.L,len=u*L,T=S.trail,p=T.getPointAtLength(len),a=T.getPointAtLength(Math.max(0,len-4)),b=T.getPointAtLength(Math.min(L,len+4));
  const ang=Math.atan2(b.y-a.y,b.x-a.x),deg=ang*180/Math.PI,on=u>(S.booth?.03:.003)&&u<.997;
  T.style.strokeDashoffset=f1(L-len);
  const k=S.s*(S.booth?clamp(.3+(u-.03)/.07*.7,.3,1):1);
  S.fly.style.opacity=on?1:0;
  S.fly.setAttribute('transform',S.dir>0?`translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(deg)}) scale(${k.toFixed(3)})`
                                        :`translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(deg-180)}) scale(${(-k).toFixed(3)} ${k.toFixed(3)})`);
  const up=clamp((S.H-p.y)/S.H,0,1);
  S.shadow.setAttribute('cx',f1(p.x+Math.cos(ang)*150*S.s));S.shadow.setAttribute('rx',f1(70*S.s*(1.15-up*.5)));S.shadow.style.opacity=on?(.13-up*.07).toFixed(3):0;
  S.clouds.forEach(c=>{c.style.translate=f1((.5-u)*70*c.dataset.d)+'px 0';});
  if(S.boothG){S.boothG.classList.toggle('shake',u>.0005&&u<.03);S.boothG.classList.toggle('open',u>=.03);}
  if(S.banner){
    const g=40,q1=T.getPointAtLength(Math.max(0,len-g)),q2=T.getPointAtLength(Math.max(0,len-g-S.bw));
    const show=on&&len-g-S.bw>0,ba=Math.atan2(q2.y-q1.y,q2.x-q1.x),c=Math.cos(ba),sn=Math.sin(ba);
    S.banner.style.opacity=S.rope.style.opacity=show?1:0;
    if(show){
      S.banner.setAttribute('transform',`translate(${f1(q1.x)} ${f1(q1.y)}) rotate(${f1(ba*180/Math.PI)})`);
      // from his heels to the two near corners of the banner
      const d=ang-Math.PI,fx=-35*k,fy=-58*k,hx=p.x+Math.cos(d)*fx-Math.sin(d)*fy,hy=p.y+Math.sin(d)*fx+Math.cos(d)*fy;
      const c1=[q1.x+sn*52,q1.y-c*52],c2=[q1.x+sn*14,q1.y-c*14];
      S.rope.setAttribute('d',`M${f1(hx)} ${f1(hy)}L${f1(c1[0])} ${f1(c1[1])}M${f1(hx)} ${f1(hy)}L${f1(c2[0])} ${f1(c2[1])}`);
    }
  }
}
function flyStep(){
  flyRAF=0;let more=false;
  for(const S of skies){
    const d=S.t-S.u;
    if(Math.abs(d)>.0005){S.u+=d*.15;more=true;}else S.u=S.t;
    if(S.u!==S.drawn){flyTo(S,S.u);S.drawn=S.u;}
  }
  if(more)flyRAF=requestAnimationFrame(flyStep);
}
function updateSkies(){for(const S of skies)S.t=skyAim(S);if(!flyRAF)flyRAF=requestAnimationFrame(flyStep);}
function buildSkies(){skies=$$('.sky').map(buildSky);for(const S of skies){S.u=S.t=skyAim(S);flyTo(S,S.u);S.drawn=S.u;}}

/* ════════════════════════════════════════════════════════════════
   PENCIL MARKS: underlines and rings, drawn when you reach them
   ════════════════════════════════════════════════════════════════ */
let marks=[];
function shapeMark(el,i){
  const r=rng(977+i*131),k=el.dataset.m,d=[];
  let svg=$('svg.mk',el);
  if(!svg){svg=document.createElementNS(NS,'svg');svg.setAttribute('class','mk');svg.setAttribute('aria-hidden','true');el.appendChild(svg);}
  // an underline follows the words onto the next line; a ring stays in one piece
  const o=svg.getBoundingClientRect(),boxes=k==='u'?Array.from(el.getClientRects()).filter(b=>b.width>3):[el.getBoundingClientRect()];
  boxes.forEach((b,n)=>{
    const x=b.left-o.left,y=b.top-o.top,w=b.width,h=b.height;
    if(k==='u'){
      d.push(wl(r,x-2,y+h*.93,x+w+3,y+h*.9));
      if(n===boxes.length-1)d.push(wl(r,x+w+1,y+h,x+Math.min(w*.3,26),y+h*.98));
    }else if(k==='o')d.push(loop(r,x+w/2,y+h*.52,w/2+9,h*.5+3,1.14));
    else d.push(wl(r,x-4,y+h*.55,x+w+4,y+h*.5),wl(r,x+w+3,y+h*.63,x-2,y+h*.66));
  });
  if(el.dataset.w)svg.style.setProperty('--mw',el.dataset.w);
  svg.innerHTML=d.map(p=>`<path d="${p}"/>`).join('');
  if(el._done)$$('path',svg).forEach(p=>{p.style.opacity=.92;});
}
const pen=$('#pen');let busy=false;const queue=[];
function finishMark(el){el._done=true;$$('.mk path',el).forEach(p=>{p.style.strokeDasharray='none';p.style.opacity=.92;});}
function drawMark(el,done){
  const paths=$$('.mk path',el),svg=$('svg.mk',el);let i=0;el._done=true;
  (function next(){
    if(i>=paths.length){done();return;}
    const p=paths[i++],L=p.getTotalLength(),dur=Math.min(950,240+L*2.1),t0=performance.now();
    p.style.strokeDasharray=L+' '+(L+10);p.style.strokeDashoffset=L;p.style.opacity=.92;
    (function tick(now){
      const u=Math.min(1,Math.max(0,(now-t0)/dur)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
      p.style.strokeDashoffset=L*(1-e);
      const pt=p.getPointAtLength(L*e),b=svg.getBoundingClientRect();
      pen.style.transform=`translate(${(b.left+pt.x-10).toFixed(1)}px,${(b.top+pt.y-80).toFixed(1)}px) rotate(${(Math.sin(now/45)*2.5).toFixed(1)}deg)`;
      if(u<1)requestAnimationFrame(tick);else next();
    })(t0);
  })();
}
function pump(){
  const el=queue.shift();
  if(!el){busy=false;pen.classList.remove('on');return;}
  busy=true;pen.classList.add('on');drawMark(el,pump);
}
function enqueue(el){
  if(el._done)return;
  if(RM||queue.length>2){finishMark(el);return;}   // scrolling fast: just have them there
  queue.push(el);if(!busy)pump();
}

/* ════════════════════════════════════════════════════════════════
   FIGURES that are counted, not drawn by hand
   ════════════════════════════════════════════════════════════════ */
function prepDraw(){
  $$('svg.draw').forEach(svg=>{
    let i=0;
    $$('path,circle,ellipse,line,rect,text',svg).forEach(el=>{
      const f=el.getAttribute('fill'),filled=f&&f!=='none';
      el.style.setProperty('--i',i++);
      if(el.tagName==='text'||filled)el.classList.add('fade');else{el.setAttribute('pathLength','1');el.classList.add('ln');}
    });
  });
}
/* 354 switched photographs as dots, 46 of them filled */
function buildCensus(){
  const host=$('#census');if(!host)return;
  const r=rng(354),cols=24,n=354,idx=Array.from({length:n},(_,i)=>i);let s='';
  for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}
  const hit=new Set(idx.slice(0,46));
  for(let i=0;i<n;i++){
    const x=f1(8+(i%cols)*10.9+(r()-.5)*1.6),y=f1(8+Math.floor(i/cols)*10.9+(r()-.5)*1.6);
    s+=hit.has(i)?`<circle class="fade" style="--i:${i}" cx="${x}" cy="${y}" r="3.7" fill="var(--red)" stroke="none"/>`
                 :`<circle class="fade" style="--i:${i}" cx="${x}" cy="${y}" r="2.3" fill="none" stroke-width="1.3"/>`;
  }
  host.innerHTML=`<svg class="doodle draw" style="--st:3ms" viewBox="0 0 268 ${Math.ceil(n/cols)*10.9+10}" stroke="currentColor" role="img" aria-label="354 dots, 46 of them filled in red.">${s}</svg>`;
}
/* the results, as bars. The numbers are read from the table in index.html, so that is the place to change them. */
function buildChart(){
  const host=$('#chart'),data=$('#chartdata');if(!host||!data)return;
  const W=Math.max(240,Math.floor(host.clientWidth)),stack=W<520,lab=stack?0:210,bx=stack?2:lab+8,bw=W-bx-3,r=rng(155),h=24;
  const head=$$('thead th',data).slice(1).map(t=>t.textContent),fills=['url(#pK)','url(#pM)','url(#pR)'],on=host.classList.contains('in')?' in':'';
  let html='',i=0;
  $$('tbody',data).forEach(g=>{
    let y=2,s='';
    $$('tr',g).forEach(tr=>{
      const label=$('th',tr).textContent,v=$$('td',tr).map(td=>+td.textContent),tot=v[0]+v[1]+v[2];
      if(stack){y+=18;s+=`<text class="ct fade" style="--i:${i}" x="2" y="${y-6}">${label}</text>`;}
      else s+=`<text class="ct fade" style="--i:${i}" x="${lab}" y="${y+17}" text-anchor="end">${label}</text>`;
      const x=[bx,bx+bw*v[0]/tot,bx+bw*(v[0]+v[1])/tot,bx+bw];
      s+=`<g class="grow" style="--i:${i}">`+v.map((n,k)=>n?`<rect x="${f1(x[k])}" y="${y}" width="${f1(x[k+1]-x[k])}" height="${h}" fill="${fills[k]}" stroke="none"/>`:'').join('')+'</g>';
      s+=`<path class="ln" pathLength="1" style="--i:${i}" d="${wl(r,bx,y,x[3],y,.5)}${wl(r,x[3],y,x[3],y+h,.5)}${wl(r,x[3],y+h,bx,y+h,.5)}${wl(r,bx,y+h,bx,y,.5)}"/>`;
      v.forEach((n,k)=>{
        if(n<5||x[k+1]-x[k]<24)return;
        const mx=f1((x[k]+x[k+1])/2);
        if(k===1)s+=`<rect class="fade" style="--i:${i+5}" x="${mx-12}" y="${y+4}" width="24" height="16" rx="3" fill="#fffdf6" stroke="none"/>`;
        s+=`<text class="cn fade${k===0?' w':''}" style="--i:${i+5}" x="${mx}" y="${y+17.5}" text-anchor="middle">${n}</text>`;
      });
      y+=h+(stack?5:8);i++;
    });
    html+=`<p class="chh">${g.dataset.title}</p><svg class="draw chart${on}" style="--st:85ms" viewBox="0 0 ${W} ${y}" width="${W}" height="${y}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">${s}</svg>`;
  });
  html+='<p class="lg">'+head.map((t,k)=>`<span><svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true"><rect x=".7" y=".7" width="13.6" height="13.6" fill="${fills[k]}" stroke="${INK}" stroke-width="1.4"/></svg>${t}</span>`).join('')+'</p>';
  host.innerHTML=html;
}

/* ════════════════════════════════════════════════════════════════
   THE RAIL: where you are among the five parts
   ════════════════════════════════════════════════════════════════ */
const secIds=['letter','cv','achievements','paper','certificates','references'];
const secs=secIds.map(id=>document.getElementById(id));
const rail=$('#rail'),railA=$$('#rail a');
let tops=[];
function measure(){
  tops=secs.map(s=>s.getBoundingClientRect().top+scrollY);
  tops.push(document.getElementById('end').getBoundingClientRect().top+scrollY);
}
function updateRail(){
  const y=scrollY+innerHeight*.45;let i=-1;
  for(let k=0;k<secs.length;k++)if(y>=tops[k])i=k;
  let p=0;
  if(i>=0)p=Math.min(1,(i+Math.min(1,(y-tops[i])/(tops[i+1]-tops[i])))/(secs.length-1));
  rail.style.setProperty('--p',p.toFixed(4));
  railA.forEach((a,k)=>{a.classList.toggle('done',k<i);a.classList.toggle('cur',k===i);});
}

/* ════════════════════════════════════════════════════════════════
   THE CARD TRICK: Johansson et al. 2005, in ten seconds
   ════════════════════════════════════════════════════════════════ */
function ringAround(c){
  const svg=$('.ring',c),p=$('path',svg),w=c.offsetWidth+24,h=c.offsetHeight+24,r=rng(46);
  p.setAttribute('d',wl(r,3,5,w-3,3)+wl(r,w-3,3,w-4,h-3)+wl(r,w-4,h-3,4,h-4)+wl(r,4,h-4,2,2));
  const L=p.getTotalLength();
  p.style.transition='none';p.style.strokeDasharray=L;p.style.strokeDashoffset=RM?0:L;p.style.opacity=.9;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{p.style.transition='stroke-dashoffset 1.1s ease .35s';p.style.strokeDashoffset=0;}));
}
function initTrick(){
  const trick=$('#trick');if(!trick)return;
  const cards=$$('.card',trick),why=$('#trick-why'),rev=$('#trick-reveal'),q=$('#trick-q'),Q=q.textContent;
  let chosen=null,timers=[];
  const later=(fn,ms)=>timers.push(setTimeout(fn,RM?0:ms));
  const card=f=>cards.find(c=>c.dataset.face===f);
  function reset(){
    timers.forEach(clearTimeout);timers=[];chosen=null;trick.dataset.stage='pick';why.hidden=true;rev.hidden=true;q.textContent=Q;
    cards.forEach(c=>{c.disabled=false;c.className='card';$('.tag',c).textContent='';$('.ring path',c).style.opacity=0;});
  }
  function pick(f){
    if(chosen)return;chosen=f;
    cards.forEach(c=>{c.disabled=true;c.classList.add('down');});
    trick.dataset.stage='deal';q.textContent='Good. One second.';
    later(()=>{trick.dataset.stage='stack';},560);
    later(()=>{card(f).classList.add('gone');const o=card(f==='a'?'b':'a');o.classList.add('dealt');o.classList.remove('down');},1150);
    later(()=>{trick.dataset.stage='why';q.textContent='';why.hidden=false;},1750);
  }
  function reveal(reason){
    const mine=card(chosen),his=card(chosen==='a'?'b':'a');
    why.hidden=true;trick.dataset.stage='reveal';q.textContent='';
    cards.forEach(c=>c.classList.remove('down','gone','dealt'));
    mine.classList.add('yourpick');his.classList.add('handed');
    $('.tag',mine).textContent='you pointed at this one';$('.tag',his).textContent='you were handed this one';
    ringAround(mine);
    const fact='In the 2005 experiment the photograph was switched 354 times, and the switch was noticed on the spot 46 times.';
    if(reason===null){
      $('#trick-verdict').textContent='Caught. That was not the face you pointed at.';
      $('#trick-fact').textContent=fact+' You would have been one of the 46.';
    }else{
      $('#trick-verdict').textContent='That was not the face you pointed at. '+(reason==='hard to say'
        ?'You found it hard to say why, but you did not say it was the wrong one.'
        :'You gave a reason, “'+reason+'”, for the one you had turned down.');
      $('#trick-fact').textContent=fact;
    }
    rev.hidden=false;
  }
  cards.forEach(c=>c.addEventListener('click',()=>pick(c.dataset.face)));
  $$('.chip',trick).forEach(b=>b.addEventListener('click',()=>reveal(b.textContent)));
  $('#trick-caught').addEventListener('click',()=>reveal(null));
  $('#trick-again').addEventListener('click',reset);
}

/* ════════════════════════════════════════════════════════════════
   PDFs open in a viewer on a wide screen, and by themselves on a phone
   ════════════════════════════════════════════════════════════════ */
const viewer=$('#viewer'),vbody=$('#vbody'),vt=$('#vt'),vopen=$('#vopen');let lastFocus=null;
function openDoc(key){
  const d=DOCS[key];if(!d)return;
  lastFocus=document.activeElement;vt.textContent=d.title;
  vbody.innerHTML=`<iframe src="${d.file}#view=FitH" title="${d.title}"></iframe>`;vopen.href=d.file;
  viewer.hidden=false;$('#vx').focus();
}
function closeDoc(){viewer.hidden=true;vbody.innerHTML='';if(lastFocus)lastFocus.focus();}
function initDocs(){
  $$('[data-doc]').forEach(a=>{
    const d=DOCS[a.dataset.doc];if(!d)return;
    a.href=d.file;
    a.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||innerWidth<800)return;
      e.preventDefault();openDoc(a.dataset.doc);
    });
  });
  $('#vx').addEventListener('click',closeDoc);
  viewer.addEventListener('click',e=>{if(e.target===viewer)closeDoc();});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!viewer.hidden)closeDoc();});
  $('#mail').href='mailto:'+CONTACT.email;
  $('#links').innerHTML=`<a href="mailto:${CONTACT.email}">${CONTACT.email}</a>`+CONTACT.links.map(l=>` · <a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('');
}

/* ════════════════════════════════════════════════════════════════ */
function relayout(){marks.forEach(shapeMark);buildChart();buildSkies();measure();frame();}
let ticking=false;
function frame(){ticking=false;updateSkies();updatePerch();updateRail();updateEyes();}
function req(){if(!ticking){ticking=true;requestAnimationFrame(frame);}}

buildGuides();
peeks=$$('.perch');stands=$$('.perch-stand');
prepDraw();buildCensus();buildChart();buildSkies();
marks=$$('.mark');marks.forEach(shapeMark);
pen.style.transformOrigin='10px 80px';
initTrick();initDocs();

const seen=new IntersectionObserver(es=>{
  for(const e of es){if(!e.isIntersecting)continue;seen.unobserve(e.target);
    e.target.classList.add('in');$$('.draw',e.target).forEach(d=>d.classList.add('in'));}
},{rootMargin:'0px 0px -14% 0px',threshold:.15});
$$('.m,.hl,.fig').forEach(el=>seen.observe(el));
const markIO=new IntersectionObserver(es=>{
  for(const e of es){if(!e.isIntersecting)continue;markIO.unobserve(e.target);enqueue(e.target);}
},{rootMargin:'0px 0px -18% 0px',threshold:.9});
marks.forEach(el=>markIO.observe(el));
const standIO=new IntersectionObserver(es=>{
  for(const e of es){
    const t=e.target;t._vis=e.intersectionRatio;
    if(e.intersectionRatio>.25){
      if(!t.classList.contains('out')){t.classList.add('out','boil','talk');setTimeout(()=>t.classList.remove('talk'),900);}
    }else t.classList.remove('out','boil');
  }
  req();
},{threshold:[0,.25,.6,1]});
stands.forEach(s=>standIO.observe(s));

addEventListener('scroll',req,{passive:true});
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;eyeDirty=true;req();},{passive:true});
let rz=0,lastW=innerWidth;
addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(innerWidth!==lastW){lastW=innerWidth;relayout();}else{measure();frame();}},150);});
addEventListener('load',relayout);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(relayout);
measure();frame();
})();
