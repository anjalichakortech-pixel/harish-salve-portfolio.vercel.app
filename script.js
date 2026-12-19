(function(){
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
// theme
const t=store.get('theme');if(t)document.documentElement.dataset.theme=t;
const tb=$('#theme');if(tb)tb.onclick=()=>{const n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;store.set('theme',n)};
// loader
addEventListener('load',()=>setTimeout(()=>$('#loader')?.classList.add('done'),500));setTimeout(()=>$('#loader')?.classList.add('done'),2500);
// menu
$('#burger')?.addEventListener('click',()=>$('.links').classList.toggle('open'));
// scroll
const prog=$('#progress'),nav=$('nav'),top=$('#top');
function onScroll(){const h=document.documentElement,y=h.scrollTop,m=h.scrollHeight-h.clientHeight;prog.style.width=(m>0?y/m*100:0)+'%';nav.classList.toggle('stuck',y>20);top.classList.toggle('show',y>500)}
addEventListener('scroll',onScroll,{passive:true});onScroll();top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const d=e.target.dataset.delay;if(d)e.target.style.transitionDelay=d+'ms';e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('[data-reveal]').forEach(e=>io.observe(e));
// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,end=+el.dataset.count,start=performance.now();
(function f(n){const p=Math.min((n-start)/1800,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(start)}),{threshold:.5});
$$('[data-count]').forEach(e=>co.observe(e));
// typed
const ty=$('[data-typed]');if(ty){const w=JSON.parse(ty.dataset.typed);let i=0,j=0,del=false;(function tick(){const s=w[i];ty.textContent=s.slice(0,j);if(!del&&j===s.length){del=true;return setTimeout(tick,1400)}if(del&&j===0){del=false;i=(i+1)%w.length}j+=del?-1:1;setTimeout(tick,del?35:70)})()}
// tilt
$$('.tilt').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`});c.addEventListener('mouseleave',()=>c.style.transform='')});
// flip
$$('.flip').forEach(f=>{f.tabIndex=0;f.addEventListener('click',()=>f.classList.toggle('on'));f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f.classList.toggle('on')}})});
// photo slots
$$('.photo-slot').forEach(s=>{const inp=document.createElement('input');inp.type='file';inp.accept='image/*';s.appendChild(inp);s.onclick=e=>{if(e.target!==inp)inp.click()};
inp.onchange=()=>{const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{s.style.backgroundImage=`url(${r.result})`;s.classList.add('has')};r.readAsDataURL(f)}});
// filters
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');const f=b.dataset.f;$$('.case').forEach(c=>c.classList.toggle('hide',f!=='all'&&c.dataset.cat!==f))});
// glow
const g=$('#glow');addEventListener('mousemove',e=>{g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'},{passive:true});
// particles
const cv=$('#bg');if(cv&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const x=cv.getContext('2d');let W,H,P=[];
function rs(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(60,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))}
rs();addEventListener('resize',rs);(function d(){x.clearRect(0,0,W,H);P.forEach((p,i)=>{p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H;x.fillStyle='rgba(212,175,55,.7)';x.beginPath();x.arc(p.x,p.y,1.6,0,7);x.fill();
for(let j=i+1;j<P.length;j++){const q=P[j],dd=Math.hypot(p.x-q.x,p.y-q.y);if(dd<120){x.strokeStyle=`rgba(212,175,55,${.18*(1-dd/120)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});requestAnimationFrame(d)})()}
// form demo
const fm=$('#cform');if(fm)fm.onsubmit=e=>{e.preventDefault();$('#fmsg').textContent='✓ Demo form: message kahin bheja nahi gaya. Real site par ise email/backend se jodein.';fm.reset()};
// page transition
$$('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||a.target)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,280)}));
})();
(function(){const $$=(s)=>[...document.querySelectorAll(s)];
// magnetic buttons
$$('.btn').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});
// parallax orbs
addEventListener('scroll',()=>{const y=scrollY;$$('.portrait').forEach(p=>p.style.transform=`translateY(${y*.05}px)`)},{passive:true});
})();
