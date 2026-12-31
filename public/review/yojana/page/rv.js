{ // one quiet red box around the section being looked at, in every screen: the present page (p), variation 1, variation 2 and the final page (f)
const P=parent!==self, $$=(s,r=document)=>[...r.querySelectorAll(s)], [SLUG,WHO]=window.VRL.id.split('|');
const W3=WHO==='3'||WHO==='4', ME=location.hash==='#final'?'f':WHO==='present'?'p':W3?WHO:/@2$/.test(SLUG)?'2':'1', NAME={p:'Present',1:'Variation 1',2:'Variation 2',3:'Variation 3',4:'Variation 4'};





















// phone layouts for the Final page
if(ME==='f'){const s=document.createElement('style');s.textContent='@media (max-width:759px){:is(.zab-d__g,.zab-st,.rc-why__g,.rc-mag,.rc-late,.an-day,.an-last,.pp-lead,.pp-yr,.pp-3,.zkk-late__p,.zkk-tri,.zkk-late__f,ul:has(>li>.zkk-late__c)){display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-template-areas:none!important;height:auto!important}:is(.zab-d__g,.zab-st,.rc-why__g,.rc-mag,.rc-late,.an-day,.an-last,.pp-lead,.pp-yr,.pp-3,.zkk-late__p,.zkk-tri,.zkk-late__f,ul:has(>li>.zkk-late__c))>*{grid-area:auto!important;grid-column:1!important;grid-row:auto!important;width:auto!important;min-width:0!important;max-width:100%!important}.vx-stats{flex-wrap:wrap!important;gap:14px!important}.vx-stats>li{flex:1 1 40%!important;min-width:0!important}#frRole h2.vx-h2{position:static!important;width:auto!important;max-width:100%!important;transform:none!important}:is(#batchesHero,#infographicsHero,#gsbHero) :is(h1,p.sub){width:auto!important;max-width:100%!important;margin-left:0!important;margin-right:0!important;left:0!important;transform:none!important}[data-vs],[data-v3s]{max-width:100vw;overflow-x:clip}.zab-d__l,.zab-d__l>*{margin-left:0!important;margin-right:0!important;left:0!important}.zab-d__l{padding-left:20px!important;padding-right:20px!important;width:auto!important}ul:has(>li>h3.vx-h3+p.vx-p)>li,.v2-w ul>li:has(>h3):has(>p){flex-direction:column!important;align-items:flex-start!important}.v2-w ul>li:has(>h3):has(>p)>:is(h3,p){width:100%!important;max-width:100%!important;position:static!important}[data-vs] :is(h1,h2,h3,h4,p,li,a,span),[data-v3s] :is(p,li,a,span){overflow-wrap:break-word;min-width:0}[data-vs] :is(h1,h2,h3,h4),[data-v3s] :is(h1,h2,h3,h4){overflow-wrap:normal;min-width:0}[data-vs] img,[data-v3s] img{max-width:100%}.yj-map,.yj-map>ul{display:flex!important;flex-direction:column!important}.yj-map li{width:100%!important;max-width:100%!important}.zgf-w{overflow-x:auto!important}.zgf-w>.g{width:720px!important;max-width:none!important}.zgf-w>h2{position:sticky;left:0;width:calc(100vw - 40px)}.rc-mag:has(>.yj-vs){grid-template-columns:minmax(0,1fr)!important}.yj-vs{width:100%!important;table-layout:fixed}.yj-vs tr{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;column-gap:14px}.yj-vs tr>*{grid-column:auto!important;width:auto!important;min-width:0!important;padding-left:6px!important;padding-right:6px!important}.yj-vs tr>th:only-of-type:nth-child(2){grid-column:1/-1!important;grid-row:1!important}.yj-vs :is(h3,b,strong,span){writing-mode:horizontal-tb!important;font-size:max(12px,.85em)}.zrc-res__h~ul>li{display:block!important;height:auto!important}.zrc-res__h~ul>li>*{position:static!important;width:auto!important;max-width:100%!important;transform:none!important}.zrc-res__h~ul>li{padding:24px 18px!important}.zrc-res__h~ul>li>*{margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important}.pb-hero__in{grid-template-columns:minmax(0,1fr)!important}.pb-hero__in>*{grid-column:1!important;grid-row:auto!important;width:auto!important;max-width:100%!important;min-width:0!important}.yj-vs :is(thead,tbody,tr){width:100%!important;max-width:none!important}.yj-vs th{display:flex!important;flex-direction:column!important;align-items:center!important;text-align:center!important;min-width:0!important}.yj-vs th>*{width:auto!important;max-width:100%!important;min-width:0!important;margin-left:0!important;margin-right:0!important;position:static!important;transform:none!important}.yj-vs th h3,.yj-vs th b,.yj-vs th strong{font-size:22px!important}.v2-w h2,.v2-w h2+p,[data-vs] h2,[data-v3s] h2{max-width:100%!important}[class*=faq__g]{grid-template-columns:minmax(0,1fr)!important}[class*=faq__g]>*{grid-column:1!important;grid-row:auto!important;width:auto!important;max-width:100%!important;min-width:0!important;margin-left:0!important;margin-right:0!important;padding-left:20px;padding-right:20px}.yj-vs td,.yj-vs td *{font-size:14px!important;line-height:1.45!important;overflow-wrap:anywhere}.as-anat,.pp-anat ul{display:flex!important;flex-direction:column!important;gap:14px;height:auto!important;padding-left:18px!important;padding-right:18px!important}.as-anat>li,.pp-anat li{position:static!important;inset:auto!important;width:auto!important;max-width:100%!important;height:auto!important;transform:none!important;text-align:left!important}.as-nb{position:relative!important;inset:auto!important;width:100%!important;height:420px!important;overflow:hidden!important;order:-1}.as-anat>li svg,.pp-anat li svg{display:none}.pp-anat{display:flex!important;flex-direction:column!important;height:auto!important;overflow:hidden!important}.pp-anat>img{position:static!important;width:100%!important;max-width:100%!important;height:auto!important;transform:none!important}.v2-bar .v2-w{margin:0!important;width:100%!important;max-width:100%!important}.v2-bar ul{overflow-x:auto!important;justify-content:flex-start!important}.v2-bar li{flex:0 0 auto!important}.pp-lead__f{flex-direction:column!important;align-items:stretch!important;height:auto!important}.pp-lead__f>*{width:100%!important;max-width:100%!important;min-width:0!important}.zes-stand{display:flex!important;justify-content:center;height:460px!important;overflow:hidden}.zes-3d{position:relative!important;inset:auto!important;transform:none!important;zoom:.62}.zes-late__g,.zes-more{grid-template-columns:minmax(0,1fr)!important}.zes-late__g>div,.zes-more>*{padding-left:20px;padding-right:20px}.pp-lead__f{position:relative!important;z-index:2;margin-top:10px}.pp-lead__f :is(a,button){font-size:13px!important;padding-left:8px!important;gap:6px!important;justify-content:space-between!important;min-height:48px}.pp-lead__f{margin-bottom:14px}.pp-lead ul>li{height:auto!important}.pp-lead ul{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;gap:24px}.pp-lead ul>li{width:100%!important;flex:0 0 auto!important}.mp-test__pic{height:230px!important;width:100%!important;position:relative!important}.zgf-base{grid-template-columns:minmax(0,1fr)!important;height:auto!important}.zgf-base>*{grid-column:1!important;grid-row:auto!important;min-width:0}.zgf-st{width:auto!important;grid-template-columns:minmax(0,1fr)!important;padding-left:24px!important;padding-right:24px!important}.zgf-su ul.zgf-cap,.zgf-su [class*=zgf-cap]{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;width:auto!important;height:auto!important;position:static!important}.zgf-cap>*{width:auto!important;position:static!important;transform:none!important}.pb-shelf .btn{width:100%!important;padding:0 4px 0 6px!important;gap:4px!important;font-size:11.5px!important}.pb-shelf .btn__label{min-width:max-content}main a.btn--link{white-space:normal!important;max-width:100%!important;height:auto!important}main a.btn--link :is(.btn__label,.btn__t){white-space:normal!important}main a[href^="mailto:"]{max-width:100%!important;font-size:16px!important}main a[href^="mailto:"] span{font-size:16px!important;overflow-wrap:anywhere}.pb-shelf .btn .btn__disc{width:22px!important;height:22px!important}.pb-shelf .btn{font-size:11px!important;grid-template-columns:auto 22px!important;justify-content:center!important}.mp-test__pic{height:auto!important;display:flex;justify-content:center}.mp-test__pic img{position:static!important;transform:none!important;width:190px!important;height:auto!important}.zgf-su [class*=zgf-cap] *{font-size:12.5px!important;overflow-wrap:normal!important;word-break:keep-all!important;hyphens:none!important}main a:has(>svg+span){max-width:100%!important;min-width:0}main a>svg+span{min-width:0;font-size:16px!important;overflow-wrap:anywhere}.pb-shelf a.btn{display:flex!important;align-items:center!important;justify-content:space-between!important;padding:0 4px 0 10px!important}.pb-shelf a.btn .btn__label{display:grid!important;flex:1 0 auto!important;width:auto!important;min-width:max-content!important;max-width:none!important}.pb-shelf a.btn .btn__disc{flex:0 0 22px!important}.zgf-cap{grid-template-columns:repeat(4,minmax(0,1fr))!important;row-gap:10px}.pp-lead ul>li{max-width:300px!important;margin-left:auto!important;margin-right:auto!important}.v2-bar a,.v2-bar button{min-width:max-content!important;flex:0 0 auto!important}.as :is(ul,ol,div):has(>li+li+li){grid-template-columns:minmax(0,1fr)!important}.pb-shelf{grid-template-columns:repeat(2,minmax(0,1fr))!important}.as-main__h,.mp-test,.as-cov{grid-template-columns:minmax(0,1fr)!important}.zus-p{overflow-x:auto!important}.zus-p>*{width:640px!important;max-width:none!important}.pp-lead ul{flex-direction:column!important;align-items:stretch!important}.pp-lead ul>li{width:100%!important;max-width:100%!important}.pp-lead__t b{white-space:nowrap!important}.mp-two__end{flex-direction:column!important}.mp-two__end>span{width:100%!important}}';document.head.append(s)}
// /phone
// phone fit: stack whatever is squeezed
if(ME==='f'){
  const txt=e=>(e.textContent||'').replace(/\s+/g,' ').trim().length;
  const imp=(e,k,v)=>e.style.setProperty(k,v,'important');
  const hid=(e)=>{for(let a=e;a&&a!==document.body;a=a.parentElement){if(a.offsetWidth<=2||a.offsetHeight<=2){const s=getComputedStyle(a);if(s.display!=='inline'&&s.display!=='contents')return true}}return false};
  const fitPhone=()=>{ if(innerWidth>759||localStorage.getItem('nofit'))return; const W=document.documentElement.clientWidth;
    for(let pass=0;pass<3;pass++){ let n=0;
      for(const c of document.body.querySelectorAll('[data-vs] *, [data-v3s] *, [data-vs], [data-v3s]')){
        if(c.closest('header.site,footer,nav,[hidden],.ubc,.tp,.v2-bar,.yj-map,.zgf-w,.yj-vs,.zgf-cap,.pb-shelf,.zus-p,.pp-lead,a,button,.btn,[class*=btn],[class*=calendar]')||/^(svg|path|TABLE|TBODY|TR|SELECT)$/i.test(c.tagName))continue;
        const s=getComputedStyle(c), grid=/grid/.test(s.display), row=/flex/.test(s.display)&&!/column/.test(s.flexDirection);
        if(!grid&&!row)continue; if(/auto|scroll/.test(s.overflowX))continue;
        const R=c.getBoundingClientRect(); if(!R.width)continue;
        const K=[...c.children].filter(k=>{const q=getComputedStyle(k);return q.display!=='none'&&q.position!=='absolute'&&q.position!=='fixed'});
        if(K.length<2&&!grid)continue;
        let long=false,short=false,out=false;
        for(const k of K){const r=k.getBoundingClientRect(),len=txt(k);if(len>50&&r.width<230)long=true;else if(len>8&&r.width<105)short=true;if(r.width&&(r.right>R.right+6||r.width>W+1))out=true}
        if(!long&&!short&&!out)continue;
        if(grid){const to=long||out||R.width<320?'minmax(0,1fr)':'repeat(2,minmax(0,1fr))';if(c.dataset.fit===to)continue;c.dataset.fit=to;
          imp(c,'grid-template-columns',to);imp(c,'grid-template-areas','none');imp(c,'grid-template-rows','none');imp(c,'grid-auto-flow','row');imp(c,'height','auto');
          for(const k of c.children){imp(k,'grid-area','auto');imp(k,'min-width','0');imp(k,'max-width','100%');imp(k,'height','auto');if(to==='minmax(0,1fr)'){imp(k,'width','auto')}}}
        else{if(c.dataset.fit)continue;c.dataset.fit='wrap';imp(c,'flex-wrap','wrap');imp(c,'height','auto');
          for(const k of K){imp(k,'min-width','0');imp(k,'max-width','100%');if(long||out)imp(k,'flex','1 1 100%');else imp(k,'flex','1 1 130px')}}
        n++}
      if(!n)break}
    // narrow text and things wider than the screen, inside the sections taken from a variation
    const roots=[...document.body.querySelectorAll('[data-vs],[data-v3s]')];
    const inCar=e=>{for(let a=e.parentElement;a;a=a.parentElement){if(/auto|scroll/.test(getComputedStyle(a).overflowX))return true}return false};
    for(const root of roots){
      for(const e of [root,...root.querySelectorAll('*')]){
        if(/^(svg|path|IMG|SPAN|B|I|EM|STRONG|A|BR|BUTTON)$/i.test(e.tagName)||e.closest('svg,a,button,.ubc,.zgf-w,.yj-vs,.zus-p')||inCar(e))continue;
        const r=e.getBoundingClientRect(); if(!r.width||hid(e))continue;
        if(r.width>W+2||r.right>W+4&&r.left<W){imp(e,'width','auto');imp(e,'max-width','100%');imp(e,'min-width','0');imp(e,'margin-left','0');imp(e,'margin-right','0');imp(e,'left','0');imp(e,'transform','none')}}
      for(const e of root.querySelectorAll('p,li,h1,h2,h3,h4,blockquote,dd,td')){
        if(txt(e)<24||hid(e)||inCar(e)||e.closest('.zgf-w,.yj-vs,.zus-p'))continue;
        for(let pass=0;pass<2;pass++){ if(e.getBoundingClientRect().width>=W*.74)break;
          for(let a=e;a&&a!==root.parentElement;a=a.parentElement){const s=getComputedStyle(a);if(e.getBoundingClientRect().width>=W*.74)break;
            if(/^li$/i.test(a.tagName)&&a!==e)continue;
            if(parseFloat(s.paddingLeft)>24)imp(a,'padding-left','18px'); if(parseFloat(s.paddingRight)>24)imp(a,'padding-right','18px');
            if(parseFloat(s.marginLeft)>20)imp(a,'margin-left','0'); if(parseFloat(s.marginRight)>20)imp(a,'margin-right','0');
            if(s.position==='absolute'&&a===e)imp(a,'position','static');
            imp(a,'max-width','100%'); if(a.getBoundingClientRect().width<W*.7&&!/flex/.test(getComputedStyle(a.parentElement).display))imp(a,'width','auto')}}}}
    // words or numbers too big for their box
    for(const h of document.body.querySelectorAll('[data-vs] :is(h1,h2,h3,b,strong),[data-v3s] :is(h1,h2,h3,b,strong),main :is(h1,h2,h3)')){
      for(let i=0;i<8&&h.clientWidth&&(h.scrollWidth>h.clientWidth+1||(/^\s*\d{4}\s*$/.test(h.textContent)&&h.getBoundingClientRect().height>parseFloat(getComputedStyle(h).fontSize)*1.8));i++)imp(h,'font-size',parseFloat(getComputedStyle(h).fontSize)*.86+'px')}
  };
  let t=0; const later=()=>{clearTimeout(t);t=setTimeout(fitPhone,200)};
  new MutationObserver(later).observe(document.body,{childList:true,subtree:true}); addEventListener('load',later); addEventListener('resize',later); later(); setTimeout(fitPhone,1500); setTimeout(fitPhone,3500);
}
// the month calendar's style sheet stays in its own variation: bring it along
if(ME==='f'){let asked=false;const cal=()=>{if(asked||!document.querySelector('.ubc'))return;asked=true;if(document.querySelector('style[data-vx=cal]'))return;
  fetch('upcoming-batches-4.html').then(r=>r.text()).then(t=>{const m=t.match(/<style data-vx="cal">([\s\S]*?)<\/style>/);if(!m)return;const s=document.createElement('style');s.dataset.vx='cal';s.textContent=m[1];document.head.append(s)})};
  new MutationObserver(cal).observe(document.body,{childList:true,subtree:true});setTimeout(cal,800)}
// /phonefit
// sections the owner asked to take off the Final page
if(ME==='f'&&/^mains-probable/.test(SLUG)){const s=document.createElement('style');s.textContent='#inside .mp-two{display:none!important}';document.head.append(s)}
const say=m=>{if(P)parent.postMessage({vr:SLUG.replace('@2',''),me:ME,...m},'*')};
let B=[], st={}, hid=new Set(), boxes=true, Z=1, act=-1, mouse=null, quiet=0, E=[], RE=[];
const kids=e=>[...e.children].filter(c=>!/^(TEMPLATE|SCRIPT|NOSCRIPT)$/.test(c.tagName)&&c.id!=='vr-store'&&c.id!=='vr');
const at=p=>p.reduce((e,i)=>e&&kids(e)[i],document.body);
// ---- the final page: the present page with every kept section put in
let MX=null; const cur={}; const want=b=>st[b.k]||(st._fill!=='p'&&b.x?'x':'p'); // a place without a choice is empty until it is filled with the agency's design (_fill)
const eff=(b,v)=>(v==='3'||v==='4')&&b[v]&&b[v].same?String(b[v].same):v, side=(b,v)=>/^[1234x]$/.test(v)&&b[eff(b,v)]||null, unput=r=>{let t;while(t=r.querySelector('template[data-vput]'))t.replaceWith(t.content);return r};
const prep=d=>{
  const all=[]; d.blocks.forEach(b=>[1,2].forEach(n=>{const s=b[n];if(!s)return;s.R=s.rm.map(at).filter(Boolean).map(e=>[e,document.createComment('v')]);s.S=s.sty.map(at).filter(Boolean);s.T=s.attrs.map(([p,k,v])=>[at(p),k,v]).filter(x=>x[0]).map(([e,k,v])=>[e,k,v,e.getAttribute(k)]);s.A=s.add.map(a=>({par:at(a.at),ref:a.ref&&at(a.ref),html:a.html}));all.push(s)}));
  // variation 3: whole new sections in place of the present ones
  const TT3=[[3,d.three],[4,d.four]].filter(x=>x[1]), low=E=>{const L=[...new Set(E)];return L.filter(e=>!L.some(x=>x!==e&&x.contains(e))).sort((x,y)=>x.compareDocumentPosition(y)&4?-1:1)}, plc=[]; const tail=new Map();
  TT3.forEach(([nn,T3])=>{let prev=null;d.blocks.forEach(b=>{const s=b[nn],M=low([...b.p,...((s&&s.p)||[])].map(at).filter(Boolean));if(s&&!s.same){s.R=M.map(e=>[e,document.createComment('v')]);s.S=[];s.T=[];s.A=(s.i||[]).map(n=>({html:T3.html[n],m:document.createComment('n3')}));plc.push([s,M[0]||null,prev])}if(b.p.length)prev=low(b.p.map(at).filter(Boolean)).pop()||prev})});
  // a section taken out of the final page: a thin line in its place, with a button to put it back
  {let prev=null;d.blocks.forEach(b=>{const M=low(b.p.map(at).filter(Boolean));if(!M.length)return;const w=document.createElement('i');w.textContent=b.t;b.x={i:[],R:M.map(e=>[e,document.createComment('v')]),S:[],T:[],A:[{html:'<div class="vr-gone" data-slot="'+b.k+'"><b>'+(d.blocks.indexOf(b)+1)+'. '+w.innerHTML+'</b><span></span><button type="button" data-back="'+b.k+'"></button></div>',m:document.createComment('gone')}]};plc.push([b.x,M[0],prev]);prev=M[M.length-1]})}
  all.forEach(s=>s.A.forEach(a=>{a.m=document.createComment('n');a.ref?a.ref.before(a.m):a.par.append(a.m)}));
  plc.forEach(([s,ref,pv])=>s.A.forEach(a=>{if(ref)ref.before(a.m);else if(pv){(tail.get(pv)||pv).after(a.m);tail.set(pv,a.m)}else document.querySelector('main,.cf-page').prepend(a.m)}));
  d.s3={};TT3.forEach(([nn,T3])=>{const s=d.s3[nn]=document.createElement('style');s.textContent=T3.css;document.head.append(s);s.disabled=true});
  // parts whose look depends on a choice; a wrapper around other sections is left alone
  const own=new Map(); d.blocks.forEach(b=>[1,2].forEach(n=>b[n]&&[...b[n].R.map(x=>x[0]),...b[n].S].forEach(e=>own.set(e,b))));
  d.blocks.forEach(b=>{const L=new Set();[1,2].forEach(n=>b[n]&&[...b[n].R.map(x=>x[0]),...b[n].S].forEach(e=>{if(![...own].some(([x,o])=>o!==b&&x!==e&&e.contains(x)))L.add(e)}));b.L=[...L]});
  // joins between sections of different versions: small rules per page, written against data-m-<section> on the body and data-b on the sections
  d.blocks.forEach(b=>[1,2].forEach(n=>b[n]&&b[n].R.forEach(([e])=>e.setAttribute('data-b',b.k))));
  d.sheets={}; [1,2].forEach(n=>{d.sheets[n]=(d.css[n]||[]).map(css=>{const kf=[],t=css.replace(/@(-webkit-)?keyframes\s+[\w-]+\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g,m=>{kf.push(m);return ''});const s=document.createElement('style');s.textContent=kf.join('\n')+`\n@scope (html) to ([data-n${n}]) {\n${t}\n}`;document.head.append(s);s.disabled=true;return s})});
  const fx=document.createElement('style');fx.id='vr-fix';fx.textContent=(d.fix||'')+'\nbody:is([data-m-hero="3"],[data-m-hero="4"]) [class*="hero_card"]{grid-template-columns:minmax(0,1fr)!important;column-gap:0!important;grid-template-areas:"hero" "strip" "chaps" "body"!important}';document.head.append(fx);
  return d};
const off=b=>{const s=side(b,cur[b.k]);if(!s)return;s.A.forEach(a=>a.el&&a.el.remove());[...s.R].reverse().forEach(([e,c])=>c.isConnected&&c.replaceWith(e));s.T.forEach(([e,k,v,o])=>o==null?e.removeAttribute(k):e.setAttribute(k,o))};
const on=(b,v)=>{const s=side(b,v);if(s){s.R.forEach(([e,c])=>e.isConnected&&e.replaceWith(c));s.T.forEach(([e,k,x])=>x==null?e.removeAttribute(k):e.setAttribute(k,x));
    s.A.forEach(a=>{if(!a.el){const t=document.createElement('template');t.innerHTML=a.html;a.el=document.importNode(unput(t.content).firstElementChild,true);const w=eff(b,v);w>='3'?(a.el.setAttribute('data-n1',''),a.el.setAttribute('data-n2','')):a.el.setAttribute('data-n'+(3-w),'');a.el.setAttribute('data-b',b.k);const F=(b[w]||s).full||[];if([a.el,...a.el.querySelectorAll('[data-vs],[data-v3s]')].some(x=>F.includes(x.dataset.vs??x.dataset.v3s)))a.el.setAttribute('data-full','')}a.m.after(a.el)})}
  b.L.forEach(e=>{e.toggleAttribute('data-n1',eff(b,v)!=='1');e.toggleAttribute('data-n2',eff(b,v)!=='2')});document.body.setAttribute('data-m-'+b.k,v);cur[b.k]=v};
// in the final page a variation 3 section takes the full width of the screen when nothing stands beside it, and touches the one before it
const spread=()=>{const W=document.documentElement.clientWidth,P=['width','max-width','margin-left','margin-right','position','z-index','justify-self','min-width','background-color'];
  $$('[data-full]').forEach(e=>{if(e.dataset.spread){P.forEach(k=>e.style.removeProperty(k));delete e.dataset.spread}
    const r=e.getBoundingClientRect();if(!r.width||(r.width>=W-2&&Math.abs(r.left)<=2))return;e.dataset.spread=1;const set=(k,v)=>e.style.setProperty(k,v,'important');
    set('width',W+'px');set('max-width','none');set('min-width','0');set('justify-self','start');set('margin-right','0');set('position','relative');set('z-index','5');
    set('margin-left',(parseFloat(getComputedStyle(e).marginLeft)||0)-e.getBoundingClientRect().left+'px');
    if(/rgba\(.*, 0\)|transparent/.test(getComputedStyle(e).backgroundColor))set('background-color',getComputedStyle(document.body).backgroundColor)})};
const wide3=()=>{spread();const W=document.documentElement.clientWidth,L=$$(':is(.v3,.v4)[data-b]:not([data-full])');L.forEach(e=>{e.style.width=e.style.marginLeft=e.style.marginTop=''});L.forEach(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e.parentElement),g=/flex|grid/.test(c.display)?parseFloat(c.rowGap)||0:0;if(r.width<W-2&&r.width>W*.76){e.style.width=W+'px';e.style.marginLeft=-r.left+'px'}let q=e.previousElementSibling;while(q&&!q.offsetHeight)q=q.previousElementSibling;if(g&&q&&q.matches('.v3,.v4'))e.style.marginTop=-g+'px'})};
// an empty place stands exactly where the agency's section stands, also where the layout orders its parts by css
const spots=()=>{if(!MX)return;MX.blocks.forEach(b=>{if(cur[b.k]!=='p'&&cur[b.k]){off(b);on(b,'p')}});MX.blocks.forEach(b=>{if(!b.x)return;const e=b.x.R[0][0];if(!e.isConnected)return;const c=getComputedStyle(e);b.x.css='order:'+c.order+(c.gridArea&&!/^auto/.test(c.gridArea)?';grid-area:'+c.gridArea:'')})};
let aim=null; const slots=()=>$$('.vr-gone').forEach(e=>{const m=MX.blocks.find(b=>b.k===e.dataset.slot);if(m.x.css&&e.dataset.at!==m.x.css)e.style.cssText=e.dataset.at=m.x.css;const r=st[e.dataset.slot]==='x';e.classList.toggle('slot',!r);e.classList.toggle('aim',aim===e.dataset.slot);e.children[1].textContent=r?'Removed':aim===e.dataset.slot?'Drop it here':'Drag this section here';e.children[2].textContent=r?'Put back':'Use agency design'});
const build=()=>{if(!MX)return;const L=MX.blocks.filter(b=>cur[b.k]!==want(b));if(!L.length)return;L.forEach(off);L.forEach(b=>on(b,want(b)));[1,2].forEach(n=>{const used=MX.blocks.some(b=>eff(b,cur[b.k])===String(n)&&b[n]);MX.sheets[n].forEach(s=>s.disabled=!used);((MX.marks||{})[n]||[]).forEach(c=>document.body.classList.toggle(c.slice(1),used))});
  {let u=false;for(const n in MX.s3){const y=MX.blocks.some(b=>eff(b,cur[b.k])===n);MX.s3[n].disabled=!y;u=u||y}wide3();if(u){if(window.V3)V3.run();else if(!document.getElementById('v3js')){const j=document.createElement('script');j.id='v3js';j.src='v3.js';document.head.append(j)}$$(':is(.v3-bar,.c-bar) a[href^="#"]').forEach(a=>{const g=a.closest('li')||a;if(a.getAttribute('href').length>1)g.hidden=!document.getElementById(a.getAttribute('href').slice(1))})}}};
