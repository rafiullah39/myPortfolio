/* ============================================================
   Rafi Ullah — portfolio v3
   1. Project data   2. The work map   3. Project stories
   4. Nav, contact form, video lightbox
   ============================================================ */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. PROJECT DATA ---------- */
const GH = 'https://github.com/rafiullah39';
const PROJECTS = [
  {
    id: 'daira', name: 'DAIRA', sub: 'Habit quests with an AI co-pilot', kind: 'Mobile · Flutter', year: '2024 — now',
    c: '#5b8cff', x: 1200, y: 1000, w: 560, ar: '16/10', link: ['https://github.com/rafiullah39/DAIRA', 'See the code on GitHub'],
    media: `<div class="phones"><img src="assets/daira/1.jpg" alt=""><img src="assets/daira/3.jpg" alt=""><img src="assets/daira/2.jpg" alt=""></div>`,
    tagline: 'A productivity app that turns habits into quests, with Google Gemini nudging you at the right moment, online or off.',
    role: 'Solo — design, Flutter, Firebase', stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Gemini API', 'Offline cache'],
    problem: 'Most habit apps lose people in week one. They are either a rigid checklist or a cute toy.',
    build: ['Quests, not checkboxes', 'Every habit is a quest with a streak and a reward loop. Gemini reads your recent progress and writes one short, specific nudge instead of a generic reminder. An offline-first cache means a bad signal never breaks a streak.'],
    shots: { type: 'phones-row', imgs: ['assets/daira/1.jpg', 'assets/daira/3.jpg', 'assets/daira/2.jpg'] },
    outcomes: [['Android + iOS', 'One Flutter codebase'], ['Real-time sync', 'Firestore across devices'], ['Live analytics', 'Weekly streak dashboard']],
  },
  {
    id: 'educonnect', name: 'EduConnect', sub: 'University portal on Blazor Server', kind: 'Web · Blazor', year: '2024',
    c: '#f5a524', x: 2080, y: 1020, w: 620, ar: '16/10', link: ['https://github.com/rafiullah39/Edu-Portal', 'See the code on GitHub'],
    media: `<img src="assets/educonnect/2.jpg" alt="">`,
    tagline: 'One portal for courses, enrolment and the dean’s overview, built on SOLID architecture with role-based access.',
    role: 'Architecture, backend, UI', stack: ['Blazor Server', 'C#', '.NET', 'Entity Framework', 'SQL Server', 'RBAC'],
    problem: 'University admin lived in three legacy tools, and nobody agreed on who was allowed to do what.',
    build: ['One portal, clear roles', 'I split the system into services that each do one job, put role-based permissions in front of every page, and migrated the whole thing to a current .NET version without losing the old data.'],
    shots: { type: 'web-stack', imgs: ['assets/educonnect/1.jpg', 'assets/educonnect/2.jpg', 'assets/educonnect/3.jpg'] },
    outcomes: [['3 roles', 'Student, teacher, dean'], ['Full .NET migration', 'Old data kept intact'], ['SOLID services', 'Each piece swappable']],
  },
  {
    id: 'evm', name: 'EVM in 8086', sub: 'A voting machine in raw assembly', kind: 'Low level · ASM', year: '2023',
    c: '#e8e24f', x: 2160, y: 240, w: 460, ar: '4/3',
    media: `<div class="code-art"><i>; cast a vote</i>
<b>VOTE</b>:  mov  ah, 01h
       int  21h
       sub  al, '0'
       cmp  al, CANDIDATES
       ja   <b>INVALID</b>
       xor  bh, bh
       mov  bl, al
       inc  word ptr [tally+bx*2]
       jmp  <b>CONFIRM</b></div>`,
    tagline: 'An electronic voting machine written in x86 assembly, running in EMU8086. No libraries, just registers and memory.',
    role: 'Course project', stack: ['x86 Assembly', 'EMU8086', 'DOS interrupts'],
    problem: 'Counting votes is easy in Python. I wanted to know what it costs when every byte is yours to manage.',
    build: ['Registers, buffers, interrupts', 'Candidate tallies live in a fixed memory buffer. Input comes through DOS interrupts, every key is validated before it touches the tally, and results print straight from memory.'],
    art: 'code',
    outcomes: [['0 libraries', 'Hand-written routines'], ['Input validated', 'No invalid vote counted'], ['Byte-level tally', 'Fixed memory buffer']],
  },
  {
    id: 'clientflow', name: 'ClientFlow', sub: 'CRM with live reporting', kind: 'Web · Blazor', year: '2024',
    c: '#3ddc84', x: 300, y: 1120, w: 480, ar: '4/3', link: ['https://github.com/rafiullah39/-full-stack-journey', 'See the code on GitHub'],
    media: `<div class="pipeline"><div>Lead<span></span><span></span><span></span></div><div>Contacted<span></span><span></span></div><div>Proposal<span></span><span></span></div><div>Won<span></span></div></div>`,
    tagline: 'A clean client-lifecycle tool: track every lead from first call to signed deal, with reports that update as you work.',
    role: 'Full stack', stack: ['Blazor', 'C#', 'SQL Server', 'Dashboards'],
    problem: 'Small teams run their clients from spreadsheets, and the spreadsheet never says who to call next.',
    build: ['A pipeline you can read at a glance', 'Every client moves through four stages. Reports are SQL views that refresh with each change, so the dashboard is never a day behind.'],
    art: 'pipeline', photo: 'assets/clientflow/home.png',
    outcomes: [['4-stage pipeline', 'Lead to won'], ['Live reports', 'SQL Server views'], ['One screen', 'Who to call next']],
  },
  {
    id: 'bloodbank', name: 'Blood Bank MS', sub: 'Donor matching for hospitals', kind: 'Desktop · Java', year: '2023',
    c: '#ff4d5e', x: 1060, y: 1820, w: 460, ar: '4/3', link: ['https://github.com/rafiullah39/BLOOD-BANK-MANAGEMENT-SYSTEM-', 'See the code on GitHub'],
    media: `<div class="blood"><div>A+</div><div class="hit">O−</div><div>B+</div><div>AB+</div><div>A−</div><div>O+</div><div class="hit">B−</div><div>AB−</div></div>`,
    tagline: 'A desktop suite for hospital blood banks: inventory, donor records, and fast compatible-type matching in an emergency.',
    role: 'Team project — matching logic & database', stack: ['Java', 'Swing', 'SQL Server'],
    problem: 'In an emergency, staff were searching paper registers for a compatible donor.',
    build: ['Match first, search second', 'Enter the patient’s blood type and the app lists every compatible unit in stock and every eligible donor, sorted by how recently they gave.'],
    art: 'blood', photo: 'assets/blood-bank/main.jpg',
    outcomes: [['8 blood types', 'Full compatibility table'], ['Donor history', 'Eligibility by date'], ['Stock alerts', 'Low-unit warnings']],
  },
  {
    id: 'films', name: 'AI Films', sub: 'Promo reels directed with AI', kind: 'Film · Higgsfield', year: '2025',
    c: '#2ee6d6', x: 300, y: 260, w: 560, ar: '16/10',
    media: `<div class="reel"><img src="assets/videos/poster1.jpg" alt=""><img src="assets/videos/poster2.jpg" alt=""><img src="assets/videos/poster3.jpg" alt=""><img src="assets/videos/poster4.jpg" alt=""></div>`,
    tagline: 'Short ads and fashion reels directed with generative video tools. Same habit as code: plan the shot, cut what doesn’t serve it.',
    role: 'Director & editor', stack: ['Higgsfield AI', 'Prompt direction', 'Editing', 'Sound'],
    problem: 'Generative video looks impressive for three seconds and then falls apart. The work is in the direction.',
    build: ['Storyboard first, generate second', 'Every clip starts as a shot list. I generate each shot separately, keep only the takes that hold together, then cut to the music.'],
    videos: [['assets/videos/clip1.mp4', 'assets/videos/poster1.jpg', 'Cinematic ad'], ['assets/videos/clip2.mp4', 'assets/videos/poster2.jpg', 'Fashion reel'], ['assets/videos/clip3.mp4', 'assets/videos/poster3.jpg', 'AI promo'], ['assets/videos/clip4.mp4', 'assets/videos/poster4.jpg', 'Brand film']],
    outcomes: [['4 films', 'Ads, fashion, brand'], ['Shot lists', 'Before any prompt'], ['Cut to music', 'Edited by hand']],
  },
  {
    id: 'selftext', name: 'SelfText', sub: 'Message yourself, get a plan', kind: 'Mobile · Flutter + AI', year: '2026',
    c: '#7fd1ff', x: 1180, y: 160, w: 520, ar: '16/10', link: ['https://github.com/rafiullah39/SelfTextApp', 'See the code on GitHub'],
    media: `<div class="phones"><img src="assets/selftext/tasks.png" alt=""><img src="assets/selftext/dashboard.png" alt=""><img src="assets/selftext/calendar.png" alt=""></div>`,
    tagline: 'A personal productivity app where you text yourself, and your thoughts turn into notes, tasks and reminders. AI drafts a plan; you review it before anything is saved.',
    role: 'Solo — Flutter app and Python backend', stack: ['Flutter', 'FastAPI', 'Python', 'PostgreSQL', 'Firebase', 'Android'],
    problem: 'Ideas arrive in a chat-shaped rush. Task apps want forms, fields and due dates before you’ve finished thinking.',
    build: ['Chat first, structure second', 'You write the way you text. The backend turns messages into suggested tasks and reminders, and nothing is saved until you approve the AI’s plan. Chats, task lists and a calendar all point at the same records.'],
    shots: { type: 'phones-row', imgs: ['assets/selftext/dashboard.png', 'assets/selftext/tasks.png', 'assets/selftext/calendar.png'] },
    outcomes: [['Chat → tasks', 'Notes, tasks, reminders'], ['You approve', 'AI plans reviewed first'], ['One calendar', 'Everything connected']],
  },
  {
    id: 'naya', name: 'Naya Purana', sub: 'Thrift storefront for shoes & jackets', kind: 'Web · Next.js', year: '2026',
    c: '#ff8a3d', x: 3020, y: 1060, w: 580, ar: '16/10', link: ['https://naya-purana.netlify.app/', 'Open the live store'],
    media: `<img src="assets/naya-purana/home.jpg" alt="">`,
    tagline: 'A thrift store for shoes and jackets: bold visuals up front, practical shopping underneath — search, filters, condition and size details, and a cart-to-order flow.',
    role: 'Design and full stack (source private)', stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Inventory', 'Orders'],
    problem: 'Second-hand shopping is all about the details — condition, size, the one pair left — and most small stores hide them.',
    build: ['Bold outside, practical inside', 'The campaign homepage sells the mood; the catalogue does the work, with search, category filters and a product page that leads with condition and size. Orders run against real inventory, so a sold item can’t be bought twice.'],
    shots: { type: 'web-stack', imgs: ['assets/naya-purana/home.jpg', 'assets/naya-purana/catalog.jpg', 'assets/naya-purana/product.jpg'] },
    outcomes: [['Search + filters', 'Whole collection'], ['Condition & size', 'On every product'], ['Cart → order', 'Backed by inventory']],
  },
  {
    id: 'airnexus', name: 'Air Nexus', sub: 'Olympiad & innovation portal', kind: 'Web · Event portal', year: '2026',
    c: '#e8c46a', x: 2980, y: 260, w: 620, ar: '16/10',
    media: `<img src="assets/airnaxis/home-current.png" alt="">`,
    tagline: 'An olympiad and innovation portal for Air University: discover the events, follow the programme, and move from a striking first impression into the details.',
    role: 'Design and front end', stack: ['HTML', 'CSS', 'JavaScript', 'Responsive design'],
    problem: 'University event pages are usually a PDF and a form. Nobody gets excited by a PDF.',
    build: ['First the feeling, then the facts', 'A navy-and-gold hero sets the tone, then the events page lays out every competition with what you need to sign up. The whole thing holds together on a phone, where most students will open it.'],
    shots: { type: 'web-stack', imgs: ['assets/airnaxis/home-current.png', 'assets/airnaxis/events-current.png', 'assets/airnaxis/mobile.png'] },
    outcomes: [['Event universe', 'Every competition listed'], ['Mobile ready', 'Built for phones'], ['Navy + gold', 'University identity']],
  },
  {
    id: 'watch', name: 'RK Horology', sub: 'Meridian watch storefront', kind: 'Web · Editorial commerce', year: '2026',
    c: '#9fb4c8', x: 2240, y: 1800, w: 580, ar: '16/10',
    media: `<img src="assets/watch/meridian-slate.jpg" alt="">`,
    tagline: 'A restrained watch storefront where the campaign leads: scroll-driven storytelling, quick product views, a bag that remembers you, and an honest checkout review.',
    role: 'Design and front end', stack: ['HTML', 'CSS', 'JavaScript', 'Local storage'],
    problem: 'Luxury stores either shout or bury the product. A watch should be allowed to sit still and be looked at.',
    build: ['Let the campaign lead', 'Each colourway of the Meridian gets its own scene as you scroll. Quick views open without leaving the story, the bag persists between visits, and checkout ends on a clear review rather than a fake payment.'],
    shots: { type: 'web-stack', imgs: ['assets/watch/meridian-slate.jpg', 'assets/watch/meridian-rose.jpg', 'assets/watch/meridian-cobalt.jpg'] },
    outcomes: [['3 colourways', 'Slate, rose, cobalt'], ['Quick views', 'Without leaving the story'], ['Persistent bag', 'Saved locally']],
  },
];
const LABELS = [
  ['Mobile', 1100, 820], ['Web', 2700, 900], ['Low level', 2160, 90], ['Film', 260, 110], ['Data', 260, 980], ['Commerce', 2900, 1620], ['Events', 3200, 90],
];

