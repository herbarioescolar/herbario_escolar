/* Panel administrativo: base de datos y carga de imágenes (solo en la página publicada, capacidades db + assets + user) */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
if (!window.claude || !claude.use || !window.HE || !window.SITE) return;
const HE = window.HE, SITE = window.SITE, DEF = window.SITE_DEFAULTS;
const H = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) { if (n === 'on') for (const [ev, f] of Object.entries(v)) e.addEventListener(ev, f); else if (n in e) e[n] = v; else e.setAttribute(n, v); } e.append(...k.filter(x => x != null && x !== false)); return e; };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RAW = {gallery:[], team:[], contacts:[], fases:[], habilidades:[], info:null, thanks:null};
let db, assets, downloads, adm = false, photos = [], selP = HE.PLANTS[0].id, selT = HE.PLANTS[0].id;
const say = (t, ok) => { const s = $('#adminMsg'); if (s) { s.textContent = t; s.className = ok ? 'ok' : 'bad'; } };
const btn = (t, f, dis) => H('button',{className:'qb',type:'button',disabled:!!dis,textContent:t,on:{click:async () => { try { await f(); } catch (x) { say('Error: ' + (x.message || x.code || x), 0); } }}});
const armed = (t, f) => { let tm; const b = btn(t, async () => { if (b.dataset.a) { clearTimeout(tm); delete b.dataset.a; b.textContent = t; return f(); } b.dataset.a = 1; b.textContent = '¿Seguro? Pulsa de nuevo'; tm = setTimeout(() => { delete b.dataset.a; b.textContent = t; }, 3500); }); return b; };
const lab = (t, el) => H('label',{className:'alab'}, t, el);
const plantSel = (cur, f) => H('select',{on:{change:e => f(e.target.value)}}, ...HE.PLANTS.map(p => H('option',{value:p.id,selected:p.id === cur,textContent:p.n})));
const byOrder = a => a.sort((p, q) => (p.order || 0) - (q.order || 0));
const rows = s => byOrder(s.docs.map(x => ({id:x.id, ...x.data()})));

/* combina lo guardado en la base de datos con el contenido por defecto */
function apply(){
 const init = !!RAW.info, pick = (raw, def) => init || raw.length ? raw : def;
 SITE.gallery = pick(RAW.gallery, DEF.gallery); SITE.team = pick(RAW.team, DEF.team); SITE.contacts = RAW.contacts; SITE.fases = pick(RAW.fases, DEF.fases); SITE.habilidades = pick(RAW.habilidades, DEF.habilidades);
 SITE.info = {...DEF.info, ...(RAW.info || {})}; SITE.thanks = {...DEF.thanks, ...(RAW.thanks || {})};
 window.HE_SITE.render(); renderAdmin();
}

/* imágenes: se reducen y se les quita la ubicación antes de subirlas */
async function prep(src, max = 1600){ const bm = await createImageBitmap(src), sc = Math.min(1, max / Math.max(bm.width, bm.height)), c = document.createElement('canvas'); c.width = Math.round(bm.width * sc); c.height = Math.round(bm.height * sc); c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height); return new Promise(r => c.toBlob(r, 'image/jpeg', .82)); }
async function upload(files, after, max){
 if (!assets) { say('La carga de imágenes no está disponible en esta vista.', 0); return; }
 for (const f of files) { say('Subiendo ' + (f.name || 'imagen') + '…', 1);
  try { const r = await assets.upload(await prep(f, max)); await after(r); } catch (x) { say('No se pudo subir: ' + (x.message || x.code || x), 0); return; } }
 say('Listo.', 1); renderAdmin(true);
}
async function swapIn(col, list, a, b){ const A = list[a], B = list[b]; if (!A || !B) return; await db.doc(col + '/' + A.id).update({order:B.order}); await db.doc(col + '/' + B.id).update({order:A.order}); }

