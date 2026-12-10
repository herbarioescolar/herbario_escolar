(()=>{
const PLANTS=[
{id:'manzanilla',n:'Manzanilla',sci:'Matricaria chamomilla',fam:'Asteráceas (la familia de la margarita)',part:'Flores frescas o secas',c:'#f2c218',
 props:['Calma los nervios y ayuda a dormir','Alivia los cólicos y el malestar de estómago','Desinflama suavemente la piel y la boca'],
 use:'Infusión: 1 cucharadita de flores en una taza de agua recién hervida. Tapar y dejar reposar de 5 a 10 minutos.',
 warn:'Quien es alérgico a la margarita u otras plantas de su familia puede tener reacción.',
 fact:'Su nombre viene del griego y significa «manzana de la tierra»: sus flores huelen a manzana.',
 img:'img/manzanilla.jpg',
 S:{n:7,h:1.3,r:.012,c:'#6f9a48',lean:.28,nodes:8},L:{per:4,len:.34,w:.012,p:.5,c1:'#86b85a',c2:'#6d9f47',curl:.1,tilt:.95,fold:.02},F:{t:'daisy',c:'#ffffff',c2:'#f2c218',s:1.25},H:1.15,D:5.2},
{id:'salvia',n:'Salvia',sci:'Salvia officinalis',fam:'Lamiáceas (la familia de la menta)',part:'Hojas',c:'#7a5cc9',
 props:['Antiséptica: se usa en gárgaras para la garganta','Ayuda a la digestión','Tradicionalmente reduce el exceso de sudor'],
 use:'Infusión suave: 2 o 3 hojas en una taza de agua caliente por 5 minutos. Para gárgaras, dejar enfriar un poco.',
 warn:'No se recomienda en embarazo ni lactancia, ni en grandes cantidades.',
 fact:'Salvia viene del latín salvare: «salvar» o «curar».',
 img:'img/salvia.jpg',
 S:{n:5,h:1.1,r:.02,c:'#8a9a6a',lean:.15,nodes:6,opp:true},L:{per:2,len:.42,w:.13,p:.75,c1:'#b4c8a6',c2:'#8fa886',curl:.25,tilt:1,fold:.3},F:{t:'spike',c:'#7a5cc9',n:6,sz:.04},H:1.05,D:5.2},
{id:'romero',n:'Romero',sci:'Salvia rosmarinus',fam:'Lamiáceas (la familia de la menta)',part:'Hojas y ramitas',c:'#8aa6ee',
 props:['Estimula la circulación','Antioxidante y digestivo','Su aroma se asocia con la concentración y la memoria'],
 use:'Infusión: una ramita en una taza de agua caliente por 5 minutos. También se usa como condimento y en masajes.',
 warn:'Evitar dosis altas en embarazo. Quien tiene presión alta debe consultar antes.',
 fact:'Su nombre en latín, ros marinus, significa «rocío del mar».',
 img:'img/romero.jpg',
 S:{n:6,h:1.3,r:.02,c:'#7b6247',lean:.2,nodes:14},L:{per:4,len:.22,w:.018,p:.5,c1:'#47774e',c2:'#2f5a3a',curl:0,tilt:.8,fold:.05},F:{t:'dots',c:'#8aa6ee',n:6,r:.022},H:1.15,D:5.2},
{id:'hierbabuena',n:'Hierbabuena',sci:'Mentha spicata',fam:'Lamiáceas (la familia de la menta)',part:'Hojas',c:'#cbb5e8',
 props:['Ayuda a la digestión y a los gases','Alivia las náuseas','Refresca y da buen aliento'],
 use:'Infusión con hojas frescas, o en jugos y ensaladas. 5 hojas por taza, 5 minutos de reposo.',
 warn:'Quien tiene reflujo puede sentir más acidez.',
 fact:'Su nombre «spicata» viene de sus flores en forma de espiga.',
 img:'img/hierbabuena.jpg',
 S:{n:6,h:1,r:.02,c:'#5d9a45',lean:.25,nodes:6,opp:true},L:{per:2,len:.34,w:.13,p:.7,c1:'#58ad50',c2:'#3b8a3c',curl:.3,tilt:1,fold:.3,serr:true},F:{t:'spike',c:'#cbb5e8',n:5,sz:.032},H:1.0,D:5.2},
{id:'menta',n:'Menta',sci:'Mentha × piperita',fam:'Lamiáceas (la familia de la menta)',part:'Hojas',c:'#b46fd0',
 props:['Contiene mentol, que da sensación de frío','Alivia la indigestión y los gases','Ayuda a despejar la nariz'],
 use:'Infusión de unas pocas hojas por 5 minutos. Se agrega a bebidas frías y postres.',
 warn:'Puede empeorar el reflujo. El aceite de menta no se aplica en la cara de bebés.',
 fact:'Es un híbrido natural entre la menta de agua y la hierbabuena.',
 img:'img/menta.jpg',
 S:{n:6,h:.95,r:.02,c:'#7a4a6a',lean:.25,nodes:6,opp:true},L:{per:2,len:.3,w:.15,p:.6,c1:'#34935a',c2:'#226b40',curl:.35,tilt:1,fold:.3,serr:true},F:{t:'spike',c:'#b46fd0',n:5,sz:.036},H:1.0,D:5.2},
{id:'limoncillo',n:'Limoncillo',sci:'Cymbopogon citratus',fam:'Poáceas (la familia de los pastos)',part:'Hojas',c:'#9bd062',
 props:['Calma y relaja','Ayuda a la digestión','Ayuda en malestares de gripa (uso tradicional)','Su aroma ahuyenta mosquitos'],
 use:'Infusión: un trozo de hoja picada en una taza de agua caliente por 5 a 10 minutos.',
 warn:'Sus hojas tienen bordes que cortan. En embarazo, evitar cantidades grandes.',
 fact:'Su olor a limón viene del citral, la misma sustancia que alejan los insectos.',
 img:'img/limoncillo.jpeg',
 S:{tuft:true,n:38},L:{len:1.25,w:.05,p:.2,c1:'#a6d86c',c2:'#6faa42',curl:.75,fold:.3},F:null,H:.95,D:5.6},
{id:'oregano',n:'Orégano',sci:'Origanum vulgare',fam:'Lamiáceas (la familia de la menta)',part:'Hojas y flores',c:'#d68ab5',
 props:['Combate microbios (carvacrol y timol)','Alivia la tos de forma suave','Ayuda a digerir comidas pesadas'],
 use:'Infusión de una cucharadita de hojas por taza, o como condimento. En el Caribe también se llama orégano a otras especies, como el orégano orejón.',
 warn:'En embarazo, evitar usarlo como medicina en cantidades altas.',
 fact:'Su nombre griego significa «alegría de la montaña».',
 img:'img/oregano.jpg',
 S:{n:7,h:.8,r:.016,c:'#7a5a4a',lean:.3,nodes:6,opp:true},L:{per:2,len:.17,w:.09,p:.6,c1:'#74a853',c2:'#567f3c',curl:.2,tilt:.9,fold:.25},F:{t:'dots',c:'#d68ab5',n:14,r:.03},H:.9,D:4.8},
{id:'torongil',n:'Torongil',sci:'Melissa officinalis (toronjil o melisa)',fam:'Lamiáceas (la familia de la menta)',part:'Hojas',c:'#f4f4ec',
 props:['Calma la ansiedad y ayuda a dormir','Alivia el malestar de estómago','En crema ayuda con los fuegos labiales'],
 use:'Infusión: 4 o 5 hojas frescas en una taza de agua caliente por 5 minutos, antes de dormir.',
 warn:'Puede dar sueño. Consultar si se toman sedantes o medicinas para la tiroides.',
 fact:'Sus hojas huelen a limón; «melissa» es abeja en griego, porque las abejas la aman.',
 img:'img/torongil.jpg',
 S:{n:5,h:1,r:.02,c:'#6faf4f',lean:.2,nodes:6,opp:true},L:{per:2,len:.38,w:.17,p:.55,c1:'#86cc60',c2:'#5ea341',curl:.3,tilt:1,fold:.3,serr:true},F:{t:'dots',c:'#f4f4ec',n:8,r:.022},H:1.0,D:5.2},
{id:'neem',n:'Neem',sci:'Azadirachta indica',fam:'Meliáceas (la familia de la caoba)',part:'Hojas (tópico)',c:'#6aa843',
 props:['Antibacteriano y antifúngico sobre la piel','Repelente natural de insectos','Se usa en el cuidado de dientes y piel'],
 use:'Se aplica por fuera: hojas hervidas para lavar la piel, o como repelente. No se toma sin guía profesional.',
 warn:'Las semillas y el aceite son tóxicos si se ingieren. No dárselo a niños ni en embarazo.',
 fact:'En la India lo llaman «la farmacia del pueblo» y crece muy bien en climas cálidos como el Caribe.',
 img:'img/neem.jpg',
 S:{n:8,h:1.25,r:.028,c:'#6b4f3a',lean:.55,nodes:5,center:true},L:{pin:true,per:1,len:.6,curl:.5,tilt:.85,lf:{len:.17,w:.05,p:.7,c1:'#6aa843',c2:'#4c8a33',serr:true,curl:.15,fold:.2}},F:null,H:1.3,D:5.8},
{id:'albahaca',n:'Albahaca',sci:'Ocimum basilicum',fam:'Lamiáceas (la familia de la menta)',part:'Hojas',c:'#e6d9f2',
 props:['Ayuda a la digestión y a los gases','Antioxidante','Tradicionalmente relaja el estrés'],
 use:'Infusión: 5 hojas frescas por taza, 5 minutos. También se agrega al final de las comidas calientes.',
 warn:'Evitar el aceite esencial concentrado. En embarazo, usarla solo como condimento.',
 fact:'Basilicum viene de basileus, «rey» en griego: la «hierba real».',
 img:'img/albahaca.jpg',
 S:{n:5,h:.9,r:.02,c:'#6e9e3c',lean:.2,nodes:6,opp:true},L:{per:2,len:.3,w:.14,p:.6,c1:'#46a844',c2:'#2a7a30',curl:.3,tilt:1,fold:.3},F:{t:'spike',c:'#e6d9f2',n:6,sz:.032},H:1.0,D:5.2}
];

const $=s=>document.querySelector(s),V=(x,y,z)=>new THREE.Vector3(x,y,z),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const OV={},PH={};window.HE={PLANTS,OV,PH,render:()=>select(idx),build};
const gal=p=>{const g=PH[p.id]||[];return g.length?'<h3>Fotos del trabajo de los estudiantes</h3><div class="gal">'+g.map(x=>'<figure><img src="'+esc(x.url)+'" alt="'+esc(x.caption||'Foto de '+p.n)+'" loading="lazy"><figcaption>'+esc(x.caption||'')+'</figcaption></figure>').join('')+'</div>':''};
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const SG=new THREE.SphereGeometry(1,8,6),mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.6});

