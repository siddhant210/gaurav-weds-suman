{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, body = document.body;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const store = { get: k => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } };
const q = new URLSearchParams(location.search);

/* ---------- language: English first, ?lang=hi opens in Hindi ---------- */
function setLang(l) {
  root.lang = l;
  document.title = l === 'hi' ? 'गौरव संग सुमन · शुभ विवाह' : 'Gaurav weds Suman';
  $$('.langs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  const share = $('#share');
  if (share) {
    const url = location.origin + location.pathname + (l === 'hi' ? '?lang=hi' : '');
    share.href = 'https://wa.me/?text=' + encodeURIComponent(l === 'hi' ? `🙏 *॥ श्री गणेशाय नमः ॥* 🙏

*गौरव संग सुमन* के शुभ विवाह के मंगल अवसर पर आप सपरिवार सादर आमंत्रित हैं।

📅 शनिवार, 20 फरवरी, 2027

निमंत्रण-पत्र, कार्यक्रम एवं स्थल देखने के लिए लिंक खोलें:
${url}

कृपया पधारकर वर-वधू को अपना शुभाशीर्वाद प्रदान करें।

निवेदक: समस्त गाधा परिवार` : `🙏 *|| Shri Ganeshaya Namah ||* 🙏

With great joy, we invite you and your family to the wedding of *Gaurav & Suman*.

📅 Saturday, 20 February 2027

Open the invitation for the full programme and venue:
${url}

Your presence and blessings will mean a lot to us.

With love,
The Gaadha Family`);
  }
}
$$('.langs button').forEach(b => b.addEventListener('click', () => { setLang(b.dataset.lang); store.set('gs-chosen-lang', b.dataset.lang) }));
setLang((q.get('lang') || store.get('gs-chosen-lang')) === 'hi' ? 'hi' : 'en');

/* ---------- guest name on the envelope: ?to=रमेश जी ---------- */
const to = (q.get('to') || '').trim().slice(0, 60);
if (to) { $('#guest b').textContent = to; $('#guest').hidden = false; }

/* ---------- hero arch ---------- */
const hero = $('#hero'), arch = $('#arch'), hang = $('.hang');
function drawArch() {
  const W = hero.clientWidth, H = hero.clientHeight, small = W < 760, m = Math.max(small ? 14 : 34, (W - 1080) / 2), cx = W / 2;
  const { svg, pts, f, at } = cuspedArch({ W, H, m, small, top: small ? 70 : 92 });
  arch.setAttribute('viewBox', `0 0 ${W} ${H}`); arch.innerHTML = svg;
  hero.style.setProperty('--at', f(at) + 'px');
  // garlands hang from the cusps
  const s = small ? 17 : 30, art = 'assets/art/', it = [];
  const put = (p, img, w, dl) => it.push(`<img src="${art}${img}.svg" alt="" style="left:${f(p[0] - w / 2)}px;top:${f(p[1] - 4)}px;width:${w}px;animation-delay:-${dl}s">`);
  [['strand-a', 0], ['strand-b', 1], ['strand-c', 2]].forEach(([k, i]) => { const p = pts[i], o = i ? 0 : s * .8; put([p[0] + o, p[1]], k, s, i * 1.3); put([2 * cx - p[0] - o, p[1]], k, s, i * 1.7 + .6) });
  if (W > 1240) [-1, 1].forEach(k => put([cx + k * (cx - m * .48), 60], 'lamp', 92, k + 2));
  hang.innerHTML = it.join('');
}
drawArch();
let rw = 0; new ResizeObserver(() => { const k = hero.clientWidth * 1e4 + hero.clientHeight; if (k !== rw) { rw = k; drawArch() } }).observe(hero);

/* ---------- petals ---------- */
const cv = $('#petals'), cx2 = cv.getContext('2d'); let P = [], sprites = [], W = 0, H = 0, D = 1, raf = 0;
function sprite(c1, c2, round) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.translate(32, 32);
  const gr = g.createLinearGradient(0, -28, 0, 28); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.beginPath();
  if (round) { g.moveTo(0, 26); g.bezierCurveTo(-30, 8, -26, -28, -5, -25); g.quadraticCurveTo(0, -18, 5, -25); g.bezierCurveTo(26, -28, 30, 8, 0, 26) }
  else { g.moveTo(0, 27); g.bezierCurveTo(-15, 10, -15, -20, 0, -27); g.bezierCurveTo(15, -20, 15, 10, 0, 27) }
  g.fill(); return c;
}
const size = () => { D = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D };
const petal = (o = {}) => ({ x: Math.random() * W, y: -30 - Math.random() * H, vx: 0, vy: .5 + Math.random() * .8, s: 9 + Math.random() * 12, r: Math.random() * 7, vr: (Math.random() - .5) * .04, f: Math.random() * 7, vf: .02 + Math.random() * .04, w: Math.random() * 7, k: Math.floor(Math.random() * sprites.length), ...o });
function burst(x, y, n) {
  if (still) return;
  for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 11; P.push(petal({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, b: 1, s: 10 + Math.random() * 15 })) }
}
function fall() {
  cx2.setTransform(D, 0, 0, D, 0, 0); cx2.clearRect(0, 0, W, H);
  P = P.filter(p => {
    p.w += .015; p.r += p.vr; p.f += p.vf;
    if (p.b) { p.vx *= .965; p.vy = p.vy * .965 + .07 }
    p.x += p.vx + Math.sin(p.w) * .6; p.y += p.vy;
    if (p.y > H + 30) { if (p.b) return false; Object.assign(p, petal(), { y: -30 }) }
    cx2.setTransform(D * Math.cos(p.r), D * Math.sin(p.r), -D * Math.sin(p.r), D * Math.cos(p.r), D * p.x, D * p.y);
    cx2.scale(1, .35 + .65 * Math.abs(Math.cos(p.f))); cx2.globalAlpha = .9; cx2.drawImage(sprites[p.k], -p.s / 2, -p.s / 2, p.s, p.s); return true;
  });
  raf = requestAnimationFrame(fall);
}
if (!still) {
  size(); sprites = [sprite('#c93a52', '#7f1429', 1), sprite('#e08a94', '#b23049', 1), sprite('#f6c04a', '#dd7f1c', 0)];
  P = Array.from({ length: innerWidth < 760 ? 13 : 26 }, () => petal());
  addEventListener('resize', size); fall();
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden) fall() });
}

