// Small behaviours; the pages read fine without any of them.
const root = document.documentElement, $ = (s, e = document) => [...e.querySelectorAll(s)];
const keep = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* private window */ } } };

// language: English or Urdu, remembered; ?lang=ur in a shared link wins
function speak(lang) {
  root.lang = lang; root.dir = lang === 'ur' ? 'rtl' : 'ltr';
  $('a[data-wa-ur]').forEach((a) => { a.dataset.waEn ??= a.href; a.href = lang === 'ur' ? a.dataset.waUr : a.dataset.waEn; });
  $('[data-ph-ur]').forEach((i) => { i.dataset.phEn ??= i.placeholder; i.placeholder = lang === 'ur' ? i.dataset.phUr : i.dataset.phEn; });
  $('option[data-ur]').forEach((o) => { o.dataset.en ??= o.textContent; o.textContent = lang === 'ur' ? o.dataset.ur : o.dataset.en; });
}
const asked = new URLSearchParams(location.search).get('lang');
if (['en', 'ur'].includes(asked)) { keep.set('lang', asked); const u = new URL(location); u.searchParams.delete('lang'); history.replaceState(null, '', u); }
speak(['en', 'ur'].includes(asked) ? asked : root.lang);
$('.lang').forEach((b) => b.addEventListener('click', () => { const l = root.lang === 'ur' ? 'en' : 'ur'; keep.set('lang', l); speak(l); }));

// phone menu
const menu = document.querySelector('.menu'), nav = document.querySelector('#nav');
menu?.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', open); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav?.classList.contains('open')) { menu.click(); menu.focus(); } });

// pictures that lean towards the pointer
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm && matchMedia('(hover: hover)').matches) $('.tilt').forEach((el) => {
  el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`); el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 9}deg`); });
  el.addEventListener('pointerleave', () => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); });
});

// screens: a list of names, one large picture
$('.screens').forEach((box) => {
  const tabs = $('[role=tab]', box), pick = (i, focus) => { tabs.forEach((t, n) => { const on = n === i; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !on; }); if (focus) tabs[i].focus(); };
  tabs.forEach((t, i) => { t.addEventListener('click', () => pick(i)); t.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowRight: root.dir === 'rtl' ? -1 : 1, ArrowUp: -1, ArrowLeft: root.dir === 'rtl' ? 1 : -1 }[e.key]; if (d) { e.preventDefault(); pick((i + d + tabs.length) % tabs.length, true); } }); });
});

// YouTube is contacted only after play is pressed
$('.yt').forEach((b) => b.addEventListener('click', () => {
  const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0`; f.title = b.getAttribute('aria-label'); f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.referrerPolicy = 'strict-origin-when-cross-origin'; b.replaceWith(f);
}));
$('video').forEach((v) => v.addEventListener('play', () => $('video').forEach((o) => { if (o !== v) o.pause(); })));

// course filter
$('.filter button').forEach((b) => b.addEventListener('click', () => {
  $('.filter button').forEach((o) => o.setAttribute('aria-pressed', o === b));
  $('.course').forEach((c) => { c.hidden = b.dataset.kind !== 'all' && c.dataset.kind !== b.dataset.kind; });
}));

// the contact form writes a WhatsApp message; nothing is stored or sent anywhere else
document.querySelector('#ask')?.addEventListener('submit', (e) => {
  e.preventDefault(); const f = new FormData(e.target), ur = root.lang === 'ur', n = f.get('name').trim(), what = e.target.what.selectedOptions[0].textContent, ticks = $('[name=part]:checked', e.target).map((i) => ur ? i.dataset.ur : i.value).join(ur ? '، ' : ', '), more = [ticks, f.get('more').trim()].filter(Boolean).join('\n');
  const text = ur ? `السلام علیکم${n ? `، میرا نام ${n} ہے` : ''}۔\nمجھے معلومات چاہیے: ${what}${more ? `\n${more}` : ''}` : `Assalam o Alaikum${n ? `, my name is ${n}` : ''}.\nI want to ask about: ${what}${more ? `\n${more}` : ''}`;
  location.href = `https://wa.me/${e.target.dataset.to}?text=${encodeURIComponent(text)}`;
});

// 3D: only where the device can and the visitor has not asked for less
const stages = $('[data-stage]');
if (stages.length && !navigator.connection?.saveData) {
  const see = new IntersectionObserver((es) => es.forEach(async (e) => {
    if (!e.isIntersecting) return; see.unobserve(e.target);
    try { await document.fonts.ready; const { start } = await import('./scene.js'); await start(e.target, { still: calm }); } catch (err) { console.warn('3D is not available here, the picture stays.', err); }
  }), { rootMargin: '200px' });
  stages.forEach((s) => see.observe(s));
}

// guides: a page's picture arrives when the reader comes near it, and is shown as a background so there is no file to save
const sheets = document.querySelector('.sheets');
if (sheets) {
  const all = [...sheets.children], pager = document.querySelector('.pager');
  if (matchMedia('(max-width: 60rem)').matches) document.querySelector('.toc').open = all.length > 10;
  const show = (s) => { if (s && !s.style.backgroundImage) s.style.backgroundImage = `url(${sheets.dataset.pages}${s.id.slice(1)}.webp)`; };
  const load = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { show(e.target); load.unobserve(e.target); } }), { rootMargin: '900px' });
  const now = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { pager.hidden = false; pager.querySelector('b').textContent = e.target.id.slice(1); } }), { rootMargin: '-45% 0px -45% 0px' });
  all.forEach((s) => { load.observe(s); now.observe(s); });
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) pager.hidden = true; }).observe(sheets);
  // straight to the page: a smooth scroll would load every page on the way
  document.querySelector('.toc').addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const s = document.querySelector(a.hash); show(s); show(s.nextElementSibling); history.pushState(null, '', a.hash); s.scrollIntoView({ behavior: 'instant' }); });
  for (const ev of ['contextmenu', 'dragstart', 'copy']) sheets.addEventListener(ev, (e) => e.preventDefault());
}