/* ---------- 2. THE WORK MAP ---------- */
const work = document.getElementById('work');
const world = document.getElementById('world');
const plane = document.getElementById('worldPlane');
const paths = document.getElementById('worldPaths');
const minimap = document.getElementById('minimap');
const mmView = document.getElementById('minimapView');
const PW = 3900, PH = 2500;

PROJECTS.forEach((p, i) => {
  const n = document.createElement('a');
  n.className = 'node';
  n.href = `#work/${p.id}`;
  n.dataset.id = p.id;
  n.style.cssText = `left:${p.x}px;top:${p.y}px;--w:${p.w}px;--ar:${p.ar};--c:${p.c}`;
  n.innerHTML = `<div class="node-media">${p.media}<span class="node-cta">Step inside →</span></div>
    <div class="node-meta"><h3 class="node-title">${p.name}<small>${p.sub}</small></h3><span class="node-num">${String(i + 1).padStart(2, '0')} · ${p.kind}</span></div>`;
  plane.appendChild(n);
  const dot = document.createElement('i');
  dot.style.cssText = `left:${(p.x / PW) * 100}%;top:${(p.y / PH) * 100}%;--c:${p.c}`;
  minimap.appendChild(dot);
});
LABELS.forEach(([t, x, y]) => {
  const l = document.createElement('span');
  l.className = 'label label--big'; l.textContent = t;
  l.style.cssText = `left:${x}px;top:${y}px`;
  plane.appendChild(l);
});