// ---- the parts of each section on this screen
const find0=()=>{E=B.map(b=>W3?null:ME==='p'?b.p.map(at):ME==='f'?null:b[ME]?null:(b['at'+ME]||[]).map(at)).map(l=>l&&l.filter(Boolean))};
const els=i=>{const b=B[i];if(W3)return((b[WHO]&&b[WHO].i)||[]).flatMap(n=>$$(`[data-v3s="${n}"]`)).filter(e=>e.offsetHeight);if(E[i])return E[i].filter(e=>e.offsetHeight);
  if(ME==='f'){const m=MX&&MX.blocks[i];if(!m||cur[m.k]==='x')return[];const s=side(m,cur[m.k]);const l=s&&s.A.length?s.A.map(a=>a.el):[];const o=(s?[...s.S]:[...new Set([1,2].flatMap(n=>m[n]?[...m[n].R.map(x=>x[0]),...(m[n].css?m[n].S:[])]:[]))]);return[...l,...(l.length?[]:o)].filter(e=>e&&e.isConnected&&e.offsetHeight)}
  return b[ME].i.flatMap(n=>$$(`[data-vs="${n}"],[data-vsty="${n}"]`)).filter(e=>e.offsetHeight)};
const cs=document.createElement('style');
cs.textContent=`#vr{position:absolute;left:0;top:0;width:100%;height:0;z-index:20}
#vr .b{position:absolute;pointer-events:none}
#vr .b::after{content:"";position:absolute;inset:0;border:calc(1px*var(--z)) dashed rgba(217,45,32,.42)}
#vr .b.on::after{border:calc(3px*var(--z)) solid #D92D20}
#vr .b.d::after,#vr .b.f::after{border-color:transparent}
#vr .b.d.on::after,#vr .b.f.on::after{border:calc(2px*var(--z)) solid #a99f94}
#vr .b.k.on::after{border:calc(3px*var(--z)) solid #1c7a45}
#vr button{all:unset;box-sizing:border-box;cursor:pointer;pointer-events:auto;font:700 14px/1 Mukta,Arial,sans-serif}
#vr button.n{position:absolute;right:0;top:0;zoom:var(--z);min-width:24px;height:24px;padding:0 6px;background:#D92D20;color:#fff;text-align:center;line-height:25px;font-size:13px}
#vr .d button.n,#vr .f button.n{background:#fff;color:#4a4038;box-shadow:0 0 0 1px #a99f94}
#vr .k button.n{background:#1c7a45;color:#fff;box-shadow:none}
#vr .r{position:absolute;left:0;right:0;top:calc(-42px*var(--z));bottom:0}
#vr .s{position:sticky;top:var(--tt);display:flex;justify-content:flex-end;height:0;z-index:1}
#vr .i{pointer-events:auto;zoom:var(--z);flex:none;align-self:flex-start;display:flex;align-items:center;gap:6px;height:42px;padding:0 6px 0 12px;background:#D92D20;color:#fff;white-space:nowrap;font:600 14px/1.2 Mukta,Arial,sans-serif;box-shadow:0 8px 18px -8px rgba(0,0,0,.55)}
#vr .i span{max-width:190px;overflow:hidden;text-overflow:ellipsis;margin-right:4px}
#vr .i button{height:32px;padding:0 14px;border-radius:4px;line-height:33px;background:#fff;color:#8f1a10}
#vr .i button.h{background:transparent;color:#fff;padding:0 8px;text-decoration:underline;text-underline-offset:3px}
#vr button:hover{filter:brightness(.93)}
#vr button:focus-visible{outline:3px solid #1e1a17;outline-offset:2px}
#vr .d .i,#vr .f .i{background:#fff;color:#1e1a17;box-shadow:0 0 0 1px #a99f94,0 6px 16px -8px rgba(0,0,0,.4)}
#vr .d .i button,#vr .f .i button{background:#efeae4;color:#1e1a17}
#vr .d .i button.h,#vr .f .i button.h{background:transparent}
#vr .k .i{background:#1c7a45;color:#fff}#vr .k .i button{background:#fff;color:#14572f}#vr .k .i button.h{background:transparent;color:#fff}
.vr-gone{grid-column:1/-1;width:100%;display:flex;align-items:center;justify-content:center;gap:calc(14px*var(--vz,1));padding:calc(8px*var(--vz,1));background:#f3efe9;color:#4a4038;border:1px dashed #a99f94;font:600 calc(14px*var(--vz,1))/1.3 Mukta,Arial,sans-serif;position:relative;z-index:3}
.vr-gone button{font:inherit;font-weight:700;background:#1e1a17;color:#fff;border:0;border-radius:4px;padding:calc(7px*var(--vz,1)) calc(14px*var(--vz,1));cursor:pointer}
.vr-gone span{font-weight:500}
.vr-gone.slot{flex-wrap:wrap;min-height:calc(120px*var(--vz,1));margin:calc(5px*var(--vz,1)) 0;background:#fff;border:calc(2px*var(--vz,1)) dashed #a99f94}
.vr-gone.slot b{color:#1e1a17;font-size:calc(16px*var(--vz,1))}
.vr-gone.slot button{background:#fff;color:#1e1a17;box-shadow:inset 0 0 0 1px #a99f94}
.vr-gone.aim{background:#e8f4ec;border-color:#1c7a45}.vr-gone.aim button{visibility:hidden}
.vr-off .vr-gone{display:none}
#vr button.g{touch-action:none;cursor:grab;display:flex;align-items:center;gap:7px}#vr button.g svg{width:11px;height:16px;flex:none}
.vr-drag,.vr-drag *{cursor:grabbing!important;user-select:none!important;-webkit-user-select:none!important}
@media(max-width:600px){#vr .i{gap:3px;padding:0 4px 0 9px}#vr .i span{max-width:112px;font-size:13px}#vr .i button{padding:0 9px;font-size:13px}#vr .f .i button.h{display:none}}
@media print{#vr{display:none}}`;
document.head.append(cs);
const ov=document.createElement('div'); ov.id='vr'; document.body.append(ov);
const mk=(tag,cls,txt)=>{const e=document.createElement(tag); if(cls)e.className=cls; if(txt!=null)e.textContent=txt; return e};
const measure=()=>{ RE=B.map((b,i)=>{
  const R=[]; els(i).map(e=>e.getBoundingClientRect()).filter(r=>r.width>40&&r.height>14).map(r=>{const g=r.width<1300?12:0;return{l:Math.max(0,r.left-g),t:r.top+scrollY,r:Math.min(innerWidth,1440,r.right+g),b:r.bottom+scrollY}}).sort((a,b)=>a.t-b.t).forEach(r=>{
    const q=R[R.length-1]; if(q&&r.t<q.b+60){q.l=Math.min(q.l,r.l);q.r=Math.max(q.r,r.r);q.b=Math.max(q.b,r.b)} else R.push(r)});
  return R}); };