function leafGeo(L,flat){
 const N=10,pos=[],col=[],ix=[],c1=new THREE.Color(L.c1),c2=new THREE.Color(L.c2),fold=L.fold??.2,curl=L.curl||0;
 for(let i=0;i<=N;i++){const u=i/N,y=u*L.len;let hw=L.w*Math.sin(Math.PI*Math.pow(u,L.p));if(L.serr&&i%2&&i<N)hw*=.8;
  const z=-curl*u*u*L.len;pos.push(-hw,y,z,0,y,z+hw*fold,hw,y,z);col.push(c2.r,c2.g,c2.b,c1.r,c1.g,c1.b,c2.r,c2.g,c2.b);}
 for(let i=0;i<N;i++){const a=3*i;ix.push(a,a+1,a+3,a+1,a+4,a+3,a+1,a+2,a+4,a+2,a+5,a+4);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(ix);
 if(!flat)g.rotateY(-Math.PI/2);g.computeVertexNormals();return g;}

function pinLeaf(p,lm,sm){
 const L=p.L,g=new THREE.Group(),cv=new THREE.CatmullRomCurve3([V(0,0,0),V(L.curl*.25*.25*L.len,L.len*.5,0),V(L.curl*L.len*.5,L.len,0)]);
 g.add(new THREE.Mesh(new THREE.TubeGeometry(cv,8,.006,4),sm));
 for(let k=1;k<=7;k++){const u=k/8,pt=cv.getPoint(.15+.8*u);
  for(const sd of[-1,1]){const pv=new THREE.Group();pv.position.copy(pt);pv.rotation.z=sd*(1.15-.3*u);
   const m=new THREE.Mesh(p._lf,lm);m.scale.setScalar(1-.35*u);pv.add(m);g.add(pv);}}
 const t=new THREE.Mesh(p._lf,lm);t.position.copy(cv.getPoint(1));g.add(t);return g;}

function flower(p,R){
 const F=p.F,f=new THREE.Group();
 if(F.t==='daisy'){const c=new THREE.Mesh(SG,mat(F.c2));c.scale.set(.07,.045,.07);c.rotation.x=Math.PI/2;f.add(c);
  const pm=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.6});
  for(let i=0;i<15;i++){const pv=new THREE.Group();pv.rotation.z=i*Math.PI*2/15;const m=new THREE.Mesh(p._pg,pm);m.position.y=.05;pv.add(m);f.add(pv);}
  f.scale.setScalar(F.s||1);f.rotation.set(-Math.PI/2+(R()-.5)*.6,0,R()*6);}
 else if(F.t==='spike'){const m=mat(F.c);for(let w=0;w<F.n;w++)for(let q=0;q<4;q++){const s=new THREE.Mesh(SG,m),a=w*.8+q*1.571;
  s.position.set(Math.cos(a)*.03,w*.05,Math.sin(a)*.03);s.scale.set(F.sz,F.sz*.8,F.sz).multiplyScalar(1-w/F.n*.4);f.add(s);}}
 else{const m=mat(F.c);for(let i=0;i<F.n;i++){const s=new THREE.Mesh(SG,m),a=R()*6.28,r=R()*.1;
  s.position.set(Math.cos(a)*r,R()*.08,Math.sin(a)*r);s.scale.setScalar(F.r);f.add(s);}}
 return f;}