// dashed trail linking the projects in story order
paths.setAttribute('viewBox', `0 0 ${PW} ${PH}`);
const centre = p => [p.x + p.w / 2, p.y + 160];
const order = ['films', 'selftext', 'daira', 'clientflow', 'bloodbank', 'watch', 'naya', 'educonnect', 'evm', 'airnexus'].map(id => PROJECTS.find(p => p.id === id));
let d = '';
order.forEach((p, i) => {
  const [x, y] = centre(p);
  if (!i) { d = `M${x} ${y}`; return; }
  const [px, py] = centre(order[i - 1]);
  d += ` C${px + (x - px) * .5} ${py}, ${px + (x - px) * .5} ${y}, ${x} ${y}`;
});
paths.innerHTML = `<path d="${d}"/>`;

// camera
let cx = 0, cy = 0, vx = 0, vy = 0, raf = 0, drag = null;
const bounds = () => {
  const r = world.getBoundingClientRect();
  return { minX: Math.min(0, r.width - PW), minY: Math.min(0, r.height - PH), w: r.width, h: r.height };
};
function apply() {
  if (drag && drag.moved > 6 || document.body.classList.contains("full")) work.classList.add("moved");
  const b = bounds();
  cx = Math.max(b.minX, Math.min(0, cx));
  cy = Math.max(b.minY, Math.min(0, cy));
  plane.style.transform = `translate3d(${cx}px,${cy}px,0)`;
  mmView.style.cssText = `left:${(-cx / PW) * 100}%;top:${(-cy / PH) * 100}%;width:${(b.w / PW) * 100}%;height:${(b.h / PH) * 100}%`;
}
function glide() {
  vx *= .92; vy *= .92; cx += vx; cy += vy; apply();
  if (Math.abs(vx) + Math.abs(vy) > .2) raf = requestAnimationFrame(glide);
}
function flyTo(tx, ty, ms = 900) {
  cancelAnimationFrame(raf);
  const sx = cx, sy = cy, t0 = performance.now();
  const step = t => {
    const k = Math.min(1, (t - t0) / (reduced ? 1 : ms)), e = 1 - Math.pow(1 - k, 4);
    cx = sx + (tx - sx) * e; cy = sy + (ty - sy) * e; apply();
    if (k < 1) raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
}
function centreOn(p, ms) {
  const b = bounds();
  flyTo(-(p.x + p.w / 2 - b.w * .58), -(p.y + 170 - b.h * .55), ms);
}
centreOn(PROJECTS[0], 0);
addEventListener('resize', apply);

// drag with inertia

world.addEventListener('pointerdown', e => {
  cancelAnimationFrame(raf);
  drag = { x: e.clientX, y: e.clientY, moved: 0, t: performance.now() };
  world.setPointerCapture(e.pointerId);
});
world.addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  drag.moved += Math.abs(dx) + Math.abs(dy);
  if (drag.moved > 6) world.classList.add('dragging');
  cx += dx; cy += dy; vx = dx; vy = dy;
  drag.x = e.clientX; drag.y = e.clientY; apply();
});
world.addEventListener('pointerup', e => {
  if (!drag) return;
  world.classList.remove('dragging');
  const wasDrag = drag.moved > 6;
  drag = null;
  if (wasDrag) { if (!reduced) glide(); return; }
  const node = document.elementsFromPoint(e.clientX, e.clientY).find(el => el.classList?.contains('node'));
  if (node) openStory(node.dataset.id, node);
});
world.addEventListener('click', e => e.preventDefault());

