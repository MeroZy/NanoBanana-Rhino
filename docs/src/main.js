import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { createBack } from './back.js';
gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const root = document.documentElement, OUT = 'expo.out';

createBack(matchMedia('(prefers-reduced-motion: reduce)').matches);
addEventListener('pointermove', e => { const b = e.target.closest?.('.btn'); if (!b) return; const r = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - r.left + 'px'); b.style.setProperty('--y', e.clientY - r.top + 'px'); }, { passive: true });

/* ---------- Compare sliders (mouse, touch and arrow keys through the range input) ---------- */
const sliders = $$('.compare').map(el => {
  const input = $('input', el), state = { cut: +input.value };
  const show = () => el.style.setProperty('--cut', state.cut + '%');
  input.addEventListener('input', () => { gsap.killTweensOf(state); state.cut = +input.value; show(); });
  show();
  return { el, state, show, rest: +el.dataset.rest };
});

/* ---------- Looks: five strips, one of them open ---------- */
const PROMPTS = [
  'This is the picture the plugin captures. With Image Only, it is pasted without a prompt and you write your own.',
  'Render this 3D Rhino model during golden hour sunset. Preserve exact geometry and camera angle. Warm low-angle sunlight, long soft shadows, glowing interior accents, rich atmospheric sky, and cinematic architectural photography.',
  'Render this 3D Rhino model as an atmospheric twilight/night architectural scene. Preserve exact geometry. Deep blue dusk sky, warm glowing interior and landscape lighting, realistic reflections, and crisp architectural night photography.',
  'Render this 3D Rhino model as a clean architectural physical maquette / matte white clay model. Preserve exact geometry. Soft studio daylight, delicate ambient occlusion, subtle paper/plaster texture, and minimalist presentation.',
  'Convert this 3D Rhino viewport into an expressive architectural concept sketch with fine ink linework and subtle watercolor/marker shading while keeping the exact perspective and massing.',
];
const strips = $$('.strip'), tabs = $$('.tabs button'), size = strips.map(() => 1);
let current = 1;
function drawStrips() {
  const sum = size.reduce((a, b) => a + b); let x = 0;
  strips.forEach((s, i) => { const l = x / sum * 100; x += size[i]; s.style.clipPath = `inset(0 ${100 - x / sum * 100}% 0 ${l}%)`; });
}
const grow = () => (innerWidth > 900 ? 6 : 9);
function open(i, calm = matchMedia('(prefers-reduced-motion: reduce)').matches) {
  current = i;
  tabs.forEach((t, j) => t.setAttribute('aria-pressed', j === i));
  $('#stylePrompt').textContent = PROMPTS[i];
  gsap.to(size, { duration: calm ? 0 : 1, ease: OUT, overwrite: true, ...Object.fromEntries(size.map((_, j) => [j, j === i ? grow() : 1])), onUpdate: drawStrips, onComplete: drawStrips });
}
tabs.forEach((t, i) => t.addEventListener('click', () => open(i)));
$('.strips').addEventListener('click', e => {
  const r = e.currentTarget.getBoundingClientRect(), p = (e.clientX - r.left) / r.width * size.reduce((a, b) => a + b);
  let a = 0; for (let i = 0; i < size.length; i++) { a += size[i]; if (p < a) return open(i); }
});
size[1] = grow(); drawStrips();

