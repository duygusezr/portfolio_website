/* Site-wide progressive enhancement. Everything works without JS; this adds polish. */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header: solid on scroll, hide on scroll down ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  let lastY = window.scrollY;
  let ticking = false;
  // While a menu link (or a #section URL on load) scrolls the page, keep the header in view
  let pinned = location.hash.length > 1;
  let pinTimer = 0;
  const unpinAfter = (ms: number) => {
    clearTimeout(pinTimer);
    pinTimer = window.setTimeout(() => { pinned = false; lastY = window.scrollY; }, ms);
  };
  const update = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    header.classList.toggle('on-blue', y <= 24);
    const menuOpen = document.documentElement.classList.contains('menu-open');
    if (pinned || menuOpen || y < 400 || y < lastY - 4) header.classList.remove('is-hidden');
    else if (y > lastY + 4) header.classList.add('is-hidden');
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (pinned) unpinAfter(250);
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.pathname !== location.pathname || a.hash.length < 2) return;
    pinned = true;
    header.classList.remove('is-hidden');
    unpinAfter(400);
  });
  if (pinned) unpinAfter(1200);
  update();
  // Keep header visible when keyboard focus moves into it
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
}

/* ---------- Scroll spy for the glass nav ---------- */
const spyLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-spy]'));
// The #ids sit on each section's heading block (so links land on the heading); watch the whole section
const spySections = new Map<Element, string>();
for (const a of spyLinks) {
  const anchor = document.getElementById(a.dataset.spy!);
  if (anchor) spySections.set(anchor.closest('section') ?? anchor, a.dataset.spy!);
}
if (spySections.size && 'IntersectionObserver' in window) {
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const id = spySections.get(e.target);
      spyLinks.forEach((a) => a.setAttribute('aria-current', String(a.dataset.spy === id)));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  spySections.forEach((_, section) => spy.observe(section));
}

/* ---------- Mobile menu (focus-trapped dialog) ---------- */
const menu = document.querySelector<HTMLElement>('[data-menu]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');
if (menu && openBtn && closeBtn) {
  const focusables = () => Array.from(menu.querySelectorAll<HTMLElement>('a, button'));
  const open = () => {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
    openBtn.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('menu-open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };
  const close = (restoreFocus = true) => {
    menu.classList.remove('is-open');
    menu.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('menu-open');
    document.body.style.overflow = '';
    if (restoreFocus) openBtn.focus();
  };
  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', () => close());
  menu.querySelectorAll('[data-menu-link]').forEach((a) => a.addEventListener('click', () => close(false)));
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      const f = focusables();
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.matchMedia('(min-width: 921px)').addEventListener('change', (m) => { if (m.matches && !menu.hidden) close(false); });
}

/* ---------- Reveal on scroll ---------- */
// Browsers without scroll-driven animations get the IO reveal on product stages instead
if (!CSS.supports('animation-timeline: view()')) {
  document.querySelectorAll<HTMLElement>('.scroll-zoom, .scroll-rise').forEach((el) => el.setAttribute('data-reveal', ''));
}
const revealables = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (!reduceMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  revealables.forEach((el) => io.observe(el));
} else {
  revealables.forEach((el) => el.classList.add('is-in'));
}

/* ---------- Project filters ---------- */
const filterGroup = document.querySelector<HTMLElement>('[data-filters]');
if (filterGroup) {
  const buttons = Array.from(filterGroup.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const items = Array.from((document.getElementById('work')?.closest('section') ?? document).querySelectorAll<HTMLElement>('[data-cats]'));
  const status = document.querySelector<HTMLElement>('[data-filter-status]');
  const isTr = document.documentElement.lang === 'tr';
  const moreHead = document.querySelector<HTMLElement>('[data-more-head]');
  const tiles = items.filter((i) => i.classList.contains('tile'));
  const apply = (filter: string) => {
    let shown = 0;
    for (const item of items) {
      const match = filter === 'all' || (item.dataset.cats ?? '').split(' ').includes(filter);
      item.hidden = !match;
      if (match) { shown++; item.classList.add('is-in'); }
    }
    if (moreHead) moreHead.hidden = !tiles.some((tile) => !tile.hidden);
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
    if (status) status.textContent = isTr ? `${shown} proje gösteriliyor` : `Showing ${shown} projects`;
  };
  // Same-document view transition: cards fade/slide into their new places
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
  const root = document.documentElement;
  buttons.forEach((b) => b.addEventListener('click', () => {
    const run = () => apply(b.dataset.filter ?? 'all');
    if (!doc.startViewTransition || reduceMotion) return run();
    root.classList.add('vt-soft');
    const done = () => root.classList.remove('vt-soft');
    doc.startViewTransition(run).finished.then(done, done);
  }));
}

/* ---------- Copy e-mail ---------- */
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  const label = btn.querySelector('span');
  const original = label?.textContent ?? '';
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? '');
      if (label) label.textContent = btn.dataset.copiedLabel ?? '✓';
      setTimeout(() => { if (label) label.textContent = original; }, 1800);
    } catch {
      window.location.href = `mailto:${btn.dataset.copy}`;
    }
  });
});

