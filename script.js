/* ============================================================
   Rafi Ullah — portfolio v4
   1. Projects  2. Smooth scroll  3. Work tunnel  4. Stories  5. Misc
   ============================================================ */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
const phones = imgs => `<div class="phones">${imgs.map(s => `<img src="${s}" alt="" loading="lazy">`).join('')}</div>`;

/* ---------- 1. PROJECTS (copy from the original site) ---------- */
const PROJECTS = [
  { id: 'selftext', name: 'SelfText', full: 'SelfText — Chat to tasks', kind: 'Mobile · Flutter + FastAPI', year: '2026 · Android app', c: '#7fd1ff',
    desc: 'A personal productivity app where you message yourself, turn thoughts into notes, tasks and reminders, and review AI-generated plans before saving them. Chats, task lists and a calendar keep everything connected.',
    features: ['Chat-based capture', 'Review before saving', 'Tasks & calendar'],
    stack: ['Flutter', 'FastAPI', 'Firebase', 'Android', 'Python', 'PostgreSQL'],
    phones: ['assets/selftext/tasks.png', 'assets/selftext/dashboard.png', 'assets/selftext/calendar.png'],
    links: [['https://github.com/rafiullah39/SelfTextApp', 'Source repo']], note: 'Actual app UI · demonstration records' },
  { id: 'naya', name: 'Naya Purana', full: 'Naya Purana Store', kind: 'Web · Next.js + PostgreSQL', year: '2026 · Public sample', c: '#ff8a3d',
    desc: 'A thrift storefront for shoes and jackets, built around bold visuals and practical shopping flows. Search and filter the collection, explore condition and size details, and follow a cart-to-order workflow backed by inventory and order management.',
    features: ['Search & filters', 'Condition & size details', 'Cart-to-order with inventory'],
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Auth.js'],
    shots: ['assets/naya-purana/home.jpg', 'assets/naya-purana/catalog.jpg', 'assets/naya-purana/product.jpg'],
    links: [['https://naya-purana.netlify.app/', 'Open website']], note: 'Live sample storefront · real ordering remains closed. Source remains private.' },
  { id: 'airnexus', name: 'Air Nexus', full: 'Air Nexus — Ideas in orbit', kind: 'Web · React + Vite', year: '2026 · Event platform', c: '#e8c46a',
    desc: 'A polished olympiad and innovation portal for Air University: discover events, follow the programme, and move from the first visual impression into the details that make an event feel real.',
    features: ['Event discovery', 'Programme & details', 'Responsive mobile layout'],
    stack: ['React', 'TypeScript', 'Vite', 'Motion'],
    shots: ['assets/airnaxis/home-current.png', 'assets/airnaxis/events-current.png', 'assets/airnaxis/mobile.png'],
    links: [['https://airnexus.pk/', 'Open website']] },
  { id: 'watch', name: 'RK Horology', full: 'RK Horology — Meridian', kind: 'Web · Editorial commerce', year: '2026 · Meridian collection', c: '#9fb4c8',
    desc: 'A restrained watch storefront that lets the campaign lead: scroll-linked storytelling, product quick views, a persistent local bag, and an honest checkout review that keeps the experience clear.',
    features: ['Scroll-linked storytelling', 'Product quick views', 'Persistent local bag'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Local cart', 'PKR pricing'],
    shots: ['assets/watch/meridian-slate.jpg', 'assets/watch/meridian-rose.jpg', 'assets/watch/meridian-cobalt.jpg'],
    links: [['https://rafiullah39.github.io/rk-horology-meridian-store/', 'Open website'], ['https://github.com/rafiullah39/rk-horology-meridian-store', 'Source repo']] },
  { id: 'daira', name: 'DAIRA', full: 'DAIRA — Smart Productivity', kind: 'Mobile · Flutter + AI', year: '2024 — Active', c: '#5b8cff',
    desc: 'A Flutter app that turns habits and daily tasks into quests. Firebase keeps progress in sync, while Gemini offers help along the way—even when a connection isn’t always available.',
    features: ['Offline-first cache', 'Gemini prompt co-pilot', 'Cross-platform iOS / Android'],
    stack: ['Flutter', 'Firebase', 'Gemini'],
    phones: ['assets/daira/1.jpg', 'assets/daira/3.jpg', 'assets/daira/2.jpg'],
    links: [['https://github.com/rafiullah39/DAIRA', 'View source']] },
  { id: 'educonnect', name: 'EduConnect', full: 'EduConnect', kind: 'Web · Blazor Server', year: '2024', c: '#f5a524',
    desc: 'An education portal that gives students, faculty, and administrators their own workspace for courses, enrollment, grades, and notifications.',
    features: ['SOLID architecture', 'RBAC permissions', '.NET 9 · interface-based services'],
    stack: ['Blazor', 'C#', '.NET 9', 'SQL Server'],
    shots: ['assets/educonnect/dashboard.png', 'assets/educonnect/courses.png', 'assets/educonnect/1.jpg'],
    links: [['https://github.com/rafiullah39/Edu-Portal', 'Case code']] },
  { id: 'digits', name: 'Digit Recognition', full: 'Handwritten Digit Recognition', kind: 'AI · Python + PyTorch', year: '2026 · AI Lab, Group 07', c: '#c3f07a',
    desc: 'Recognises a handwritten digit drawn on a canvas or uploaded as an image. Three models trained on MNIST — including a neural network written from scratch in NumPy — compared side by side in a Streamlit demo.',
    features: ['NumPy MLP from scratch — 97.11%', 'PyTorch CNN — 98.37% test accuracy', 'Draw-a-digit Streamlit demo'],
    stack: ['Python', 'NumPy', 'PyTorch', 'Streamlit', 'MNIST'],
    shots: ['assets/digits/digit-demo-result.png', 'assets/digits/comparison.png', 'assets/digits/confusion.png', 'assets/digits/error_examples.png'],
    note: 'Group project · backpropagation checked with a numerical-gradient test.' },
  { id: 'clientflow', name: 'ClientFlow CRM', full: 'ClientFlow CRM', kind: 'Web · CRM app', year: '2024', c: '#3ddc84',
    desc: 'Clean client lifecycle and relationship management platform with dynamic reporting dashboards and SQL Server persistence.',
    features: ['Client lifecycle', 'Reporting dashboards', 'SQL Server persistence'],
    stack: ['Blazor', 'SQL Server'], shots: ['assets/clientflow/home.png'],
    links: [['https://github.com/rafiullah39/-full-stack-journey', 'Repo']] },
  { id: 'bloodbank', name: 'Blood Bank MS', full: 'Blood Bank MS', kind: 'Desktop', year: '2023', c: '#ff4d5e',
    desc: 'Desktop management suite for hospital blood bank inventory, donor tracking, and emergency blood matching workflows.',
    features: ['Inventory', 'Donor tracking', 'Emergency matching'],
    stack: ['Java', 'SQL Server'], shots: ['assets/blood-bank/main.jpg'],
    links: [['https://github.com/rafiullah39/BLOOD-BANK-MANAGEMENT-SYSTEM-', 'Repo']] },
  { id: 'evm', name: 'EVM in 8086', full: 'EVM in 8086 ASM', kind: 'Hardware / ASM', year: '2023', c: '#e8e24f',
    desc: 'Electronic Voting Machine written right in x86 microprocessor assembly — engineered core candidate voting routines and memory buffers.',
    features: ['Candidate voting routines', 'Memory buffers', 'Runs in EMU8086'],
    stack: ['x86 ASM', 'EMU8086'],
    art: `<div class="code-art"><i>; cast a vote</i>
<b>VOTE</b>:  mov  ah, 01h
       int  21h
       sub  al, '0'
       cmp  al, CANDIDATES
       ja   <b>INVALID</b>
       mov  bl, al
       inc  word ptr [tally+bx*2]
       jmp  <b>CONFIRM</b></div>` },
  { id: 'films', name: 'AI Films', full: 'AI Video & Promo Playground', kind: 'Film · Higgsfield AI', year: '2025', c: '#2ee6d6',
    desc: 'Director meets developer: cinematic ad concepts, fashion reels and brand films made with Higgsfield AI — generative motion, audio and cuts.',
    features: ['Cinematic Ad Concept', 'Fashion Reel Production', 'AI Promo Campaign', 'Brand Film Concept'],
    stack: ['Higgsfield AI', 'Generative audio', 'Editing'],
    shots: ['assets/videos/poster1.jpg', 'assets/videos/poster2.jpg', 'assets/videos/poster3.jpg', 'assets/videos/poster4.jpg'],
    videos: ['assets/videos/clip1.mp4', 'assets/videos/clip2.mp4', 'assets/videos/clip3.mp4', 'assets/videos/clip4.mp4'] },
];
const cover = p => p.phones ? phones(p.phones) : p.art ? p.art : `<img src="${p.shots[0]}" alt="" loading="lazy">`;

/* ---------- 2. SMOOTH SCROLL ---------- */
let lenis = null, snapT = 0;
// settle on the nearest project once scrolling stops inside the tunnel
function snap() {
  const p = tunnelProgress();
  if (p <= 0 || p >= 1 || !story.hidden) return;
  const cam = p * (N - 1), i = Math.round(cam);
  if (Math.abs(cam - i) > .03) goTo(i, .7);
}
function startLenis() {
  if (reduced || !window.Lenis) return;
  lenis = new Lenis({ lerp: .1, wheelMultiplier: 1, smoothWheel: true });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  lenis.on('scroll', () => { onScroll(); clearTimeout(snapT); snapT = setTimeout(snap, 160); });
}
const scrollToY = y => lenis ? lenis.scrollTo(y, { duration: 1.2 }) : scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = a.hash.length > 1 && document.querySelector(a.hash);
  if (!t) return;
  e.preventDefault();
  scrollToY(t.getBoundingClientRect().top + scrollY - (a.hash === '#work' ? 0 : 70));
}));

