// The page background: a slow NURBS-like surface drawn with its isocurves, as Rhino shows a surface
export function createBack(calm) {
  const host = document.querySelector('.back'), canvas = host.querySelector('canvas'), g = canvas.getContext('2d');
  const noise = document.createElement('canvas'); noise.width = noise.height = 128;
  const n = noise.getContext('2d'), px = n.createImageData(128, 128);
  for (let i = 0; i < px.data.length; i += 4) { px.data[i] = px.data[i + 1] = px.data[i + 2] = Math.random() * 255; px.data[i + 3] = 255; }
  n.putImageData(px, 0, 0); host.style.setProperty('--grain', `url(${noise.toDataURL()})`);
  const U = 46, V = 30, P = new Float32Array((U + 1) * (V + 1) * 2);
  let W, H, last = 0, mx = 0, my = 0, tx = 0, ty = 0;
  const lights = Array.from({ length: 9 }, (_, i) => ({ row: 3 + i * 3 % V, at: Math.random(), pace: 0.025 + Math.random() * 0.03 }));
  function size() { const k = Math.min(devicePixelRatio, 1.5); W = innerWidth; H = innerHeight; canvas.width = W * k; canvas.height = H * k; g.setTransform(k, 0, 0, k, 0, 0); draw(last); }
  const wave = (u, v, t) => Math.sin(u * 5.2 + t * 0.32) * Math.cos(v * 3.4 - t * 0.22) * 0.55 + Math.sin(u * 2.3 - v * 4.6 + t * 0.2) * 0.6;
  function draw(ms) {
    const t = ms / 1000 + scrollY * 0.0011;
    mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
    for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) {
      const u = i / U * 2 - 1, v = j / V, depth = 0.55 + (1 - v) * 2.1, o = (j * (U + 1) + i) * 2;
      P[o] = W * (0.5 + (u * 1.75 + mx * 0.05) / depth);
      P[o + 1] = H * (0.36 + (0.44 - wave(u, v, t) * 0.2 + my * 0.03) / depth);
    }
    g.clearRect(0, 0, W, H); g.lineWidth = 1;
    const curve = (count, at) => { g.beginPath(); g.moveTo(P[at(0)], P[at(0) + 1]);
      for (let k = 1; k < count; k++) { const a = at(k), b = at(k + 1); g.quadraticCurveTo(P[a], P[a + 1], (P[a] + P[b]) / 2, (P[a + 1] + P[b + 1]) / 2); } g.stroke(); };
    for (let j = 0; j <= V; j++) { g.strokeStyle = `rgba(150,176,255,${0.05 + 0.2 * (j / V)})`; curve(U, k => (j * (U + 1) + k) * 2); }
    g.strokeStyle = 'rgba(160,150,255,.1)';
    for (let i = 0; i <= U; i += 1) curve(V, k => (k * (U + 1) + i) * 2);
    for (const l of lights) { // small lights that run along the curves
      const f = ((l.at + ms / 1000 * l.pace) % 1) * U, i = Math.min(U - 1, f | 0), a = (l.row * (U + 1) + i) * 2, k = f - i;
      const x = P[a] + (P[a + 2] - P[a]) * k, y = P[a + 1] + (P[a + 3] - P[a + 1]) * k, r = 10 + 26 * l.row / V;
      const s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, 'rgba(225,232,255,.9)'); s.addColorStop(0.12, 'rgba(140,160,255,.5)'); s.addColorStop(1, 'rgba(120,130,255,0)');
      g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }
  addEventListener('resize', size); size();
  if (calm) return;
  addEventListener('pointermove', e => { tx = e.clientX / W * 2 - 1; ty = e.clientY / H * 2 - 1; }, { passive: true });
  const covered = () => { const r = document.querySelector('.hero').getBoundingClientRect(); return r.bottom >= H; };
  requestAnimationFrame(function loop(now) { requestAnimationFrame(loop); if (now - last < 30 || covered()) return; last = now; draw(now); });
}
