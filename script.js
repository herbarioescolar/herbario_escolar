/* Herbario Escolar: página de inicio, galería, dashboard y navegación entre páginas */
(() => {
 const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
 const H = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) { if (n === 'on') for (const [ev, f] of Object.entries(v)) e.addEventListener(ev, f); else if (n in e) e[n] = v; else e.setAttribute(n, v); } e.append(...k.filter(x => x != null && x !== false)); return e; };
 const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
 const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

 /* ---------- contenido por defecto (el panel administrativo lo reemplaza) ---------- */
 const SITE = window.SITE = {
  gallery: [
   {url:'img/galeria-1.jpg', title:'Una ficha con todos sus datos', text:'Manzanilla: nombre común, nombre científico, propiedades y uso tradicional.', alt:'Ficha de manzanilla armada sobre el cuaderno de herbario'},
   {url:'img/galeria-2.jpg', title:'Salvia, seca y etiquetada', text:'Cada planta se fija en la hoja con la información que se investigó.', alt:'Hoja de herbario de salvia con ramas secas pegadas y etiquetas verdes'},
   {url:'img/galeria-3.jpg', title:'Orégano: la planta y su ficha', text:'La planta seca sobre cartón y las etiquetas listas para pegar.', alt:'Cuaderno de herbario con la ficha de orégano y una rama seca sobre un cartón'},
   {url:'img/galeria-4.jpg', title:'Menta: ficha terminada', text:'La planta prensada con su nombre común, nombre científico, propiedades y uso tradicional.', alt:'Hoja de herbario de menta con la planta seca y etiquetas verdes'}],
  team: [{name:'Danna Vanesa Chamorro de Angel', role:'Docente practicante', photo:'img/Danna_Vanesa_Chamorro.jpg'}, {name:'María Jose Cuello Gamarra', role:'Docente practicante', photo:'img/María_Jose_Cuello_Gamarra.jpg'}, {name:'Ivonne Acosta Nieves', role:'Docente asesora', photo:'img/Ivone_Acosta_Nieves.jpg'}],
  info: {descripcion:'', objetivo:'Enseñar las propiedades y beneficios de las plantas medicinales mediante un herbario web con modelos 3D.', especificos:'', datos:'Institución Educativa San Joaquín\nDocentes practicantes: Danna Vanesa Chamorro de Angel, María Jose Cuello Gamarra\nDocente asesora: Ivonne Acosta Nieves\nAgradecimientos a la Universidad Popular del Cesar', tecnologias:'HTML5, CSS3, JavaScript y Three.js.', alcance:'', pie:'Universidad Popular del Cesar - Institución Educativa San Joaquín', heroTitulo:'El herbario escolar como herramienta didáctica para el aprendizaje de las plantas medicinales en la I.E San Joaquín', heroTexto:'Un herbario escolar interactivo: gira cada planta, acércate a sus hojas y flores, y lee sus propiedades.', fasesTitulo:'¿Cómo construimos nuestro herbario?', fasesSub:'Un proceso desarrollado en tres fases pedagógicas.', habTitulo:'Aprendemos explorando', habTexto:'El herbario escolar permite desarrollar habilidades científicas mediante la exploración y el reconocimiento de las plantas medicinales.', habNota:'También se promueve la valoración de los saberes tradicionales y la biodiversidad.', impTitulo:'Importante', impTexto:'Las plantas medicinales forman parte de los conocimientos tradicionales transmitidos de generación en generación. Sin embargo, no todas son seguras para todas las personas. Su utilización debe contar con orientación de un profesional de la salud y no sustituye los tratamientos médicos.', queTitulo:'¿Qué es un herbario?', queTexto:'Un herbario es una colección científica y organizada de muestras vegetales que han sido recolectadas, prensadas, secadas, identificadas y conservadas para facilitar su estudio. Según Sarmiento y Carbonó (2020), estas colecciones constituyen registros importantes de la biodiversidad, ya que permiten documentar la existencia de las especies vegetales y conocer sus características.\n\nEn el ámbito educativo, el herbario escolar se convierte en una herramienta didáctica que favorece la observación, comparación, clasificación e identificación de las plantas, permitiendo a los estudiantes construir conocimientos a partir de experiencias prácticas y del reconocimiento de su entorno natural.'},
  thanks: {colegio:'Agradecemos a la Institución Educativa San Joaquín por permitirnos llevar a cabo este proyecto con las docentes practicantes, en cabeza de su directora de grupo, la profesora Sandra, y de la señora rectora Ruth Yalena Zuleta.', universidad:'Nuestro agradecimiento a la Universidad Popular del Cesar.'},
  fases: [{icon:'search', title:'Diagnóstico', text:'Reconocimiento de los saberes previos sobre las plantas medicinales.'}, {icon:'leaf', title:'Elaboración', text:'Secado, clasificación, montaje y elaboración de fichas informativas.'}, {icon:'check', title:'Evaluación', text:'Valoración de los aprendizajes mediante observación y juego educativo.'}],
  habilidades: [{icon:'eye', title:'Observación', text:'Reconocer características de las plantas.'}, {icon:'compare', title:'Comparación', text:'Identificar semejanzas y diferencias.'}, {icon:'list', title:'Clasificación', text:'Organizar las especies vegetales.'}, {icon:'scan', title:'Identificación', text:'Reconocer las plantas estudiadas.'}],
  contacts: []
 };
 window.SITE_DEFAULTS = JSON.parse(JSON.stringify(SITE));
 const PL = () => (window.HE && window.HE.PLANTS) || [];

 /* ---------- secciones ---------- */
 const CARDS = [['descripcion','Descripción'],['objetivo','Objetivo general'],['especificos','Objetivos específicos'],['datos','Datos del proyecto'],['tecnologias','Tecnologías'],['alcance','Alcance']];
 function renderHero(){ const t = (SITE.info.heroTitulo || '').trim(), x = (SITE.info.heroTexto || '').trim(), h = $('#heroT'), p = $('#heroP');
  h.hidden = !t; h.textContent = t; h.dataset.len = t.length > 90 ? 'xl' : t.length > 50 ? 'l' : ''; p.hidden = !x; p.textContent = x; }
 const ICONS = {search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', leaf:'<path d="M5 19C4 11 9 4 20 4c0 11-6 16-13 16M5 19c3-5 6-8 10-10"/>', check:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 14l2 2 4-4"/>', eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', compare:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M6 8.5V15a3 3 0 0 0 3 3h6.5M18 15.5V9a3 3 0 0 0-3-3H8.5"/>', list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>', scan:'<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/>', book:'<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v13"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'};
 window.ICON_OPTS = [['search','Lupa'],['leaf','Hoja'],['check','Lista de verificación'],['eye','Ojo'],['compare','Comparar'],['list','Lista'],['scan','Escáner'],['book','Libro']];
 const ico = k => { const w = H('span',{className:'icow'}); w.innerHTML = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[k] || ICONS.leaf) + '</svg>'; return w; };
 function renderLearn(){ const i = SITE.info, t = v => (v || '').trim(), card = x => H('article',{className:'lcard'}, ico(x.icon), H('b',{textContent:x.title}), H('p',{textContent:x.text || ''}));
  const fs = SITE.fases.filter(x => t(x.title)), hs = SITE.habilidades.filter(x => t(x.title));
  $('#fasesBox').hidden = !(t(i.fasesTitulo) || fs.length); $('#fasesT').textContent = i.fasesTitulo || ''; $('#fasesSub').textContent = i.fasesSub || ''; $('#fasesSub').hidden = !t(i.fasesSub); $('#fasesGrid').replaceChildren(...fs.map(card));
  $('#habBox').hidden = !(t(i.habTitulo) || hs.length); $('#habT').textContent = i.habTitulo || ''; $('#habTexto').textContent = i.habTexto || ''; $('#habTexto').hidden = !t(i.habTexto); $('#habGrid').replaceChildren(...hs.map(card)); $('#habNota').textContent = i.habNota || ''; $('#habNota').hidden = !t(i.habNota);
  $('#impBox').hidden = !(t(i.impTitulo) || t(i.impTexto)); $('#impIco').replaceChildren(ico('info')); $('#impT').textContent = i.impTitulo || ''; $('#impTexto').textContent = i.impTexto || ''; }
 function renderQue(){ const t = (SITE.info.queTitulo || '').trim(), x = (SITE.info.queTexto || '').trim(); $('#que').hidden = !(t || x); $('#queT').textContent = t; $('#queText').textContent = x; $('#queText').hidden = !x; }
 function renderInfo(){ $('#infoGrid').replaceChildren(...CARDS.filter(([k]) => (SITE.info[k] || '').trim()).map(([k,t]) => H('article',{className:'card'}, H('h3',{textContent:t}), H('p',{className:'pre',textContent:SITE.info[k]})))); }
 function renderTeam(){ const t = SITE.team.filter(p => (p.name || '').trim()); $('#teamBox').hidden = !t.length;
  $('#teamList').replaceChildren(...t.map(p => H('div',{className:'per'}, (p.photo ? H('img',{className:'av',src:p.photo,alt:'Foto de ' + p.name}) : H('div',{className:'av',textContent:p.name.trim().split(/\s+/).slice(0,2).map(w => w[0]).join('').toUpperCase()})), H('div',{}, H('b',{textContent:p.name}), H('span',{textContent:p.role || ''}))))); }
 function renderThanks(){ const x = [['Institución Educativa San Joaquín', SITE.thanks.colegio], ['Universidad Popular del Cesar', SITE.thanks.universidad]].filter(([,v]) => (v || '').trim());
  $('#thanksGrid').replaceChildren(...x.map(([t,v]) => H('article',{className:'card'}, H('h3',{textContent:t}), H('p',{className:'pre',textContent:v})))); }
 function renderContacts(){ const c = SITE.contacts.filter(x => EMAIL.test(x.email || ''));
  $('#contactMain').replaceChildren(H('p',{className:'muted',textContent:'Los datos de contacto se publicarán próximamente.'}));
  $('#contactList').replaceChildren(...(c.length ? c.map(x => H('li',{}, H('b',{textContent:x.name || ''}), x.role ? ' · ' + x.role + ' · ' : ' · ', H('a',{href:'mailto:' + x.email, textContent:x.email}))) : [H('li',{className:'muted',textContent:'Los datos de contacto se publicarán próximamente.'})])); }