// wheel: always pans in full screen; inline only horizontal/shift gestures (page scroll stays yours)
world.addEventListener('wheel', e => {
  const full = document.body.classList.contains('full');
  if (!full && !e.shiftKey && Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
  e.preventDefault();
  cancelAnimationFrame(raf);
  cx -= e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
  if (full) cy -= e.deltaY;
  apply();
}, { passive: false });

// keyboard
world.addEventListener('keydown', e => {
  const k = { ArrowLeft: [120, 0], ArrowRight: [-120, 0], ArrowUp: [0, 120], ArrowDown: [0, -120] }[e.key];
  if (k) { e.preventDefault(); flyTo(cx + k[0], cy + k[1], 300); }
});
plane.querySelectorAll('.node').forEach(n => {
  n.addEventListener('focus', () => centreOn(PROJECTS.find(p => p.id === n.dataset.id), 600));
  n.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); openStory(n.dataset.id, n); } });
  n.addEventListener('mouseenter', () => world.classList.add('has-focus'));
  n.addEventListener('mouseleave', () => world.classList.remove('has-focus'));
});

// minimap click → fly
minimap.addEventListener('click', e => {
  const r = minimap.getBoundingClientRect(), b = bounds();
  flyTo(-((e.clientX - r.left) / r.width * PW - b.w / 2), -((e.clientY - r.top) / r.height * PH - b.h / 2));
});

