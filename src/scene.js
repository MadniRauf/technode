// The 3D scenes. One stage, five subjects; loaded only when a stage is on screen.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const YELLOW = 0xffd60a;
const metal = (color, roughness = 0.28) => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness });
const plain = (color, roughness = 0.5) => new THREE.MeshStandardMaterial({ color, roughness });
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); return o; };

function picture(url, ctx) {
  const t = new THREE.TextureLoader().load(url, ctx.redraw);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function drawn(w, h, paint) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/* The TechNode seal as a coin, with real program screens going round it. */
function core(ctx) {
  const g = new THREE.Group(), coin = new THREE.Group();
  const side = mesh(new THREE.CylinderGeometry(1.42, 1.42, 0.2, 128, 1, true), metal(0xe8b400)); side.rotation.x = Math.PI / 2;
  const face = new THREE.MeshStandardMaterial({ map: picture('img/seal-face.webp', ctx), roughness: 0.42 });
  const front = mesh(new THREE.CircleGeometry(1.36, 96), face, 0, 0, 0.09), back = mesh(new THREE.CircleGeometry(1.36, 96), face, 0, 0, -0.09);
  back.rotation.y = Math.PI;
  coin.add(side, front, back);
  for (const z of [0.1, -0.1]) coin.add(mesh(new THREE.TorusGeometry(1.41, 0.065, 20, 128), metal(YELLOW, 0.2), 0, 0, z));
  g.add(coin);

  const ring = new THREE.Group(); ring.rotation.x = 0.3; g.add(ring);
  const wire = mesh(new THREE.TorusGeometry(2.55, 0.012, 8, 160), new THREE.MeshBasicMaterial({ color: YELLOW })); wire.rotation.x = Math.PI / 2; ring.add(wire);
  const panels = ['img/hms-dashboard.webp', 'img/pakwan-order.webp', 'img/solar-trial.webp'].map((url, i) => {
    const p = new THREE.Group();
    p.add(mesh(new RoundedBoxGeometry(1.94, 1.1, 0.06, 4, 0.03), plain(0xffffff, 0.35)));
    p.add(mesh(new THREE.PlaneGeometry(1.86, 1.02), new THREE.MeshBasicMaterial({ map: picture(url, ctx) }), 0, 0, 0.033));
    ring.add(p); return { p, a: i * Math.PI * 2 / 3 };
  });
  const dots = Array.from({ length: 9 }, (_, i) => { const d = mesh(new THREE.SphereGeometry(0.05, 16, 12), metal(YELLOW, 0.3)); ring.add(d); return { d, a: i * Math.PI * 2 / 9 + 0.35 }; });
  ctx.camera.position.set(0, 0.55, 9);
  return { g, step(t) {
    coin.rotation.y = Math.sin(t * 0.5) * 0.75; coin.position.y = Math.sin(t * 0.9) * 0.05;
    for (const { p, a } of panels) { const b = a + t * 0.22 + 0.5; p.position.set(Math.sin(b) * 2.55, 0, Math.cos(b) * 2.55); p.rotation.set(-0.3, Math.sin(b) * 0.5, 0); }
    for (const { d, a } of dots) { const b = a + t * 0.22; d.position.set(Math.sin(b) * 2.55, 0, Math.cos(b) * 2.55); }
  } };
}

/* Hospital: a cross with a pulse running round it. */
function hms(ctx) {
  const g = new THREE.Group(), a = 0.52, b = 1.5, s = new THREE.Shape();
  [[-a, b], [a, b], [a, a], [b, a], [b, -a], [a, -a], [a, -b], [-a, -b], [-a, -a], [-b, -a], [-b, a], [-a, a]].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y));
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: true, bevelSize: 0.13, bevelThickness: 0.13, bevelSegments: 6 }); geo.center();
  const cross = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.22 })); g.add(cross);
  const beat = (u) => { const k = (u * 4) % 1; const p = (c, w, h) => h * Math.exp(-(((k - c) / w) ** 2)); return p(0.3, 0.035, 0.12) + p(0.44, 0.014, -0.18) + p(0.5, 0.018, 1) + p(0.56, 0.016, -0.32) + p(0.74, 0.05, 0.2); };
  const pts = Array.from({ length: 900 }, (_, i) => { const u = i / 900, r = u * Math.PI * 2; return new THREE.Vector3(Math.sin(r) * 2.5, beat(u) * 0.95, Math.cos(r) * 2.5); });
  const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 1400, 0.028, 8, true);
  const pulse = new THREE.ShaderMaterial({ uniforms: { t: { value: 0 } }, transparent: true,
    vertexShader: 'varying float u; void main(){ u=uv.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform float t; varying float u; void main(){ float d=fract(t-u); float h=exp(-d*5.); gl_FragColor=vec4(mix(vec3(1.,.84,.04),vec3(1.),smoothstep(.9,1.,h)),.28+.72*h); }' });
  const line = new THREE.Mesh(tube, pulse); line.rotation.x = 0.16; g.add(line);
  ctx.camera.position.set(0, 0.7, 7.6);
  return { g, step(t) { cross.rotation.y = -0.45 + Math.sin(t * 0.45) * 0.4; const k = (t * 0.88) % 1; const h = 1 + 0.045 * Math.exp(-(((k - 0.12) / 0.07) ** 2)); cross.scale.setScalar(h); pulse.uniforms.t.value = t * 0.22; } };
}