/* ---------- 3. WORK TUNNEL ---------- */
const tunnel = $('tunnel'), planesEl = $('planes'), rail = $('rail');
const N = PROJECTS.length, GAP = 1500;
tunnel.style.setProperty('--n', N);
const planes = PROJECTS.map((p, i) => {
  const b = document.createElement('button');
  b.className = 'plane'; b.style.setProperty('--c', p.c);
  b.setAttribute('aria-label', `Open ${p.full}`);
  b.innerHTML = `<div class="plane-media">${cover(p)}<span class="plane-tag">${p.kind}</span></div>`;
  b.addEventListener('click', () => i === active ? openStory(i, b) : goTo(i));
  planesEl.appendChild(b);
  const li = document.createElement('li');
  li.innerHTML = `<button><span>${p.name}</span></button>`;
  li.firstChild.addEventListener('click', () => goTo(i));
  rail.appendChild(li);
  return b;
});
const railBtns = [...rail.querySelectorAll('button')];
let active = -1;
const mobile = () => innerWidth <= 900;

function tunnelProgress() {
  const r = tunnel.getBoundingClientRect();
  return Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
}
function goTo(i, dur = 1.2) {
  const top = tunnel.getBoundingClientRect().top + scrollY;
  const y = top + (i / (N - 1)) * (tunnel.offsetHeight - innerHeight) + 1;
  lenis ? lenis.scrollTo(y, { duration: dur }) : scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
}
function setActive(i) {
  if (i === active) return;
  active = i;
  const p = PROJECTS[i];
  $('hudIndex').textContent = `${pad(i + 1)} / ${pad(N)}`;
  $('hudKind').textContent = p.year;
  $('hudTitle').textContent = p.name;
  $('hudDesc').textContent = p.desc;
  $('stageNum').textContent = pad(i + 1);
  const hud = document.querySelector('.hud');
  hud.classList.remove('swap'); void hud.offsetWidth; hud.classList.add('swap');
  railBtns.forEach((b, k) => b.classList.toggle('on', k === i));
  planes.forEach((b, k) => { b.classList.toggle('is-active', k === i); b.tabIndex = k === i ? 0 : -1; });
}
function renderTunnel() {
  const cam = tunnelProgress() * (N - 1);
  const m = mobile();
  planes.forEach((el, i) => {
    const d = i - cam;                                  // distance in "slides" (negative = passed)
    const side = i % 2 ? 1 : -1;
    const x = m ? side * d * 18 : side * d * 16 + (d > 0 ? d * 4 : 0);   // vw
    const y = m ? -d * 4 : (i % 3 - 1) * d * 7;                           // vh
    const z = -d * GAP;
    const rot = side * d * -6;
    let o = d < 0 ? 1 + d * 4 : 1 - Math.max(0, d - 2.2) / 1.2;
    o = Math.max(0, Math.min(1, o));
    el.style.opacity = o;
    el.style.visibility = o < .01 ? 'hidden' : 'visible';
    el.style.pointerEvents = o > .5 ? 'auto' : 'none';
    el.style.zIndex = 100 - Math.round(Math.abs(d) * 10);
    el.style.transform = `translate(-50%,-50%) translate3d(${x}vw,${y}vh,${z}px) rotateY(${rot}deg)`;
  });
  setActive(Math.max(0, Math.min(N - 1, Math.round(cam))));
}
$('hudOpen').addEventListener('click', () => openStory(active, planes[active]));