// full screen + list view
const fullBtn = document.getElementById('worldFull');
function setFull(on) {
  document.body.classList.toggle('full', on);
  fullBtn.textContent = on ? 'Exit full screen' : 'Enter full screen';
  requestAnimationFrame(apply);
  if (on) world.focus({ preventScroll: true });
}
fullBtn.addEventListener('click', () => setFull(!document.body.classList.contains('full')));
document.querySelectorAll('[data-enter-world]').forEach(a => a.addEventListener('click', () => {
  if (matchMedia('(min-width: 901px)').matches) setTimeout(() => setFull(true), 700);
}));

const list = document.getElementById('workList');
const listBtn = document.getElementById('worldList');
list.innerHTML = PROJECTS.map((p, i) => `<li><button data-id="${p.id}"><small>${String(i + 1).padStart(2, '0')}</small>${p.name}<small>${p.kind} · ${p.year}</small></button></li>`).join('');
listBtn.addEventListener('click', () => {
  const on = list.hidden;
  list.hidden = !on; work.classList.toggle('list-mode', on);
  listBtn.textContent = on ? 'Map view' : 'List view';
});
list.addEventListener('click', e => { const b = e.target.closest('button'); if (b) openStory(b.dataset.id, b); });

/* ---------- 3. PROJECT STORIES ---------- */
const story = document.getElementById('story');
const scroller = document.getElementById('storyScroll');
const bar = document.getElementById('storyProgress');
let lastOpener = null, io;