/* Catering: a degh on the fire, lid up, steam rising. */
function pakwan(ctx) {
  const g = new THREE.Group(), copper = metal(0xe3a33a, 0.3); copper.side = THREE.DoubleSide;
  const prof = [[0, -1.25], [0.85, -1.22], [1.4, -0.95], [1.68, -0.45], [1.7, 0], [1.5, 0.42], [1.18, 0.66], [1.1, 0.82], [1.16, 0.93], [1.36, 1.0], [1.4, 1.05], [1.34, 1.08], [1.1, 1.0], [1.02, 0.84]];
  const curve = new THREE.CatmullRomCurve3(prof.map(([x, y]) => new THREE.Vector3(x, y, 0)));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(curve.getPoints(90).map((p) => new THREE.Vector2(Math.max(p.x, 0), p.y)), 96), copper));
  const band = mesh(new THREE.TorusGeometry(1.7, 0.035, 12, 96), metal(0xfff0c0, 0.2), 0, -0.1, 0); band.rotation.x = Math.PI / 2; g.add(band);
  for (const s of [1, -1]) { const h = mesh(new THREE.TorusGeometry(0.3, 0.06, 14, 40), metal(0xb97a1c, 0.35), s * 1.66, 0.36, 0); h.rotation.y = 0.35 * s; g.add(h); }
  const rice = mesh(new THREE.SphereGeometry(1.06, 48, 16, 0, Math.PI * 2, 0, 0.7), plain(0xfff3d6, 0.9), 0, 0.02, 0); g.add(rice);
  const grain = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.018, 0.09, 3, 6), new THREE.MeshStandardMaterial({ roughness: 0.7 }), 420), m = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < 420; i++) { const r = Math.sqrt((i * 0.618) % 1) * 0.92, q = i * 2.399, y = Math.sqrt(1.06 ** 2 - r * r * 0.9) + 0.02; m.position.set(Math.cos(q) * r, y, Math.sin(q) * r); m.rotation.set(1.4 + Math.sin(i * 7) * 0.4, i * 1.7, i * 2.3); m.updateMatrix(); grain.setMatrixAt(i, m.matrix); grain.setColorAt(i, c.set(i % 6 ? 0xfffaf0 : i % 12 ? 0xf08a1d : 0xffc233)); }
  g.add(grain);
  const lid = new THREE.Group();
  lid.add(mesh(new THREE.SphereGeometry(1.95, 64, 20, 0, Math.PI * 2, 0, 0.72), copper, 0, -1.47, 0));
  lid.add(mesh(new THREE.SphereGeometry(0.15, 24, 18), metal(0xfff0c0, 0.2), 0, 0.6, 0)); g.add(lid);
  const puff = drawn(128, 128, (x) => { const r = x.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 128, 128); });
  const steam = Array.from({ length: 16 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, depthWrite: false })); g.add(s); return { s, o: i / 16, x: Math.sin(i * 12.9) * 0.55, z: Math.cos(i * 4.1) * 0.4 }; });
  const fire = new THREE.PointLight(0xff6a1a, 30, 9); fire.position.set(0.4, -2.1, 1.7); g.add(fire);
  g.position.y = -0.35; ctx.camera.position.set(0, 1.9, 7.4);
  return { g, step(t) {
    lid.position.set(0.72, 1.62 + Math.sin(t * 0.8) * 0.08, -0.35); lid.rotation.set(-0.12, 0, -0.42 + Math.sin(t * 0.8) * 0.03);
    fire.intensity = 26 + Math.sin(t * 9) * 5 + Math.sin(t * 23) * 4;
    for (const { s, o, x, z } of steam) { const k = (t * 0.16 + o) % 1; s.position.set(x + Math.sin(t * 0.7 + o * 9) * 0.22 * k, 0.9 + k * 2.3, z); s.scale.setScalar(0.5 + k * 1.5); s.material.opacity = Math.sin(k * Math.PI) * 0.5; }
  } };
}