/* ---------- 4. STORIES ---------- */
const story = $('story'), scroller = $('storyScroll');
let opener = null;
function storyHTML(i) {
  const p = PROJECTS[i], next = PROJECTS[(i + 1) % N];
  const gal = p.phones || (p.videos ? p.shots : (p.shots || []).slice(1));
  const galCls = p.phones ? 'is-phones' : '';
  const links = (p.links || []).map(([u, t], k) => `<a class="btn ${k ? 'btn--line' : 'btn--ink'}" href="${u}" target="_blank" rel="noopener">${t} <span aria-hidden="true">↗</span></a>`).join('');
  const coverHTML = p.videos ? `<video src="${p.videos[0]}" poster="${p.shots[0]}" autoplay muted loop playsinline></video>` : cover(p);
  return `
  <div class="wrap">
    <header class="s-head">
      <div class="s-anim"><p class="s-kicker">${pad(i + 1)} / ${pad(N)} · ${p.kind}</p><h2 id="storyTitle">${p.full}</h2></div>
      <p class="lede s-anim">${p.desc}</p>
    </header>
    <div class="s-cover s-anim" style="--c:${p.c}">${coverHTML}</div>
    <div class="s-info">
      <div><h3>Year</h3><p>${p.year}</p></div>
      <div><h3>What it does</h3><ul>${p.features.map(f => `<li>${f}</li>`).join('')}</ul></div>
      <div><h3>Built with</h3><div class="s-tags">${p.stack.map(s => `<span>${s}</span>`).join('')}</div></div>
    </div>
    ${gal.length ? `<div class="s-gallery ${galCls}" style="--cols:${gal.length}">${gal.map((s, k) => `<button data-zoom="${p.videos ? p.videos[k] : s}" aria-label="Enlarge ${p.name} ${p.videos ? 'video' : 'screen'} ${k + 1}"><img src="${s}" alt="${p.name} screen ${k + 1}" loading="lazy"></button>`).join('')}</div>` : ''}
    <div class="s-links">${links}${p.note ? `<span class="muted">${p.note}</span>` : ''}</div>
  </div>
  <button class="s-next" data-next="${(i + 1) % N}">
    <span><small>Keep exploring — next project</small><strong>${next.name} →</strong></span>
    <span class="s-next-img" style="--c:${next.c}">${cover(next)}</span>
  </button>`;
}
function openStory(i, from) {
  opener = from || opener;
  const r = (from || planes[i]).getBoundingClientRect();
  story.style.setProperty('--t', `${Math.max(0, r.top)}px`);
  story.style.setProperty('--l', `${Math.max(0, r.left)}px`);
  story.style.setProperty('--r', `${Math.max(0, innerWidth - r.right)}px`);
  story.style.setProperty('--b', `${Math.max(0, innerHeight - r.bottom)}px`);
  scroller.innerHTML = storyHTML(i);
  scroller.scrollTop = 0;
  $('storyCount').textContent = `${pad(i + 1)} / ${pad(N)}`;
  story.hidden = false;
  lenis?.stop();
  document.documentElement.style.overflow = 'hidden';
  requestAnimationFrame(() => requestAnimationFrame(() => story.classList.add('open')));
  history.replaceState(null, '', `#work/${PROJECTS[i].id}`);
  setTimeout(() => $('storyClose').focus({ preventScroll: true }), 350);
}
function closeStory() {
  if (story.hidden) return;
  story.classList.remove('open');
  setTimeout(() => {
    story.hidden = true;
    document.documentElement.style.overflow = '';
    lenis?.start();
    opener?.focus({ preventScroll: true });
  }, reduced ? 0 : 750);
  history.replaceState(null, '', '#work');
}
scroller.addEventListener('scroll', () => {
  const max = scroller.scrollHeight - scroller.clientHeight;
  $('storyProgress').style.width = `${max > 0 ? scroller.scrollTop / max * 100 : 0}%`;
}, { passive: true });
scroller.addEventListener('click', e => {
  const nx = e.target.closest('[data-next]');
  if (nx) {
    const i = +nx.dataset.next;
    scroller.style.opacity = 0;
    setTimeout(() => { scroller.innerHTML = storyHTML(i); scroller.scrollTop = 0; scroller.style.opacity = 1; $('storyCount').textContent = `${pad(i + 1)} / ${pad(N)}`; opener = planes[i]; history.replaceState(null, '', `#work/${PROJECTS[i].id}`); goToInstant(i); }, 250);
  }
  const z = e.target.closest('[data-zoom]');
  if (z) openLightbox(z.dataset.zoom);
});
scroller.style.transition = 'opacity .25s';
function goToInstant(i) {
  const top = tunnel.getBoundingClientRect().top + scrollY;
  const y = top + (i / (N - 1)) * (tunnel.offsetHeight - innerHeight) + 1;
  lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y);
}
$('storyClose').addEventListener('click', closeStory);