function build(p){
 const g=new THREE.Group(),pl=new THREE.Group(),R=rng(p.id.length*997+13),S=p.S,L=p.L;pl.position.y=.5;g.add(pl);
 const pm=mat(0xa8613f);pm.roughness=.85;
 const pot=new THREE.Mesh(new THREE.CylinderGeometry(.55,.4,.5,36),pm);pot.position.y=.25;
 const rim=new THREE.Mesh(new THREE.CylinderGeometry(.6,.58,.1,36),pm);rim.position.y=.46;
 const soil=new THREE.Mesh(new THREE.CylinderGeometry(.54,.54,.02,36),mat(0x2d1d14));soil.position.y=.495;g.add(pot,rim,soil);
 const lm=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.65}),sm=mat(S.c||'#5d9a45');
 const lg=L.pin?null:leafGeo(L);if(L.pin)p._lf=leafGeo(L.lf);
 if(p.F&&p.F.t==='daisy')p._pg=leafGeo({len:.17,w:.04,p:.8,c1:'#ffffff',c2:'#efefe4',fold:.05},true);
 let fL=null,fF=null;
 if(S.tuft){for(let i=0;i<S.n;i++){const pv=new THREE.Group();pv.position.set((R()-.5)*.25,0,(R()-.5)*.25);pv.rotation.y=R()*6.28;
  const m=new THREE.Mesh(lg,lm);m.rotation.z=-(.12+R()*.45);m.scale.setScalar(.6+R()*.5);pv.add(m);pl.add(pv);if(i===3)fL=m;}}
 else for(let i=0;i<S.n;i++){
  const st=new THREE.Group(),arm=new THREE.Group();st.rotation.y=i*2.4+R();st.position.set((R()-.5)*.2,0,(R()-.5)*.2);
  arm.rotation.z=S.center&&i===0?0:S.lean*(.4+R()*.9);st.add(arm);pl.add(st);
  const h=S.h*(.8+R()*.3),b=(R()-.5)*.3*h,cv=new THREE.CatmullRomCurve3([V(0,0,0),V(b*.4,h*.5,0),V(b,h,0)]);
  arm.add(new THREE.Mesh(new THREE.TubeGeometry(cv,12,S.r,6),sm));
  for(let k=0;k<S.nodes;k++){const u=.18+.82*k/(S.nodes-1);
   for(let j=0;j<L.per;j++){const pv=new THREE.Group();pv.position.copy(cv.getPoint(u));
    pv.rotation.y=S.opp?k*Math.PI/2+j*Math.PI:k*2.4+j*6.283/L.per;
    const lf=L.pin?pinLeaf(p,lm,sm):new THREE.Mesh(lg,lm);lf.rotation.z=-(L.tilt+(R()-.5)*.3);lf.scale.setScalar((1-.45*u)*(.85+R()*.3));
    pv.add(lf);arm.add(pv);if(!fL&&k===2&&j===0)fL=lf;}}
  if(p.F){const f=flower(p,R);f.position.copy(cv.getPoint(1));arm.add(f);if(!fF)fF=f;}}
 const mid=new THREE.Object3D();mid.position.set(0,L.len*.5,0);fL.add(mid);
 g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.updateMatrixWorld(true);
 const w=o=>{const v=new THREE.Vector3();o.getWorldPosition(v);return v};
 g.userData={leaf:w(mid),top:fF?w(fF):V(0,.9,0),H:p.H,D:p.D};return g;}