const artFor = p => p.photo ? `<img src="${p.photo}" alt="${p.name} screen" style="border-radius:8px;border:1px solid var(--line)">` : p.art ? `<div class="ch-art" style="--c:${p.c}">${p.media}</div>` : '';
function chapters(p) {
  const i = PROJECTS.indexOf(p), next = PROJECTS[(i + 1) % PROJECTS.length];
  const shots = p.shots
    ? `<section class="ch"><div class="wrap"><p class="ch-kicker rv">03 — On screen</p><div class="ch-shots ${p.shots.type} rv">${p.shots.imgs.map(s => `<img src="${s}" alt="${p.name} screen" loading="lazy">`).join('')}</div></div></section>`
    : p.videos
      ? `<section class="ch"><div class="wrap"><p class="ch-kicker rv">03 — The films</p><div class="video-row rv">${p.videos.map(([v, poster, t]) => `<button data-video="${v}" aria-label="Play ${t}"><img src="${poster}" alt="" loading="lazy"></button>`).join('')}</div></div></section>`
      : '';
  return `
  <section class="ch ch-hero"><div class="wrap">
    <p class="ch-kicker rv">${String(i + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')} · ${p.kind}</p>
    <h2 id="storyTitle" class="rv">${p.name.replace(/(\S+)$/, '<em>$1</em>')}</h2>
    <p class="tagline rv">${p.tagline}</p>
    <div class="ch-meta rv"><span>Year <b>${p.year}</b></span><span>Role <b>${p.role}</b></span><span>Built with <b>${p.stack.slice(0, 3).join(', ')}</b></span></div>
  </div></section>
  <section class="ch"><div class="wrap"><p class="ch-kicker rv">01 — The problem</p><p class="ch-quote rv">${p.problem}</p></div></section>
  <section class="ch"><div class="wrap ch-split">
    <div><p class="ch-kicker rv">02 — The build</p><h3 class="rv">${p.build[0]}</h3><p class="rv">${p.build[1]}</p>
      <ul class="stack-list rv">${p.stack.map(s => `<li>${s}</li>`).join('')}</ul></div>
    <div class="rv">${artFor(p) || (p.shots ? `<img src="${p.shots.imgs[1]}" alt="" style="border-radius:8px;border:1px solid var(--line);${p.shots.type === 'phones-row' ? 'max-height:70vh;margin:auto;border-radius:24px' : ''}">` : `<div class="ch-art" style="--c:${p.c}">${p.media}</div>`)}</div>
  </div></section>
  ${shots}
  <section class="ch"><div class="wrap"><p class="ch-kicker rv">04 — What shipped</p>
    <div class="outcomes rv">${p.outcomes.map(([a, b]) => `<div><strong>${a}</strong><span>${b}</span></div>`).join('')}</div>
    <div class="ch-actions rv"><a class="btn btn--ghost" href="${(p.link || [GH])[0]}" target="_blank" rel="noopener">${(p.link || [0, 'More on GitHub'])[1]} <span aria-hidden="true">↗</span></a></div>
  </div></section>
  <section class="ch ch-next"><div class="wrap">
    <button class="next-link" data-next="${next.id}" style="--nc:${next.c}"><small>Keep exploring — next project</small><strong>${next.name} →</strong></button>
  </div></section>`;
}