/* Solar: a panel that follows the sun. */
function solar(ctx) {
  const g = new THREE.Group(), head = new THREE.Group();
  const cells = drawn(1024, 640, (x, w, h) => {
    x.fillStyle = '#dfe8f5'; x.fillRect(0, 0, w, h); const nx = 10, ny = 6, p = 5, cw = (w - p) / nx, ch = (h - p) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const X = p + i * cw, Y = p + j * ch, W = cw - p, H = ch - p, gr = x.createLinearGradient(X, Y, X + W, Y + H); gr.addColorStop(0, '#17418f'); gr.addColorStop(1, '#0a1f52');
      x.fillStyle = gr; x.beginPath(); x.moveTo(X + 10, Y); x.lineTo(X + W - 10, Y); x.lineTo(X + W, Y + 10); x.lineTo(X + W, Y + H - 10); x.lineTo(X + W - 10, Y + H); x.lineTo(X + 10, Y + H); x.lineTo(X, Y + H - 10); x.lineTo(X, Y + 10); x.fill();
      x.fillStyle = 'rgba(210,225,250,.55)'; for (const k of [0.25, 0.5, 0.75]) x.fillRect(X + W * k, Y, 1.5, H);
    } });
  head.add(mesh(new RoundedBoxGeometry(4, 2.5, 0.12, 4, 0.04), metal(0xdfe6ee, 0.35)));
  head.add(mesh(new THREE.PlaneGeometry(3.84, 2.34), new THREE.MeshStandardMaterial({ map: cells, roughness: 0.16, metalness: 0.1 }), 0, 0, 0.062));
  head.position.y = 0.15; g.add(head);
  const pole = metal(0xb9c4d0, 0.4); g.add(mesh(new THREE.CylinderGeometry(0.08, 0.1, 2, 24), pole, 0, -1.05, -0.18), mesh(new THREE.CylinderGeometry(0.75, 0.85, 0.1, 48), pole, 0, -2.05, -0.18));
  const sun = mesh(new THREE.SphereGeometry(0.4, 40, 28), new THREE.MeshBasicMaterial({ color: 0xffc21a })); g.add(sun);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: drawn(256, 256, (x) => { const r = x.createRadialGradient(128, 128, 20, 128, 128, 128); r.addColorStop(0, 'rgba(255,205,60,.75)'); r.addColorStop(0.4, 'rgba(255,170,30,.22)'); r.addColorStop(1, 'rgba(255,160,20,0)'); x.fillStyle = r; x.fillRect(0, 0, 256, 256); }), transparent: true, depthWrite: false })); glow.scale.setScalar(3); g.add(glow);
  const rays = new THREE.Group(); for (let i = 0; i < 12; i++) { const r = mesh(new RoundedBoxGeometry(0.07, 0.24, 0.05, 2, 0.02), new THREE.MeshBasicMaterial({ color: 0xffc21a })); const a = i / 12 * Math.PI * 2; r.position.set(Math.sin(a) * 0.66, Math.cos(a) * 0.66, 0); r.rotation.z = -a; rays.add(r); } g.add(rays);
  const light = new THREE.PointLight(0xffd27a, 60, 20); g.add(light);
  g.position.y = -0.3; ctx.camera.position.set(0, 0.5, 9);
  return { g, step(t) {
    const a = Math.sin(t * 0.28) * 0.95, p = [Math.sin(a) * 2.7, 1.35 + Math.cos(a) * 1.0, 1.0];
    for (const o of [sun, glow, rays, light]) o.position.set(...p); rays.rotation.z = t * 0.25;
    head.rotation.set(-0.42, Math.sin(a) * 0.62, 0, 'YXZ');
  } };
}