// the section being looked at: under the pointer, otherwise the one in the upper middle of the screen
const find=()=>{ const y=scrollY+(mouse?mouse.y:innerHeight*.38), x=mouse?mouse.x:null; let best=-1,size=1e9;
  RE.forEach((R,i)=>{if(hid.has(B[i].k))return; R.forEach(r=>{if(y>=r.t&&y<=r.b&&(x==null||(x>=r.l-20&&x<=r.r+20))&&r.b-r.t<size){size=r.b-r.t;best=i}})}); return best };
const TT=()=>innerWidth<700?74:document.querySelector('[data-page-chaps],.v2-bar,.v3-bar,.c-bar')?152:98;
const GRIP='<svg viewBox="0 0 11 16" fill="currentColor" aria-hidden="true"><circle cx="2.5" cy="2.5" r="1.6"/><circle cx="8.5" cy="2.5" r="1.6"/><circle cx="2.5" cy="8" r="1.6"/><circle cx="8.5" cy="8" r="1.6"/><circle cx="2.5" cy="13.5" r="1.6"/><circle cx="8.5" cy="13.5" r="1.6"/></svg>';
const paint=()=>{ ov.style.setProperty('--z',Z); document.body.style.setProperty('--vz',Z); document.body.classList.toggle('vr-off',!boxes); ov.style.setProperty('--tt',TT()+'px'); ov.replaceChildren(); if(!boxes) return;
  B.forEach((c,i)=>{ if(hid.has(c.k)||!RE[i]) return; const v=st[c.k], own=ME!=='f'&&v===ME, on=i===act;
    RE[i].forEach((r,n)=>{
      const d=mk('div','b'+(ME==='f'?' f'+(v?' k':''):own?' k':v?' d':'')+(on?' on':'')); Object.assign(d.style,{left:r.l+'px',top:r.t+'px',width:r.r-r.l+'px',height:r.b-r.t+'px'});
      if(on&&!n){
        const s=mk('div','s'), p=mk('div','i'); if(innerWidth>700&&r.r<520*Z)s.style.justifyContent='flex-start'; /* a narrow block at the left: the buttons open to the right */ p.setAttribute('role','group'); p.setAttribute('aria-label',c.t);
        const t=mk('span','',ME==='f'?(v?v==='p'?'Agency design':NAME[v]:'Agency design')+': '+c.t:own?'Placed: '+c.t:`${i+1}. ${c.t}`); t.title=c.t; p.append(t);
        const btn=(x,k,f)=>{const b=mk('button',k,x); b.type='button'; b.onclick=e=>{e.stopPropagation();f()}; p.append(b)};
        if(ME==='f'){ if(!v) btn('Keep this','',()=>say({pick:c.k,val:'p'})); btn('Remove this','',()=>say({pick:c.k,val:v&&v!=='p'?null:'x'})) }
        else if(own) btn('Take out','',()=>say({pick:c.k,val:null})); else { btn(innerWidth<700?'Drag':'Drag to Final page','g',()=>say({pick:c.k,val:ME})); p.lastChild.title='Drag this section to the Final page, or click to place it there'; p.lastChild.insertAdjacentHTML('afterbegin',GRIP) }
        btn('Hide','h',()=>say({hide:c.k}));
        s.append(p); const k=mk('div','r'); k.append(s); d.append(k);
      } else if(!on&&!n){ const b=mk('button','n',own?'✓ '+(i+1):i+1); b.type='button'; b.title=c.t; b.setAttribute('aria-label','Section '+(i+1)+': '+c.t); b.onclick=()=>{act=i;paint();say({act:i})}; d.append(b) }
      ov.append(d);
    });
  }); };