let ren,scene,cam;
try{ren=new THREE.WebGLRenderer({canvas:$('#cv'),antialias:true,alpha:true});}catch(e){$('#msg').style.display='grid'}
scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(38,1,.05,50);
scene.add(new THREE.HemisphereLight(0xe6f7e1,0x1c3326,.95));
const sun=new THREE.DirectionalLight(0xfff4de,1.15);sun.position.set(3,5,4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:15});scene.add(sun);
const floor=new THREE.Mesh(new THREE.CircleGeometry(1.7,64),new THREE.MeshStandardMaterial({color:0x143024,roughness:1}));
floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
if(ren){ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.shadowMap.enabled=true;}

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let cur=null,idx=0,mode='all',auto=!reduce,dragging=false,yaw=0,yawT=0,pitch=.25,pitchT=.25,dist=5.2,distT=5.2;
const tgt=V(0,1.1,0),tgtT=V(0,1.1,0),seen=new Set();

function sync(){const z=$('#zs');z.value=Math.round(100*Math.log(distT/9)/Math.log(.5/9))}
function setMode(m){
 mode=m;document.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
 const u=cur.userData;
 if(m==='all'){distT=u.D;pitchT=.25;}
 else{const v=u[m];let d=-Math.atan2(v.x,v.z)-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yawT=yaw+d;distT=m==='leaf'?1.3:1.05;pitchT=m==='leaf'?.5:.12;}
 sync();}
