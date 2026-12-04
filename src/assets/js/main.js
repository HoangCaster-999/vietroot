/* Viet Roots – Interaktionen (ohne Abhängigkeiten, progressive enhancement) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;

  /* ── Header: kompakte Leiste nach dem Scrollen (Startseite) ──────────── */
  const header = $('[data-header]');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Dropdown „Menükarten“ ───────────────────────────────────────────── */
  $$('[data-dropdown]').forEach((dd) => {
    const btn = $('[data-dropdown-toggle]', dd);
    const set = (open) => { dd.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', (e) => { e.stopPropagation(); set(!dd.classList.contains('is-open')); });
    document.addEventListener('click', (e) => { if (!dd.contains(e.target)) set(false); });
    dd.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); btn.focus(); } });
    dd.addEventListener('focusout', (e) => { if (!dd.contains(e.relatedTarget)) set(false); });
  });

  /* ── Mobile Navigation ───────────────────────────────────────────────── */
  const toggle = $('[data-nav-toggle]');
  const panel = $('[data-mobile-nav]');
  const setNav = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.sr-only').textContent = open ? 'Menü schließen' : 'Menü öffnen';
    body.classList.toggle('nav-open', open);
    if (open) {
      panel.hidden = false;
      requestAnimationFrame(() => panel.classList.add('is-open'));
    } else {
      panel.classList.remove('is-open');
      setTimeout(() => { if (!panel.classList.contains('is-open')) panel.hidden = true; }, 320);
    }
  };
  toggle?.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'));
  panel?.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.classList.contains('nav-open')) { setNav(false); toggle.focus(); }
  });

  /* ── Einblenden beim Scrollen ────────────────────────────────────────── */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  /* ── Hero-Slider (Startseite) ────────────────────────────────────────── */
  const hero = $('[data-hero]');
  if (hero) {
    const slides = $$('[data-slide]', hero);
    const dots = $$('[data-dot]', hero);
    let i = 0;
    let timer = null;
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => {
        const on = k === i;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', String(!on));
        s.inert = !on;
      });
      dots.forEach((d, k) => d.setAttribute('aria-selected', String(k === i)));
    };
    const play = () => { if (!reduced && slides.length > 1) { clearInterval(timer); timer = setInterval(() => show(i + 1), 6000); } };
    const stop = () => clearInterval(timer);
    dots.forEach((d) => d.addEventListener('click', () => { show(Number(d.dataset.dot)); play(); }));
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', play);
    hero.addEventListener('focusin', stop);
    hero.addEventListener('focusout', play);
    show(0);
    play();

    /* Leichte Parallaxe der Hero-Bilder (nur Desktop, ohne reduced motion) */
    const layers = $$('[data-parallax]', hero);
    const wide = matchMedia('(min-width: 981px)');
    let raf = 0;
    const para = () => {
      raf = 0;
      const y = Math.min(scrollY, innerHeight);
      layers.forEach((l) => { l.style.transform = wide.matches ? `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0)` : ''; });
    };
    if (!reduced && layers.length) addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(para); }, { passive: true });
  }

  /* ── Bild-Slider (Speisekarte) ───────────────────────────────────────── */
  $$('[data-slider]').forEach((sl) => {
    const track = $('[data-slider-track]', sl);
    const prev = $('[data-slider-prev]', sl);
    const next = $('[data-slider-next]', sl);
    const step = () => (track.firstElementChild?.offsetWidth || 300) + 16;
    const update = () => {
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
    };
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduced ? 'auto' : 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduced ? 'auto' : 'smooth' }));
    track.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  });

  /* ── Dialoge: Bestellen + Happy Hour ─────────────────────────────────── */
  const wire = (dlg) => {
    $('[data-dialog-close]', dlg)?.addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  };
  const order = $('[data-order-dialog]');
  if (order && typeof order.showModal === 'function') {
    wire(order);
    $$('[data-order-open]').forEach((a) =>
      a.addEventListener('click', (e) => {
        e.preventDefault();
        if (body.classList.contains('nav-open')) setNav(false);
        order.showModal();
      }),
    );
  }

  const hh = $('[data-hh]');
  if (hh && typeof hh.showModal === 'function') {
    wire(hh);
    let seen = false;
    try { seen = sessionStorage.getItem('vr-hh') === '1'; } catch { /* Speicher gesperrt */ }
    hh.addEventListener('close', () => { try { sessionStorage.setItem('vr-hh', '1'); } catch { /* egal */ } });
    if (!seen) setTimeout(() => { if (!document.querySelector('dialog[open]')) hh.showModal(); }, 900);
  }
})();