/* ---------- Click-to-load embeds (YouTube / Sketchfab) ---------- */
document.querySelectorAll<HTMLButtonElement>('[data-embed-src]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = btn.dataset.embedSrc!;
    iframe.title = btn.dataset.embedTitle ?? '';
    iframe.allow = 'accelerometer; autoplay; encrypted-media; fullscreen; gyroscope; picture-in-picture; xr-spatial-tracking';
    iframe.allowFullscreen = true;
    iframe.className = 'embed-frame';
    btn.replaceWith(iframe);
    iframe.focus();
  });
});

/* ---------- Duygu-Bot (rule-based) ---------- */
const chat = document.querySelector<HTMLElement>('[data-chat]');
if (chat) {
  const toggle = chat.querySelector<HTMLButtonElement>('[data-chat-toggle]')!;
  const panel = chat.querySelector<HTMLElement>('[data-chat-panel]')!;
  const close = chat.querySelector<HTMLButtonElement>('[data-chat-close]')!;
  const log = chat.querySelector<HTMLElement>('[data-chat-log]')!;
  const form = chat.querySelector<HTMLFormElement>('[data-chat-form]')!;
  const input = form.querySelector('input')!;
  const suggest = chat.querySelector<HTMLElement>('[data-chat-suggest]')!;
  const config = JSON.parse(chat.querySelector('[data-chat-config]')!.textContent || '{}') as {
    answers: Record<string, string>;
    keywords: Record<string, string[]>;
    typing: string;
  };

  const setOpen = (open: boolean) => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) input.focus(); else toggle.focus();
  };
  toggle.addEventListener('click', () => setOpen(Boolean(panel.hidden)));
  close.addEventListener('click', () => setOpen(false));
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

  const add = (text: string, who: 'bot' | 'user', extra = '') => {
    const p = document.createElement('p');
    p.className = `msg ${who} ${extra}`.trim();
    p.textContent = text;
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
    return p;
  };

  const normalize = (str: string) => str.toLocaleLowerCase(document.documentElement.lang).replace(/[^\p{L}\p{N}\s-]/gu, ' ');
  const reply = (question: string) => {
    const tokens = normalize(question).split(/\s+/).filter(Boolean);
    for (const [intent, words] of Object.entries(config.keywords)) {
      const hit = words.some((w) => tokens.some((tok) => (w.length <= 3 ? tok === w : tok.startsWith(w))));
      if (hit) return config.answers[intent];
    }
    return config.answers.fallback;
  };

  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    add(text, 'user');
    input.value = '';
    const typing = add(config.typing, 'bot', 'typing');
    setTimeout(() => { typing.remove(); add(reply(text), 'bot'); }, reduceMotion ? 0 : 450);
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
  suggest.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => ask(b.textContent ?? '')));
}

/* ---------- Cover morph between the work list and a case study ---------- */
// Cross-document view transitions: the clicked cover grows into the case-study hero.
type VT = { finished: Promise<void>; ready: Promise<void>; updateCallbackDone: Promise<void> };
const coverFor = (path: string) =>
  document.querySelector<HTMLElement>(`#work a[href="${path}"] .cover`);
const tag = (el: HTMLElement | null, vt: VT) => {
  if (!el) return;
  el.style.viewTransitionName = 'cover';
  // finished rejects when the browser skips the transition — clear the name either way
  const clear = () => { el.style.viewTransitionName = ''; };
  vt.finished.then(clear, clear);
  vt.ready.catch(() => {}); vt.updateCallbackDone.catch(() => {});
};
window.addEventListener('pageswap', ((e: Event & { viewTransition?: VT; activation?: { entry?: { url: string } } }) => {
  if (!e.viewTransition) return;
  e.viewTransition.finished.catch(() => {}); e.viewTransition.ready.catch(() => {}); e.viewTransition.updateCallbackDone.catch(() => {});
  if (!e.activation?.entry) return;
  tag(coverFor(new URL(e.activation.entry.url).pathname), e.viewTransition);
}) as EventListener);
window.addEventListener('pagereveal', ((e: Event & { viewTransition?: VT }) => {
  const nav = (window as unknown as { navigation?: { activation?: { from?: { url: string } } } }).navigation;
  const from = nav?.activation?.from?.url;
  if (!e.viewTransition || !from) return;
  tag(coverFor(new URL(from).pathname), e.viewTransition);
}) as EventListener);