/* ---------- doors ---------- */
const cover = $('#cover'), rest = [$('#bar'), $('main'), $('footer')];
function lift(now) {
  body.classList.remove('locked'); rest.forEach(e => e.inert = false);
  if (now) cover.classList.add('gone'); else setTimeout(() => { cover.classList.add('gone') }, still ? 0 : 2100);
}
if (location.hash.length > 1 && $(location.hash.replace(/[^#\w-]/g, ''))) lift(true);
else {
  body.classList.add('locked'); rest.forEach(e => e.inert = true); scrollTo(0, 0);
  $('#open').addEventListener('click', e => {
    if (cover.classList.contains('opening')) return;
    cover.classList.add('opening'); const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + 60, innerWidth < 760 ? 70 : 130);
    setTimeout(lift, still ? 0 : 750);
  });
}

/* ---------- reveals ---------- */
if ('IntersectionObserver' in window && !still) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  $$('.rv').forEach(e => io.observe(e));
} else $$('.rv').forEach(e => e.classList.add('in'));

/* ---------- scroll: parallax, the meeting, the thread, the bus ---------- */
const par = $$('[data-p]'), stage = $('.stage'), horse = $('.horse'), doli = $('.doli'), knot = $('.knot'), days = $('.days'), thread = $('.thread i'), road = $('.road'), bus = $('.bus'), bar = $('#bar');
let met = false, busy = false;
const clamp = v => Math.max(0, Math.min(1, v)), ease = t => 1 - (1 - t) ** 3;
function onScroll() {
  busy = false; const y = scrollY, vh = innerHeight; bar.classList.toggle('on', y > 40); if (still) return;
  if (y < vh * 1.2) par.forEach(e => e.style.transform = `translateY(${y * e.dataset.p * 2.4}px)`);
  const s = stage.getBoundingClientRect();
  if (s.top < vh * 1.3 && s.bottom > -200) {
    const t = clamp((vh - s.top) / (vh * .42 + s.height * .5)), k = 1 - t, st = Math.sin(t * Math.PI * 9), hop = Math.min(1, k * 6);
    horse.style.transform = `translate(${-k * 78}vw,${-Math.abs(st) * 9 * hop}px) rotate(${st * 1.6 * hop}deg)`;
    doli.style.transform = `translate(${k * 78}vw,${-Math.abs(Math.cos(t * Math.PI * 9)) * 6 * hop}px)`;
    const kn = ease(clamp((t - .82) / .18)); knot.style.transform = `scale(${kn}) rotate(${(1 - kn) * -14}deg)`; knot.style.opacity = kn;
    if (t > .97 && !met) { met = true; burst(innerWidth / 2, s.top + s.height * .2, innerWidth < 760 ? 40 : 80) }
    if (t < .5) met = false;
  }
  const d = days.getBoundingClientRect(); thread.style.transform = `scaleY(${clamp((vh * .66 - d.top) / d.height)})`;
  const r = road.getBoundingClientRect(), bt = clamp((vh - r.top) / (vh + r.height));
  bus.style.transform = `translate(${bt * (innerWidth + bus.offsetWidth) - bus.offsetWidth}px,${Math.sin(bt * 90) * 1.5}px)`;
}
addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(onScroll) } }, { passive: true });
addEventListener('resize', onScroll); onScroll();

/* ---------- countdown to the Nikasi, 10:15 IST on 20 February 2027 ---------- */
const DAY = Date.parse('2027-02-20T00:00:00+05:30'), T = Date.parse('2027-02-20T10:15:00+05:30'), cells = Object.fromEntries($$('#count b').map(b => [b.dataset.u, b]));
function count() {
  const now = Date.now(), left = Math.max(0, T - now), s = Math.floor(left / 1000);
  const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
  for (const k in v) { const x = k === 'd' ? String(v[k]) : String(v[k]).padStart(2, '0'), c = cells[k]; if (c.textContent !== x) { c.textContent = x; c.classList.remove('tick'); void c.offsetWidth; c.classList.add('tick') } }
  $('#today').hidden = !(now >= DAY && now < DAY + 864e5);
  if (!left) { $('#count').hidden = true; $('#count').style.display = 'none' }
}
count(); setInterval(count, 1000);
}
