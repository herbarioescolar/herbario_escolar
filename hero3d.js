/* Portada: los modelos 3D de las plantas giran y van pasando dentro del cuadro de la portada */
(() => {
 const cv = document.getElementById('heroCv');
 if (!cv || !window.THREE || !window.HE || !HE.build) return;
 let ren; try { ren = new THREE.WebGLRenderer({canvas:cv, antialias:true, alpha:true}); } catch (e) { return; }
 const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
 ren.setPixelRatio(Math.min(devicePixelRatio, 2)); ren.shadowMap.enabled = true;
 const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, .05, 50);
 scene.add(new THREE.HemisphereLight(0xe6f7e1, 0x1c3326, .95));
 const sun = new THREE.DirectionalLight(0xfff4de, 1.15); sun.position.set(3, 5, 4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
 Object.assign(sun.shadow.camera, {left:-3, right:3, top:3, bottom:-3, near:1, far:15}); scene.add(sun);
 const floor = new THREE.Mesh(new THREE.CircleGeometry(1.5, 64), new THREE.MeshStandardMaterial({color:0x143024, roughness:1}));
 floor.rotation.x = -Math.PI/2; floor.receiveShadow = true; scene.add(floor);

 const P = HE.PLANTS, cache = {}, box = document.getElementById('heroChips');
 let i = 0, cur = null, born = 0, last = performance.now(), prev = last, hold = false, sw = 0, sh = 0, lastHi = 0;
 const chips = () => [...document.querySelectorAll('#heroChips a')];
 function mark(){ chips().forEach((a, j) => a.setAttribute('aria-current', j === i)); }
 function show(k){
  i = (k + P.length) % P.length; if (cur) scene.remove(cur);
  cur = cache[i] || (cache[i] = HE.build(P[i])); cur.rotation.y = 0; cur.scale.setScalar(.01); born = performance.now(); scene.add(cur);
  const u = cur.userData; cam.position.set(0, u.H - .5 + Math.sin(.22) * u.D, Math.cos(.22) * u.D); cam.lookAt(0, u.H - .5, 0); mark();
 }
 const pick = e => { const a = e.target.closest && e.target.closest('a'); if (!a) return; const k = chips().indexOf(a); if (k >= 0) { hold = true; show(k); } };
 box.addEventListener('mouseover', pick); box.addEventListener('focusin', pick);
 box.addEventListener('mouseleave', () => { hold = false; last = performance.now(); });
 box.addEventListener('focusout', () => { hold = false; last = performance.now(); });

 function tick(now){
  requestAnimationFrame(tick);
  if (!cv.offsetWidth || document.hidden) { prev = now; return; }
  const w = cv.clientWidth, h = cv.clientHeight;
  if (w !== sw || h !== sh) { sw = w; sh = h; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  const dt = Math.min((now - prev) / 1000, .05); prev = now;
  if (!reduce) cur.rotation.y += dt * .6;
  const s = Math.min(1, (now - born) / 700); cur.scale.setScalar(.01 + .99 * (1 - Math.pow(1 - s, 3)));
  if (!hold && !reduce && now - last > 5200) { show(i + 1); last = now; }
  if (now - lastHi > 600) { mark(); lastHi = now; }
  ren.render(scene, cam);
 }
 show(0); requestAnimationFrame(tick);
})();