/* editor genérico de listas (equipo, contactos) */
const photoBlock = (col, r) => { const drop = async () => { if (r.photoAsset && assets) try { await assets.delete(r.photoAsset); } catch (e) {} };
 const prev = r.photo ? H('img',{className:'avp',src:r.photo,alt:''}) : H('div',{className:'avp',textContent:(r.name || '?').trim().split(/\s+/).slice(0,2).map(w => w[0]).join('').toUpperCase()});
 return H('div',{className:'phrow'}, prev,
  lab(r.photo ? 'Cambiar foto' : 'Subir foto (opcional)', H('input',{type:'file',accept:'image/*',on:{change:e => upload([...e.target.files].slice(0,1), async x => { await db.doc(col + '/' + r.id).update({photo:x.url,photoAsset:x.id}); await drop(); }, 600)}})),
  r.photo ? armed('Quitar foto', async () => { await db.doc(col + '/' + r.id).update({photo:'',photoAsset:''}); await drop(); say('Foto quitada.', 1); }) : null); };
function listEditor(title, desc, col, list, fields, addLabel, opts = {}){
 const s = H('section',{className:'asec'}, H('h3',{textContent:title}), H('p',{textContent:desc}));
 list.forEach((r, k) => { const ins = fields.map(f => lab(f.l, f.sel ? H('select',{}, ...f.sel.map(o => H('option',{value:o[0],selected:(r[f.k] || 'leaf') === o[0],textContent:o[1]}))) : H(f.ta ? 'textarea' : 'input', f.ta ? {value:r[f.k] || '',rows:3} : {value:r[f.k] || '',type:f.type || 'text'})));
  s.append(H('div',{className:'lrow'}, opts.photo ? photoBlock(col, r) : null, ...ins, H('div',{className:'abt'},
   btn('↑', () => swapIn(col, list, k, k-1), k === 0), btn('↓', () => swapIn(col, list, k, k+1), k === list.length-1),
   btn('Guardar', async () => { const d = {}; fields.forEach((f, i) => { d[f.k] = ins[i].lastChild.value.trim(); });
    if (fields.some(f => f.type === 'email' && d[f.k] && !EMAIL.test(d[f.k]))) { say('Escribe un correo válido.', 0); return; }
    await db.doc(col + '/' + r.id).update(d); say('Guardado.', 1); }),
   armed('Eliminar', async () => { await db.doc(col + '/' + r.id).delete(); if (r.photoAsset && assets) try { await assets.delete(r.photoAsset); } catch (e) {} say('Eliminado.', 1); }))));
 });
 s.append(btn(addLabel, async () => { const d = {order:Date.now()}; fields.forEach(f => { d[f.k] = ''; }); await db.collection(col).add(d); say('Fila agregada: complétala y pulsa Guardar.', 1); }));
 return s;
}
function textForm(title, desc, doc, F, src){
 const els = F.map(([k, l, ta]) => { const e = H(ta ? 'textarea' : 'input',{value:src[k] || '',rows:3}); e.dataset.k = k; return lab(l, e); });
 return H('section',{className:'asec'}, H('h3',{textContent:title}), desc ? H('p',{textContent:desc}) : null, ...els,
  btn('Guardar', async () => { const d = {}; els.forEach(l => { const e = l.lastChild; d[e.dataset.k] = e.value.trim(); }); try { await db.doc(doc).update(d); } catch (e) { await db.doc(doc).set(d); } say('Guardado.', 1); }));
}
const secHero = () => textForm('Texto de la portada', 'Título principal y texto que aparecen junto a la animación 3D. Los botones no cambian.', 'info/main', [['heroTitulo','Título del proyecto',1],['heroTexto','Texto debajo del título',1]], SITE.info);
const secLearn = () => [
 textForm('Cómo construimos: textos', 'Título y subtítulo del bloque de fases.', 'info/main', [['fasesTitulo','Título',0],['fasesSub','Subtítulo',0]], SITE.info),
 listEditor('Cómo construimos: tarjetas', 'Cada tarjeta lleva icono, título y texto. Si no quedan tarjetas, el bloque se oculta.', 'fases', RAW.fases, [{k:'icon',l:'Icono',sel:window.ICON_OPTS},{k:'title',l:'Título'},{k:'text',l:'Texto',ta:true}], 'Agregar tarjeta'),
 textForm('Aprendemos explorando: textos', 'Título, introducción y nota final del bloque.', 'info/main', [['habTitulo','Título',0],['habTexto','Introducción',1],['habNota','Nota final',1]], SITE.info),
 listEditor('Aprendemos explorando: tarjetas', 'Habilidades que se desarrollan.', 'habilidades', RAW.habilidades, [{k:'icon',l:'Icono',sel:window.ICON_OPTS},{k:'title',l:'Título'},{k:'text',l:'Texto',ta:true}], 'Agregar tarjeta'),
 textForm('Aviso "Importante"', 'Recuadro de advertencia sobre el uso de plantas medicinales.', 'info/main', [['impTitulo','Título',0],['impTexto','Texto',1]], SITE.info)];