/* Courses: a keyboard, one key for each subject. */
function keys(ctx) {
  const g = new THREE.Group(), names = ['DIT', 'W', 'X', 'Ps', 'Ai', 'Pr', '</>', 'Py', 'En', 'SEO', 'Rs', 'CIT'], cols = 4, list = [];
  const tint = { DIT: '#ffb800', CIT: '#ffb800' };
  const base = mesh(new RoundedBoxGeometry(5.15, 0.4, 3.95, 5, 0.16), new THREE.MeshStandardMaterial({ color: 0x0a1c63, roughness: 0.35 }), 0, -0.42, 0); g.add(base);
  const cap = new RoundedBoxGeometry(1.06, 0.62, 1.06, 5, 0.13), at = cap.attributes.position;
  for (let i = 0; i < at.count; i++) if (at.getY(i) > 0) { at.setX(i, at.getX(i) * 0.86); at.setZ(i, at.getZ(i) * 0.86); } cap.computeVertexNormals();
  names.forEach((n, i) => {
    const bg = tint[n] || '#ffffff', k = new THREE.Group(), x = (i % cols - 1.5) * 1.18, z = (Math.floor(i / cols) - 1) * 1.18;
    k.add(new THREE.Mesh(cap, new THREE.MeshStandardMaterial({ color: bg, roughness: 0.38 })));
    const top = mesh(new THREE.PlaneGeometry(0.72, 0.72), new THREE.MeshBasicMaterial({ transparent: true, map: drawn(256, 256, (c) => { c.fillStyle = '#0a1c63'; c.font = `800 ${n.length > 2 ? 100 : 136}px "Archivo Variable", Arial, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, 128, 134, 244); }) }), 0, 0.313, 0);
    top.rotation.x = -Math.PI / 2; k.add(top); k.position.set(x, 0, z); g.add(k); list.push({ k, x, z, i, y: 0 });
  });
  g.rotation.set(0.12, -0.5, 0); ctx.camera.position.set(0, 5.2, 6.6); ctx.look = new THREE.Vector3(0, -0.2, 0);
  const v = new THREE.Vector3();
  return { g, step(t) {
    for (const q of list) {
      const beat = (t * 1.6) % names.length, d = Math.abs(((q.i * 5) % names.length) - beat); let press = Math.max(0, 1 - d * 1.6);
      if (ctx.over) { v.set(q.x, 0, q.z); g.localToWorld(v).project(ctx.camera); press = Math.max(0, 1 - Math.hypot(v.x - ctx.px, v.y - ctx.py) * 3.4); }
      q.y += (press - q.y) * 0.2; q.k.position.y = -q.y * 0.24;
    } } };
}

const kinds = { core, hms, pakwan, solar, keys };

export async function start(box, { still }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6)); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60), ctx = { camera, redraw: () => { if (still && box.classList.contains('live')) draw(); }, px: 0, py: 0, over: false, look: new THREE.Vector3() };
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.62;
  const sunlight = new THREE.DirectionalLight(0xffffff, 1.35); sunlight.position.set(3, 5, 5); scene.add(sunlight);
  const { g, step } = kinds[box.dataset.stage](ctx), turn = new THREE.Group(); turn.add(g); scene.add(turn);
  const home = camera.position.clone(); let spin = 0, vel = 0, drag = null, t = 2, last = 0, id = 0, seen = false;
  function size() {
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.position.copy(home).multiplyScalar(Math.max(1, 1.16 / camera.aspect)); camera.lookAt(ctx.look); camera.updateProjectionMatrix(); if (!id && box.classList.contains('live')) draw();
  }
  function draw() { step(t); renderer.render(scene, camera); }
  function loop(now) {
    id = requestAnimationFrame(loop); const d = Math.min(0.05, (now - last) / 1000 || 0); last = now; t += d;
    if (drag === null) { spin += vel; vel *= 0.94; spin *= 0.985; }
    turn.rotation.y += (spin + ctx.px * 0.16 - turn.rotation.y) * 0.08; turn.rotation.x += (-ctx.py * 0.07 - turn.rotation.x) * 0.08; draw();
  }
  const run = () => { const on = seen && !document.hidden && !still; if (on && !id) { last = performance.now(); id = requestAnimationFrame(loop); } else if (!on && id) { cancelAnimationFrame(id); id = 0; } };
  size(); await renderer.compileAsync(scene, camera); // the picture stays until the graphics card is ready
  box.append(renderer.domElement); draw(); renderer.getContext().finish(); box.classList.add('live');
  new ResizeObserver(size).observe(box);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(box);
  document.addEventListener('visibilitychange', run);
  if (still) return;
  box.addEventListener('pointermove', (e) => { const r = box.getBoundingClientRect(); ctx.px = (e.clientX - r.left) / r.width * 2 - 1; ctx.py = 1 - (e.clientY - r.top) / r.height * 2; ctx.over = e.pointerType === 'mouse'; if (drag !== null) { vel = (e.clientX - drag) * 0.006; spin += vel; drag = e.clientX; } });
  box.addEventListener('pointerleave', () => { ctx.over = false; ctx.px = ctx.py = 0; });
  box.addEventListener('pointerdown', (e) => { drag = e.clientX; box.setPointerCapture(e.pointerId); });
  for (const n of ['pointerup', 'pointercancel']) box.addEventListener(n, () => { drag = null; });
}