// chapter bars: the marker follows the part being read, as it will on the real site
const spy=()=>$$('.v2-bar,.v3-bar,.c-bar,nav[data-page-chaps]').forEach(n=>{ if(!n.getClientRects().length) return; const own=n.matches('.v2-bar,.v3-bar,.c-bar'), y=n.getBoundingClientRect().bottom+120; let on=null,best=-1e9,first=null;
  const L=$$('a[href^="#"]',n).filter(a=>!a.closest('.act')&&a.getClientRects().length); L.forEach(a=>{const e=document.getElementById(a.getAttribute('href').slice(1)); if(!e||!e.getClientRects().length) return; first=first||a; const t=e.getBoundingClientRect().top; if(t<=y&&t>best){best=t;on=a}}); on=on||first; if(!on) return;
  if(own){ n.dataset.spy=''; L.forEach(a=>{if(a.classList.contains('is-on')!==(a===on))a.classList.toggle('is-on',a===on)}) } else L.forEach(a=>{const v=a===on?'true':null; if(a.getAttribute('aria-current')!==v) v?a.setAttribute('aria-current',v):a.removeAttribute('aria-current')});
});
{const c=document.createElement('style');c.textContent='.v2-bar[data-spy] li:nth-child(n) a:not(.is-on){color:#4a3a2e!important;border-bottom-color:transparent!important}.v2-bar[data-spy] li:nth-child(n) a.is-on{color:var(--brand)!important;border-bottom-color:var(--brand)!important}';document.head.append(c)}
const report=()=>say({pos:RE.map((R,i)=>{if(R.length)return R[0].t;const e=ME==='f'&&document.querySelector('[data-slot="'+B[i].k+'"]');return e?e.getBoundingClientRect().top+scrollY:null}),h:document.documentElement.scrollHeight,y:scrollY,v:innerHeight,tt:TT()});
const draw=()=>{ measure(); paint(); report(); spy() };
let q=0; const later=()=>{cancelAnimationFrame(q);q=requestAnimationFrame(draw)};
let f=0; const look=()=>{cancelAnimationFrame(f);f=requestAnimationFrame(()=>{const a=find(); if(a!==act&&a!==-1){act=a;paint();say({act:a})}})};
addEventListener('scroll',()=>{mouse=null;say({y:scrollY});spy();if(performance.now()>quiet)look()},{passive:true});
document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('[data-back]');if(g)say({pick:g.dataset.back,val:st[g.dataset.back]==='x'?null:'p'})});
let iw=innerWidth;addEventListener('resize',()=>{if(MX){if(iw!==innerWidth){iw=innerWidth;spots();build();slots()}wide3()}later()});
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href="#"]');if(a)e.preventDefault()});
addEventListener('mousemove',e=>{ if(e.target.closest&&e.target.closest('#vr')) return; mouse={x:e.clientX,y:e.clientY}; look()},{passive:true});
document.addEventListener('mouseleave',()=>{mouse=null});
const set=d=>{ if(d.blocks){B=d.blocks;find0()} if(d.st)st=d.st; if(d.hid)hid=new Set(d.hid); if('boxes' in d)boxes=d.boxes; if(d.z)Z=Math.min(3.4,Math.max(1,d.z)); if('act' in d)act=d.act; if('aim' in d)aim=d.aim; build(); slots(); if('aim' in d&&!d.st)return; if(d.act!=null&&!d.st&&!d.blocks&&!d.z&&!('boxes' in d)){paint();return} later() };
// ---- picking a section up: with the mouse anywhere on it, on a touch screen by its Drag button
let dg=null; const drop=k=>{const was=dg&&dg.on;dg=null;document.documentElement.classList.remove('vr-drag');if(was)say({drag:k})};
if(ME!=='f'){
  addEventListener('pointerdown',e=>{dg=null;if(!P||!boxes||e.button||!e.isPrimary)return;const T=e.target,h=T.closest&&T.closest('#vr button.g');const top=T.closest&&T.closest('header');if(!h&&(e.pointerType!=='mouse'||!T.closest||(top&&!top.closest('main,section'))||T.closest('#vr,input,select,textarea,[contenteditable]')))return;
    mouse={x:e.clientX,y:e.clientY};const i=h?act:find();if(i<0||st[B[i].k]===ME)return;dg={i,x:e.clientX,y:e.clientY,id:e.pointerId}},true);
  addEventListener('pointermove',e=>{if(!dg||e.pointerId!==dg.id)return;if(!dg.on){if(!(e.buttons&1)){dg=null;return}if(Math.hypot(e.clientX-dg.x,e.clientY-dg.y)<9*Z)return;dg.on=true;try{document.documentElement.setPointerCapture(dg.id)}catch(x){}getSelection().removeAllRanges();document.documentElement.classList.add('vr-drag');act=dg.i;paint();say({drag:'start',k:B[dg.i].k,x:e.clientX,y:e.clientY});return}e.preventDefault();say({drag:'move',x:e.clientX,y:e.clientY})},true);
  addEventListener('pointerup',e=>{if(!dg||e.pointerId!==dg.id)return;if(dg.on){const no=c=>{c.preventDefault();c.stopPropagation()};addEventListener('click',no,true);setTimeout(()=>removeEventListener('click',no,true),60)}drop('end')},true);
  addEventListener('pointercancel',()=>drop('stop'),true); addEventListener('keydown',e=>{if(e.key==='Escape')drop('stop')},true); addEventListener('dragstart',e=>{if(dg)e.preventDefault()},true);
}
window.VR={set,els,cur,ME,get B(){return B},get MX(){return MX},get st(){return st}};
addEventListener('message',e=>{const d=e.data; if(!d) return; if(typeof d.vrsTo==='number'){quiet=performance.now()+900;return} if(d.vrs2) set(d.vrs2)});
new ResizeObserver(later).observe(document.body); addEventListener('load',later); if(document.fonts) document.fonts.ready.then(later);
if(ME==='f'&&!W3) fetch(SLUG+'-mix.json').then(r=>r.json()).then(async j=>{for(const [n,k] of [[3,'three'],[4,'four']])if(j[k]){const q=new DOMParser().parseFromString(await(await fetch(SLUG+'-'+n+'.html')).text(),'text/html');j[k]={css:q.querySelector('style[data-v3]').textContent,html:Object.fromEntries([...q.querySelectorAll('[data-v3s]')].map(e=>[e.dataset.v3s,e.outerHTML]))}}MX=prep(j);spots();say({ready:1})}).catch(()=>say({failed:1})); else say({ready:1});
}