/* ---------- Motion ---------- */
const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  // Hero: the render sweeps across the Rhino view and the words change colour with it
  const [hero, room] = sliders;
  hero.state.cut = 0; hero.show();
  document.fonts.ready.then(() => {
    const splits = $$('.copy h1, .copy strong').map(el => SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'ln' }));
    const tl = gsap.timeline({ onComplete: () => splits.forEach(s => s.revert()) });
    splits.forEach(s => tl.from(s.lines, { yPercent: 105, duration: 1.1, stagger: 0.09, ease: OUT }, 0));
    tl.from('.copy p', { autoAlpha: 0, y: 16, duration: 0.9, ease: OUT }, 0.25)
      .from('.hero .btn', { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.08, ease: OUT, clearProps: 'all' }, 0.35)
      .from('header', { autoAlpha: 0, y: -20, duration: 0.9, ease: OUT, clearProps: 'all' }, 0.2);
    gsap.to(hero.state, { cut: hero.rest, duration: 2.2, delay: 0.5, ease: 'power3.inOut', onUpdate: hero.show });
    gsap.from('.hero .compare img', { scale: 1.08, duration: 2.8, ease: 'power3.out' });
  });
  // Interior: the render slides in when the picture is on screen
  room.state.cut = 100; room.show();
  ScrollTrigger.create({ trigger: room.el, start: 'top 55%', once: true, onEnter: () => gsap.to(room.state, { cut: room.rest, duration: 1.8, ease: 'power3.inOut', onUpdate: room.show }) });
  // Looks: from five equal strips to one open strip
  size.fill(1); drawStrips();
  ScrollTrigger.create({ trigger: '.strips', start: 'top 50%', once: true, onEnter: () => open(current) });
  // Background light follows the page: cool, warm, violet
  const mood = (trigger, a, b, d) => ScrollTrigger.create({ trigger, start: 'top 60%', end: 'bottom 60%', onToggle: s => s.isActive && gsap.to('.back', { '--a': a, '--b': b, '--c': d, duration: 1.6, overwrite: 'auto' }) });
  mood('.story', '#1d47c9', '#6a2bd0', '#0e6f8f'); mood('.styles', '#8a4a2a', '#b0622b', '#3a2f8f'); mood('.inside', '#7a4b2c', '#3d3aa8', '#8a5a2b');
  mood('.work', '#17606e', '#2b57c4', '#1f6b4a'); mood('.more', '#2747d6', '#7c2fe0', '#1a3f9c'); mood('.install', '#2456e6', '#8b2fe6', '#1b49c4'); mood('.last', '#1c4f9c', '#1f3f8a', '#12305c');
  gsap.from('.screens img:first-child', { rotationY: 16, y: 90, ease: 'none', scrollTrigger: { trigger: '.screens', start: 'top bottom', end: 'center 55%', scrub: 1 } });
  gsap.from('.screens img:last-child', { rotationY: -16, y: 190, ease: 'none', scrollTrigger: { trigger: '.screens', start: 'top bottom', end: 'center 55%', scrub: 1 } });
  // Quiet arrivals for the real projects only
  for (const q of ['.shots figure']) $$(q).forEach((el, i) => gsap.from(el, { autoAlpha: 0, y: 16, duration: 0.8, ease: OUT, scrollTrigger: { trigger: el, start: 'top 82%', once: true } }));
});