function select(i){
 const p=PLANTS[i];idx=i;const ov=Object.assign({},p,OV[p.id]||{});if(cur)scene.remove(cur);p.g=p.g||build(p);cur=p.g;scene.add(cur);
 document.documentElement.style.setProperty('--c',p.c);
 $('#tn').textContent=p.n;$('#ts').textContent=p.sci;$('#topb').textContent=p.F?'Flor de cerca':'Tallos de cerca';
 document.querySelectorAll('.pl').forEach((b,k)=>b.setAttribute('aria-current',k===i));
 seen.add(i);document.querySelectorAll('#vlist .ok').forEach((e,k)=>e.hidden=!seen.has(k));
 $('#pt').textContent='Exploradas: '+seen.size+' de '+PLANTS.length;$('#pb').style.width=seen.size*10+'%';
 $('#vinfo').innerHTML=`<article class="lab"><p class="no">Ejemplar ${i+1} de ${PLANTS.length}</p><h2>${p.n}</h2><p class="sci">${p.sci}</p>
 <dl><div><dt>Familia</dt><dd>${p.fam}</dd></div><div><dt>Parte que se usa</dt><dd>${p.part}</dd></div></dl>
 <h3>Propiedades y beneficios</h3><ul class="chips">${ov.props.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 <h3>Cómo se usa</h3><p>${esc(ov.use)}</p><h3>Precaución</h3><p class="warn">${esc(ov.warn)}</p><h3>¿Sabías que…?</h3><p>${esc(ov.fact)}</p>${p.img?`<div class="plant-img"><img src="${esc(p.img)}" alt="Foto de ${esc(p.n)}" loading="lazy"></div>`:''}${gal(p)}</article>
 <p class="vfoot">Uso educativo. Las plantas medicinales no reemplazan la consulta médica; consulta a un profesional antes de usarlas, sobre todo en embarazo, con niños o si tomas medicamentos.</p><p class="vfoot flk"><a href="#proyecto">Proyecto</a><a href="#contacto">Contacto</a><a href="#privacidad">Política de privacidad</a><a href="#derechos">Derechos de autor</a></p>`;
 $('#vinfo').scrollTop=0;setMode('all');}