const secQue = () => textForm('Cuadro "¿Qué es un herbario?"', 'Título y texto que aparecen entre la animación 3D y la información del proyecto. Si dejas ambos vacíos, el cuadro se oculta.', 'info/main', [['queTitulo','Título',0],['queTexto','Texto (definición)',1]], SITE.info);
const secInfo = () => textForm('Información del proyecto', 'Si dejas un campo vacío, su tarjeta no aparece en la página.', 'info/main',
 [['descripcion','Descripción del proyecto',1],['objetivo','Objetivo general',1],['especificos','Objetivos específicos',1],['datos','Datos del proyecto (una línea por dato)',1],['tecnologias','Tecnologías',0],['alcance','Alcance',1],['pie','Línea del pie de página',0]], SITE.info);
const secThanks = () => textForm('Agradecimientos', '', 'thanks/main', [['colegio','Institución Educativa San Joaquín',1],['universidad','Universidad Popular del Cesar',1]], SITE.thanks);
function secGallery(){
 const s = H('section',{className:'asec'}, H('h3',{textContent:'Galería de fotos del proyecto'}), H('p',{textContent:'Sube fotos, cambia su título y texto, ordénalas o elimínalas.'}),
  lab('Subir fotos', H('input',{type:'file',accept:'image/*',multiple:true,on:{change:e => upload([...e.target.files], r => db.collection('gallery').add({url:r.url,assetId:r.id,title:'Nueva foto',text:'',alt:'',order:Date.now()}))}})));
 RAW.gallery.forEach((it, k) => { const t = H('input',{value:it.title || '','aria-label':'Título'}), x = H('textarea',{value:it.text || '',rows:2,'aria-label':'Texto'});
  s.append(H('div',{className:'arow'}, H('img',{src:it.url,alt:''}), H('div',{}, t, x), H('div',{className:'abt'},
   btn('↑', () => swapIn('gallery', RAW.gallery, k, k-1), k === 0), btn('↓', () => swapIn('gallery', RAW.gallery, k, k+1), k === RAW.gallery.length-1),
   btn('Guardar', async () => { await db.doc('gallery/' + it.id).update({title:t.value,text:x.value,alt:t.value}); say('Guardado.', 1); }),
   armed('Eliminar', async () => { await db.doc('gallery/' + it.id).delete(); if (it.assetId && assets) try { await assets.delete(it.assetId); } catch (e) {} say('Eliminada.', 1); }))));
 });
 return s;
}
const secTeam = () => listEditor('Equipo del proyecto', 'Personas que participaron: nombre, rol o descripción y foto. Sin foto se muestran sus iniciales.', 'team', RAW.team, [{k:'name',l:'Nombre'},{k:'role',l:'Rol o descripción',ta:true}], 'Agregar persona', {photo:true});
const secContacts = () => listEditor('Contacto', 'Correos de las personas encargadas. Se muestran en el pie de página.', 'contacts', RAW.contacts, [{k:'name',l:'Nombre'},{k:'role',l:'Cargo o rol'},{k:'email',l:'Correo',type:'email'}], 'Agregar contacto');
function secPhotos(){
 const s = H('section',{className:'asec'}, H('h3',{textContent:'Fotos reales de cada planta'}), H('p',{textContent:'Aparecen en la ficha de la planta, dentro del Herbario 3D.'}), plantSel(selP, v => { selP = v; renderAdmin(true); }),
  lab('Subir fotos de esta planta', H('input',{type:'file',accept:'image/*',multiple:true,on:{change:e => upload([...e.target.files], r => db.collection('plantPhotos').add({plant:selP,url:r.url,assetId:r.id,caption:'',order:Date.now()}))}})));
 photos.filter(p => p.plant === selP).forEach(p => { const c = H('input',{value:p.caption || '',placeholder:'Pie de foto','aria-label':'Pie de foto'});
  s.append(H('div',{className:'arow'}, H('img',{src:p.url,alt:''}), H('div',{}, c), H('div',{className:'abt'},
   btn('Guardar', async () => { await db.doc('plantPhotos/' + p.id).update({caption:c.value}); say('Guardado.', 1); }),
   armed('Eliminar', async () => { await db.doc('plantPhotos/' + p.id).delete(); if (p.assetId && assets) try { await assets.delete(p.assetId); } catch (e) {} say('Eliminada.', 1); }))));
 });
 return s;
}
function secTexts(){ const p = HE.PLANTS.find(x => x.id === selT), e = {...p, ...(HE.OV[p.id] || {})};
 const pr = H('textarea',{rows:4,value:e.props.join('\n')}), us = H('textarea',{rows:3,value:e.use}), wa = H('textarea',{rows:3,value:e.warn}), fa = H('textarea',{rows:2,value:e.fact});
 return H('section',{className:'asec'}, H('h3',{textContent:'Corregir datos de las plantas'}), plantSel(selT, v => { selT = v; renderAdmin(true); }),
  lab('Propiedades y beneficios (una por línea)', pr), lab('Cómo se usa', us), lab('Precaución', wa), lab('¿Sabías que…?', fa),
  btn('Guardar textos', async () => { await db.doc('plants/' + p.id).set({props:pr.value.split('\n').map(x => x.trim()).filter(Boolean),use:us.value,warn:wa.value,fact:fa.value}); say('Guardado.', 1); }),
  armed('Restablecer los textos originales', async () => { await db.doc('plants/' + p.id).delete(); say('Restablecido.', 1); renderAdmin(true); }));
}
const secBackup = () => H('section',{className:'asec'}, H('h3',{textContent:'Copia de seguridad'}), H('p',{textContent:'Descarga un archivo con toda la información cargada.'}),
 btn('Descargar copia (JSON)', async () => { if (!downloads) { say('La descarga no está disponible en esta vista.', 0); return; }
  await downloads.save({filename:'herbario-copia.json', data:new Blob([JSON.stringify({fecha:new Date().toISOString(), ...RAW, fotosPlantas:photos, textosPlantas:HE.OV}, null, 2)], {type:'application/json'})}); say('Copia lista.', 1); }));