/* ---------- The story: one pinned scene inside the Rhino window ---------- */
mm.add({ ok: '(prefers-reduced-motion: no-preference) and (min-height: 480px)', wide: '(min-width: 901px)' }, ctx => {
  if (!ctx.conditions.ok) return;
  const wide = ctx.conditions.wide;
  root.classList.add('live');
  const items = $$('.story li');
  items.forEach(li => { const p = $('p', li), d = document.createElement('div'); p.replaceWith(d); d.append(p); });
  const stage = $('.story .stage'), frame = $('.frame'), win = $('.window');
  // Camera: show the rectangle (centre x, centre y, width, height) of the 1920 x 1080 window
  const cam = (cx, cy, w, h) => {
    const s = () => Math.min(frame.clientWidth / w, frame.clientHeight / h);
    const hold = (v, view, full) => (full <= view ? (view - full) / 2 : Math.min(0, Math.max(view - full, v)));
    return { scale: s, x: () => hold(frame.clientWidth / 2 - cx * s(), frame.clientWidth, 1920 * s()), y: () => hold(frame.clientHeight / 2 - cy * s(), frame.clientHeight, 1080 * s()) };
  };
  const all = wide ? cam(960, 540, 1920, 1080) : cam(700, 600, 1180, 700);
  const top = wide ? cam(1560, 330, 860, 440) : cam(1665, 330, 476, 420);
  const low = wide ? cam(1665, 860, 700, 430) : cam(1665, 850, 476, 420);
  const chat = wide ? cam(1665, 520, 640, 420) : cam(1665, 520, 476, 480);
  const step = i => items.forEach((li, j) => li.classList.toggle('now', j === i));

  gsap.set('.bar.on, .bubble, .result', { autoAlpha: 0 });
  gsap.set('.hello, .empty', { autoAlpha: 1 });
  gsap.set('.ask', { height: 82 });
  gsap.set('.cursor', { x: 1200, y: 760, scale: 1 });
  gsap.set(win, { transformOrigin: '0 0' });
  const words = SplitText.create('.typed', { type: 'words' });
  gsap.set(words.words, { opacity: 0 });
  const press = at => { tl.to('.cursor', { scale: 0.8, duration: 0.12, yoyo: true, repeat: 1 }, at); };

  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut', duration: 1 },
    scrollTrigger: { trigger: '.story', start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true },
    onUpdate() { const t = this.time(); const at = [0, 1.6, 4.7, 7.6, 11], i = t < 1.6 ? 0 : t < 4.7 ? 1 : t < 7.6 ? 2 : 3; step(i); items[i].style.setProperty('--done', Math.min(1, (t - at[i]) / (at[i + 1] - at[i]))); },
  });
  if (wide) gsap.fromTo(frame, { rotationX: 24, scale: 0.86, y: 90 }, { rotationX: 0, scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: '.story', start: 'top 85%', end: 'top top', scrub: true } });
  tl.to('.glow', { '--halo': '#ffb35c', duration: 1 }, 9)
    .fromTo(win, { ...all }, { ...top, duration: 1.4 }, 1)
    .to('.cursor', { autoAlpha: 1, duration: 0.2 }, 0.9)
    .to('.cursor', { x: 1560, y: 284, duration: 1.4 }, 1);
  press(2.5);
  tl.to(win, { ...all, duration: 0.7 }, 2.75)
    .to('.flash', { opacity: 1, duration: 0.1 }, 3.3).to('.flash', { opacity: 0, duration: 0.5 }, 3.55)
    .to('.ask', { height: 280, duration: 0.5 }, 3.6)
    .to(win, { ...low, duration: 0.8 }, 3.75)
    .to('.thumb', { autoAlpha: 1, duration: 0.3 }, 4)
    .from('.thumb', { scale: 1.5, x: -120, y: -60, duration: 0.6, ease: 'power3.out' }, 3.95)
    // pick a style
    .to(win, { ...top, duration: 0.85 }, 4.9)
    .to('.cursor', { x: 1705, y: 332, duration: 0.85 }, 4.9);
  press(5.75);
  tl.set('.bar.on', { autoAlpha: 1 }, 5.85)
    .to('.empty', { autoAlpha: 0, duration: 0.1 }, 6)
    .to(win, { ...low, duration: 1 }, 6.1)
    .set('.typed', { autoAlpha: 1 }, 6.2)
    .to(words.words, { opacity: 1, duration: 0.05, stagger: 0.028 }, 6.3)
    .to('.send', { autoAlpha: 1, duration: 0.2 }, 7)
    .to('.cursor', { x: 1846, y: 1004, duration: 0.9 }, 6.7);
  press(7.65);
  // the answer
  tl.to('.typed, .thumb, .send, .hello', { autoAlpha: 0, duration: 0.2 }, 7.8)
    .to('.ask', { height: 82, duration: 0.5 }, 7.8).to('.empty', { autoAlpha: 1, duration: 0.2 }, 8.2)
    .to('.cursor', { autoAlpha: 0, duration: 0.2 }, 7.8)
    .to(win, { ...chat, duration: 0.9 }, 7.9)
    .fromTo('.bubble', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 8)
    .to('.wait', { autoAlpha: 1, duration: 0.2 }, 8.4)
    .from('.wait i', { scaleX: 0, transformOrigin: '0 50%', stagger: 0.12, duration: 0.5 }, 8.4)
    .to('.wait', { autoAlpha: 0, duration: 0.2 }, 9.3)
    .to('.result', { autoAlpha: 1, duration: 0.5 }, 9.3);
  // the render leaves the panel and fills the screen
  const from = k => () => {
    const g = $('.glow'), f = { left: g.offsetLeft + frame.offsetLeft, top: g.offsetTop + frame.offsetTop }, z = chat.scale(), r = $('.result');
    const px = 1437 + 20, py = 208 + 168 + r.offsetTop;
    return { left: f.left + chat.x() + px * z, top: f.top + chat.y() + py * z, width: 416 * z, height: 234 * z, borderRadius: 16 * z }[k];
  };
  tl.fromTo('.reveal', { left: from('left'), top: from('top'), width: from('width'), height: from('height'), borderRadius: from('borderRadius') },
      { left: 0, top: 0, width: () => stage.clientWidth, height: () => stage.clientHeight, borderRadius: 0, duration: 1.7, ease: 'power2.inOut', immediateRender: false }, 10.3)
    .set('.reveal', { visibility: 'visible' }, 10.3)
    .fromTo('.reveal', { '--shade': 0 }, { '--shade': 1, duration: 0.5, ease: 'none', immediateRender: false }, 11.6)
    .from('.reveal p', { autoAlpha: 0, y: 16, duration: 0.5, ease: 'power2.out' }, 11.7)
    .to({}, { duration: 0.9 });
  step(0);

  return () => {
    root.classList.remove('live'); words.revert();
    items.forEach(li => { li.classList.remove('now'); const d = $('div', li); d.replaceWith($('p', d)); });
  };
});
addEventListener('load', () => ScrollTrigger.refresh());

/* ---------- Copy the package name ---------- */
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('gemini-studio'); b.textContent = 'Name copied'; }
  catch { getSelection().selectAllChildren($('#pkg')); b.textContent = 'Name selected'; }
  setTimeout(() => { b.textContent = 'Copy the name'; }, 2000);
});