function openStory(id, opener) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  lastOpener = opener || lastOpener;
  const r = (opener || world).getBoundingClientRect();
  story.style.setProperty('--ox', `${r.left + r.width / 2}px`);
  story.style.setProperty('--oy', `${r.top + r.height / 2}px`);
  story.style.setProperty('--c', p.c);
  scroller.innerHTML = chapters(p);
  scroller.scrollTop = 0;
  document.getElementById('storyCount').textContent = `${PROJECTS.indexOf(p) + 1} / ${PROJECTS.length}`;
  story.hidden = false;
  document.documentElement.style.overflow = 'hidden';
  requestAnimationFrame(() => requestAnimationFrame(() => story.classList.add('open')));
  history.replaceState(null, '', `#work/${id}`);

  io?.disconnect();
  io = new IntersectionObserver(es => es.forEach(en => en.isIntersecting && en.target.classList.add('in')), { root: scroller, threshold: .15 });
  scroller.querySelectorAll('.rv').forEach(el => io.observe(el));
  setTimeout(() => document.getElementById('storyClose').focus({ preventScroll: true }), 300);
  centreOn(p, 0);
}
function closeStory() {
  if (story.hidden) return;
  story.classList.remove('open');
  setTimeout(() => {
    story.hidden = true;
    if (!document.body.classList.contains('full')) document.documentElement.style.overflow = '';
    lastOpener?.focus?.({ preventScroll: true });
  }, reduced ? 0 : 700);
  history.replaceState(null, '', '#work');
}
scroller.addEventListener('scroll', () => {
  const max = scroller.scrollHeight - scroller.clientHeight;
  bar.style.width = `${(scroller.scrollTop / max) * 100}%`;
}, { passive: true });
scroller.addEventListener('click', e => {
  const nx = e.target.closest('[data-next]');
  if (nx) {
    story.classList.remove('open');
    setTimeout(() => openStory(nx.dataset.next, plane.querySelector(`[data-id="${nx.dataset.next}"]`)), reduced ? 0 : 500);
  }
  const v = e.target.closest('[data-video]');
  if (v) openVideo(v.dataset.video);
});
document.getElementById('storyClose').addEventListener('click', closeStory);
addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!lightbox.hidden) return closeVideo();
  if (!story.hidden) return closeStory();
  if (document.body.classList.contains('full')) setFull(false);
});
// deep links: #work/daira opens that story
const deep = location.hash.match(/^#work\/(\w+)/);
if (deep) { document.getElementById('work').scrollIntoView(); setTimeout(() => openStory(deep[1], null), 200); }

/* ---------- 4. NAV, FORM, LIGHTBOX ---------- */
const nav = document.getElementById('nav');
const navLinks = [...document.querySelectorAll('.nav-links a')];
const onScroll = () => {
  nav.classList.toggle('scrolled', scrollY > 40);
  let cur = '';
  ['about', 'work', 'contact'].forEach(id => { if (document.getElementById(id).offsetTop - 200 <= scrollY) cur = id; });
  navLinks.forEach(a => a.classList.toggle('active', a.hash === `#${cur}`));
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`;
  location.href = `mailto:rafiullahh2005@gmail.com?subject=${encodeURIComponent('Project brief from ' + f.get('name'))}&body=${encodeURIComponent(body)}`;
});

const lightbox = document.getElementById('lightbox');
const lbVideo = document.getElementById('lightboxVideo');
function openVideo(src) { lbVideo.src = src; lightbox.hidden = false; lbVideo.play().catch(() => {}); }
function closeVideo() { lbVideo.pause(); lbVideo.removeAttribute('src'); lightbox.hidden = true; }
document.getElementById('lightboxClose').addEventListener('click', closeVideo);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeVideo(); });
