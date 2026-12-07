// Small interaction effects shared by every page. Each one is opt-in through an
// attribute, so a page only gets what it marks up:
//   data-tilt      the element leans towards the pointer, with a moving sheen
//                  (CSS reads --rx, --ry, --mx, --my; see .tilt in global.css)
//   data-count     a number counts up from 0 the first time it scrolls into view
//   data-pills     a row of toggle buttons (aria-pressed): the outline of the
//                  pressed one slides to the next one pressed
//   data-reveal    fades/slides in the first time it scrolls into view;
//                  children marked data-reveal-child follow one after another
// Plus: the header turns frosted once the page scrolls.
// Everything is skipped under prefers-reduced-motion.

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

// ── Header: frosted once scrolled ──
const header = document.querySelector<HTMLElement>('.site-header');
if (header) {
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ── Nav pill: glides between links on hover ──
const nav = document.querySelector<HTMLElement>('.nav');
const pill = nav?.querySelector<HTMLElement>('.nav-pill');
if (nav && pill && fine) {
  let shown = false;
  nav.querySelectorAll<HTMLAnchorElement>('a').forEach((a) => a.addEventListener('pointerenter', () => {
    if (!shown) pill.style.transition = 'opacity .25s';     // first hover: appear in place, don't slide in
    pill.style.width = `${a.offsetWidth}px`;
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
    pill.style.opacity = '1';
    if (!shown) { void pill.offsetWidth; pill.style.transition = ''; shown = true; }
  }));
  nav.addEventListener('pointerleave', () => { pill.style.opacity = '0'; shown = false; });
}

// ── Pills: the pressed outline slides between buttons ──
document.querySelectorAll<HTMLElement>('[data-pills]').forEach((g) => {
  const mark = document.createElement('span');
  mark.className = 'pill-mark'; mark.setAttribute('aria-hidden', 'true');
  g.prepend(mark);
  g.classList.add('has-mark');
  const place = (animate: boolean) => {
    const b = g.querySelector<HTMLElement>('button[aria-pressed="true"]');
    if (!b) { mark.style.opacity = '0'; return; }
    if (!animate || still) mark.style.transition = 'none';
    Object.assign(mark.style, {
      opacity: '1', width: `${b.offsetWidth}px`, height: `${b.offsetHeight}px`,
      transform: `translate(${b.offsetLeft}px, ${b.offsetTop}px)`,
    });
    if (!animate || still) { void mark.offsetWidth; mark.style.transition = ''; }
  };
  place(false);
  new MutationObserver(() => place(true)).observe(g, { subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
  new ResizeObserver(() => place(false)).observe(g);
});

// ── Glow: cards inside [data-glow] light their border near the pointer ──
document.querySelectorAll<HTMLElement>('[data-glow]').forEach((box) => {
  if (!fine || still) return;
  box.addEventListener('pointermove', (e) => {
    box.style.setProperty('--gx', `${e.clientX}px`);
    box.style.setProperty('--gy', `${e.clientY}px`);
  }, { passive: true });
});

// ── Tilt ──
if (!still && fine) {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    const max = Number(el.dataset.tilt) || 6;
    el.classList.add('tilt');
    const sheen = document.createElement('span');
    sheen.className = 'sheen';
    sheen.setAttribute('aria-hidden', 'true');
    el.append(sheen);
    let raf = 0;
    el.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--ry', `${(x - 0.5) * max * 2}deg`);
        el.style.setProperty('--rx', `${(0.5 - y) * max * 2}deg`);
        el.style.setProperty('--mx', `${x * 100}%`);
        el.style.setProperty('--my', `${y * 100}%`);
        el.style.setProperty('--px', (x - 0.5).toFixed(3));
        el.style.setProperty('--py', (y - 0.5).toFixed(3));
        el.classList.add('tilting');
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      el.classList.remove('tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}

// ── Count up + reveal, both on first sight ──
const counters = [...document.querySelectorAll<HTMLElement>('[data-count]')];
const reveals = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
if (!still && 'IntersectionObserver' in window) {
  const ease = (t: number) => 1 - Math.pow(1 - t, 3);
  const count = (el: HTMLElement) => {
    const to = Number(el.dataset.count ?? el.textContent);
    if (!Number.isFinite(to)) return;
    const t0 = performance.now(), dur = 900 + Math.min(to, 100) * 6;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = String(Math.round(to * ease(k)));
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target as HTMLElement;
    io.unobserve(el);
    if (el.hasAttribute('data-count')) count(el);
    if (el.hasAttribute('data-reveal')) {
      el.querySelectorAll<HTMLElement>('[data-reveal-child]').forEach((c, i) => c.style.setProperty('--i', String(i)));
      el.classList.add('in');
    }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  counters.forEach((c) => io.observe(c));
  reveals.forEach((r) => {
    // Already on screen at load: show without waiting.
    if (r.getBoundingClientRect().top < innerHeight * 0.92) r.classList.add('in', 'now');
    else { r.classList.add('pre'); io.observe(r); }
  });
} else {
  reveals.forEach((r) => r.classList.add('in'));
}