/* panel del proyecto: las cifras cuentan desde 0 hasta su valor y las barras crecen cuando el panel se ve en pantalla */
 const dash = {p:(reduce || !('IntersectionObserver' in window)) ? 1 : 0, raf:0}, ease = t => 1 - Math.pow(1 - t, 3);
 const cnt = (v, c) => { const b = H('b',{className:'cnt' + (c || ''),textContent:v}); b.dataset.v = v; b.setAttribute('aria-hidden','true'); return b; };
 function applyDash(){ const e = ease(dash.p); $$('#panel .cnt').forEach(el => { el.textContent = Math.round(+el.dataset.v * e); }); $$('#panel .bar i').forEach(i => { i.style.transform = 'scaleX(' + e + ')'; }); }
 function startDash(){ cancelAnimationFrame(dash.raf); if (reduce) { dash.p = 1; applyDash(); return; }
  const t0 = performance.now(); dash.p = 0; applyDash();
  const step = now => { dash.p = Math.min(1, (now - t0) / 1900); applyDash(); if (dash.p < 1) dash.raf = requestAnimationFrame(step); }; dash.raf = requestAnimationFrame(step); }
 function renderDash(){ const P = PL(), fam = {}, ini = {hojas:0, flores:0};
  P.forEach(p => { const f = p.fam.split(' (')[0]; fam[f] = (fam[f] || 0) + 1; if (/hoja/i.test(p.part)) ini.hojas++; if (/flor/i.test(p.part)) ini.flores++; });
  $('#kpis').replaceChildren(...[[P.length,'Plantas en el herbario'],[P.length,'Fichas educativas'],[Object.keys(fam).length,'Familias botánicas'],[SITE.gallery.length,'Fotos del proyecto']].map(([v,l]) => H('div',{className:'kpi',role:'group','aria-label':v + ' ' + l}, cnt(v), H('span',{textContent:l}))));
  const bars = (box, o) => { const m = Math.max(1, ...Object.values(o)); $(box).replaceChildren(...Object.entries(o).sort((a,b) => b[1]-a[1]).map(([k,n]) => { const i = H('i'); i.style.width = Math.round(n/m*100) + '%'; return H('div',{className:'bar',role:'group','aria-label':k + ': ' + n,title:k + ': ' + n}, H('span',{textContent:k}), i, cnt(n, ' s')); })); };
  bars('#barsFam', fam); bars('#barsPart', {Hojas:ini.hojas, Flores:ini.flores});
  $('#heroChips').replaceChildren(...P.map(p => H('li',{}, H('a',{href:'#planta-' + p.id, textContent:p.n})))); applyDash(); }

 /* ---------- carrusel de la galería ---------- */
 let gi = 0, gt = null, gpaused = reduce; const gn = () => SITE.gallery.length;
 function paint(){ const s = SITE.gallery[gi]; if (!s) return; const img = $('#carousel .big>img'); img.src = s.url; img.alt = s.alt || s.title || '';
  $('#carousel .cap2 b').textContent = s.title || ''; $('#carousel .cap2 span').textContent = (s.text ? s.text + ' · ' : '') + (gi+1) + ' de ' + gn();
  $$('#carousel .th button').forEach((b,k) => { b.classList.toggle('on', k === gi); b.setAttribute('aria-current', k === gi); }); }
 function go(n, user){ gi = (n + gn()) % gn(); paint(); if (user) restart(); }
 function restart(){ clearInterval(gt); if (!gpaused && gn() > 1) gt = setInterval(() => go(gi+1), 6000); }
 function renderGallery(){ const box = $('#carousel'); clearInterval(gt); box.replaceChildren();
  if (!gn()) { box.append(H('p',{className:'sub',textContent:'Pronto habrá fotos del proyecto.'})); return; }
  gi = Math.min(gi, gn()-1);
  const prev = H('button',{className:'arw',type:'button','aria-label':'Foto anterior',textContent:'‹',on:{click:() => go(gi-1,true)}}), next = H('button',{className:'arw',type:'button','aria-label':'Foto siguiente',textContent:'›',on:{click:() => go(gi+1,true)}});
  prev.style.left = '14px'; next.style.right = '14px';
  const pause = H('button',{className:'pausebtn',type:'button',textContent:gpaused ? 'Reanudar' : 'Pausar',on:{click:() => { gpaused = !gpaused; pause.textContent = gpaused ? 'Reanudar' : 'Pausar'; restart(); }}});
  box.append(H('div',{className:'big'}, H('img',{alt:''}), prev, next, H('div',{className:'cap2'}, H('b'), H('span')), pause),
   H('div',{className:'th'}, ...SITE.gallery.map((s,k) => H('button',{type:'button','aria-label':'Ver foto ' + (k+1),on:{click:() => go(k,true)}}, H('img',{src:s.url,alt:''})))));
  box.onmouseenter = () => clearInterval(gt); box.onmouseleave = restart; paint(); restart(); }

 function render(){ renderHero(); renderQue(); renderLearn(); renderInfo(); renderTeam(); renderThanks(); renderContacts(); renderGallery(); renderDash(); $('#pie').textContent = SITE.info.pie || ''; }
 window.HE_SITE = { render };

 /* ---------- páginas: inicio, herbario 3D y administración ---------- */
 const pgHome = $('#pgHome'), pgHerb = $('#pgHerb'), pgAdmin = $('#pgAdmin'), panelFooter = $('#panel');
 const pageOf = h => h === '#admin' ? 'admin' : (h === '#herbario' || h.startsWith('#planta-')) ? 'herb' : 'home';
 function route(first){
  const h = location.hash, pg = pageOf(h), was = !pgAdmin.hidden ? 'admin' : !pgHerb.hidden ? 'herb' : 'home';
  pgHome.hidden = pg !== 'home'; pgHerb.hidden = pg !== 'herb'; pgAdmin.hidden = pg !== 'admin';
  panelFooter.hidden = pg !== 'home' || h !== '#panel';
  document.title = pg === 'herb' ? 'Herbario 3D · Herbario Escolar' : pg === 'admin' ? 'Panel administrativo · Herbario Escolar' : 'Herbario Escolar';
  if (pg === was || first === true) return;
  if (pg !== 'home') scrollTo(0,0); else { const t = h.length > 1 && document.getElementById(h.slice(1)); t ? t.scrollIntoView() : scrollTo(0,0); }
 }
 addEventListener('hashchange', () => route()); route(true); render();
 if (!location.hash || location.hash === '#inicio') panelFooter.hidden = true;
 const rp = $('#dashReplay'); if (rp) rp.onclick = startDash;
 if ('IntersectionObserver' in window) { let seen = false; new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !seen) { seen = true; startDash(); } else if (!e.isIntersecting) seen = false; }), {threshold:.3}).observe($('#panel')); }
})();