function renderAdmin(force){
 const box = $('#adminBox'); if (!box) return;
 if (!adm) { box.replaceChildren(H('p',{textContent:'Esta sección es solo para editores de la página.'})); return; }
 if (!db) { box.replaceChildren(H('p',{textContent:'La base de datos no está disponible en esta vista. Abre la página publicada con tu sesión de Claude.'})); return; }
 const ae = document.activeElement; if (!force && box.contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) return;
 box.replaceChildren(secHero(), secQue(), ...secLearn(), secInfo(), secThanks(), secGallery(), secTeam(), secContacts(), secPhotos(), secTexts(), secBackup());
}

(async () => {
 const [d, a, u, dl] = await Promise.all([claude.use('db'), claude.use('assets'), claude.use('user'), claude.use('downloads')]);
 db = d; assets = a; downloads = dl; adm = !!(u && await u.canEdit());
 if (adm) $('#adminLink').hidden = false;
 if (db) { const un = () => {};
  db.collection('gallery').onSnapshot(s => { RAW.gallery = rows(s); apply(); }, un);
  db.collection('team').onSnapshot(s => { RAW.team = rows(s); apply(); }, un);
  db.collection('fases').onSnapshot(s => { RAW.fases = rows(s); apply(); }, un);
  db.collection('habilidades').onSnapshot(s => { RAW.habilidades = rows(s); apply(); }, un);
  db.collection('contacts').onSnapshot(s => { RAW.contacts = rows(s); apply(); }, un);
  db.doc('info/main').onSnapshot(x => { RAW.info = x.data() || null; apply(); }, un);
  db.doc('thanks/main').onSnapshot(x => { RAW.thanks = x.data() || null; apply(); }, un);
  db.collection('plantPhotos').onSnapshot(s => { photos = rows(s); const m = {}; photos.forEach(p => (m[p.plant] = m[p.plant] || []).push(p)); Object.keys(HE.PH).forEach(k => delete HE.PH[k]); Object.assign(HE.PH, m); HE.render(); renderAdmin(); }, un);
  db.collection('plants').onSnapshot(s => { Object.keys(HE.OV).forEach(k => delete HE.OV[k]); s.docs.forEach(x => { HE.OV[x.id] = x.data(); }); HE.render(); renderAdmin(); }, un);
 }
 renderAdmin(true);
})();
})();