/* ---------- 5. NAV, LIGHTBOX, FORM ---------- */
const nav = $('nav'), navLinks = [...document.querySelectorAll('.nav-links a')];
const darkZones = [document.querySelector('.work'), $('playground')];
function onScroll() {
  renderTunnel();
  nav.classList.toggle('scrolled', scrollY > 30);
  nav.classList.toggle('dark', darkZones.some(z => { const r = z.getBoundingClientRect(); return r.top < 40 && r.bottom > 40; }));
  let cur = '';
  ['work', 'person', 'playground'].forEach(id => { if ($(id).getBoundingClientRect().top < 120) cur = id; });
  navLinks.forEach(a => a.classList.toggle('active', a.hash === `#${cur}`));
}
addEventListener('scroll', () => { if (!lenis) onScroll(); }, { passive: true });
addEventListener('resize', renderTunnel);

const lb = $('lightbox'), lbBody = $('lightboxBody');
function openLightbox(src) {
  lbBody.innerHTML = /\.mp4$/.test(src) ? `<video src="${src}" controls autoplay playsinline></video>` : `<img src="${src}" alt="">`;
  lb.hidden = false; lenis?.stop();
}
function closeLightbox() { lbBody.innerHTML = ''; lb.hidden = true; if (story.hidden) lenis?.start(); }
$('lightboxClose').addEventListener('click', closeLightbox);
lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!lb.hidden) closeLightbox(); else closeStory(); }
  if (story.hidden && active >= 0 && tunnelProgress() > 0 && tunnelProgress() < 1) {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(Math.min(N - 1, active + 1)); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(Math.max(0, active - 1)); }
  }
});

// playground: reels preview on hover, full video on click
document.querySelectorAll('.reel').forEach(r => {
  const v = r.querySelector('video');
  r.addEventListener('mouseenter', () => { v.preload = 'auto'; v.play().catch(() => {}); });
  r.addEventListener('mouseleave', () => v.pause());
  r.addEventListener('click', () => { v.pause(); openLightbox(r.dataset.video); });
});

$('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  location.href = `mailto:rafiullahh2005@gmail.com?subject=${encodeURIComponent('Project brief from ' + f.get('name'))}&body=${encodeURIComponent(`${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`)}`;
});

addEventListener('DOMContentLoaded', () => {
  startLenis();
  onScroll();
  const deep = location.hash.match(/^#work\/(\w+)/);
  const di = deep ? PROJECTS.findIndex(p => p.id === deep[1]) : -1;
  if (di >= 0) { goToInstant(di); setTimeout(() => openStory(di, planes[di]), 300); }
});