PLANTS.forEach((p,i)=>{const b=document.createElement('button');b.className='pl';b.style.setProperty('--d',p.c);
 b.innerHTML=`<i class="dot"></i><span><b>${p.n}</b><small>${p.sci.split(' (')[0]}</small></span><em class="ok" hidden>✓</em>`;b.onclick=()=>select(i);$('#vlist').append(b);});
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
$('#au').setAttribute('aria-pressed',auto);$('#au').onclick=e=>{auto=!auto;e.currentTarget.setAttribute('aria-pressed',auto)};
$('#zs').oninput=e=>{distT=9*Math.pow(.5/9,e.target.value/100)};

const cvEl=$('#cv'),pts=new Map();let pd=0;
const zoom=f=>{distT=clamp(distT*f,.5,9);sync()},pinch=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};
cvEl.addEventListener('pointerdown',e=>{cvEl.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);dragging=true;if(pts.size===2)pd=pinch()});
cvEl.addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o)return;
 if(pts.size===1){yawT+=(e.clientX-o.clientX)*.008;pitchT=clamp(pitchT+(e.clientY-o.clientY)*.006,-.1,1.3);}
 pts.set(e.pointerId,e);if(pts.size===2){const d=pinch();if(pd)zoom(pd/d);pd=d;}});
const up=e=>{pts.delete(e.pointerId);dragging=pts.size>0;pd=0};
cvEl.addEventListener('pointerup',up);cvEl.addEventListener('pointercancel',up);
cvEl.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();zoom(Math.exp(e.deltaY*.0012))},{passive:false});
cvEl.addEventListener('keydown',e=>{const k=e.key;
 if(k==='ArrowLeft')yawT-=.3;else if(k==='ArrowRight')yawT+=.3;else if(k==='ArrowUp')pitchT=clamp(pitchT+.1,-.1,1.3);else if(k==='ArrowDown')pitchT=clamp(pitchT-.1,-.1,1.3);
 else if(k==='+'||k==='=')zoom(.85);else if(k==='-')zoom(1.18);else return;e.preventDefault();});

function resize(){const r=$('#stage').getBoundingClientRect();if(!ren)return;ren.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;cam.updateProjectionMatrix();}
new ResizeObserver(resize).observe($('#stage'));resize();

let last=performance.now();
function tick(now){
 const dt=Math.min((now-last)/1000,.05),k=Math.min(1,dt*6);last=now;
 if(auto&&mode==='all'&&!dragging)yawT+=dt*.45;
 yaw+=(yawT-yaw)*k;pitch+=(pitchT-pitch)*k;dist+=(distT-dist)*k;
 cur.rotation.y=yaw;cur.updateMatrixWorld(true);
 if(mode==='all')tgtT.set(0,cur.userData.H,0);else tgtT.copy(cur.userData[mode]).applyMatrix4(cur.matrixWorld);
 tgt.lerp(tgtT,k);
 cam.position.set(tgt.x,tgt.y+Math.sin(pitch)*dist,tgt.z+Math.cos(pitch)*dist);cam.lookAt(tgt);
 if(ren&&$('#stage').offsetWidth)ren.render(scene,cam);requestAnimationFrame(tick);}
const idOf=h=>{const m=(h||'').match(/^#planta-(.+)$/);return m?PLANTS.findIndex(p=>p.id===m[1]):-1};
select(Math.max(0,idOf(location.hash)));dist=distT;requestAnimationFrame(tick);
if(idOf(location.hash)>=0)setTimeout(()=>$('#visor').scrollIntoView(),60);
const goPlant=k=>{if(k<0)return;select(k);$('#visor').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})};
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#planta-"]');if(!a)return;e.preventDefault();const h=a.getAttribute('href');if(location.hash===h)goPlant(idOf(h));else location.hash=h;});
addEventListener('hashchange',()=>goPlant(idOf(location.hash)));

})();
