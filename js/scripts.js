/* =============================================================
   SCRIPTS.JS — Relation Interior
   ============================================================= */

/* ── 1. NAVBAR SCROLL BEHAVIOUR ─────────────────────────────── */
(function () {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');

  function tick() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', tick, { passive: true });
  tick();
}());

/* ── 2. MOBILE MENU ─────────────────────────────────────────── */
(function () {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function open() {
    mobileMenu.classList.add('open');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-expanded', 'true');
  }

  function close() {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
  }

  if (hamburger) hamburger.addEventListener('click', open);
  if (mobileClose) mobileClose.addEventListener('click', close);
  mobileLinks.forEach(l => l.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}());

/* ── 3. SCROLL REVEAL (IntersectionObserver) ────────────────── */
(function () {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-fade');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  els.forEach(el => io.observe(el));
}());

/* ── 4. ANIMATED COUNTERS ───────────────────────────────────── */
(function () {
  const counters = document.querySelectorAll('.counter-number');
  if (!counters.length) return;

  function run(el) {
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || '';
    const dur    = 2200;
    const fps    = 60;
    const steps  = dur / (1000 / fps);
    const inc    = target / steps;
    let   cur    = 0;

    const t = setInterval(() => {
      cur += inc;
      if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = Math.floor(cur) + suffix;
    }, 1000 / fps);
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => io.observe(c));
}());

/* ── 5. TESTIMONIAL MARQUEE ─────────────────────────────────── */
(function () {
  document.querySelectorAll('.marquee-track').forEach(track => {
    // Clone cards for seamless infinite loop
    const clone = track.innerHTML;
    track.innerHTML = clone + clone;
  });

  document.querySelectorAll('.marquee-row').forEach(row => {
    const tracks = row.querySelectorAll('.marquee-track');

    const pause  = () => tracks.forEach(t => t.style.animationPlayState = 'paused');
    const resume = () => tracks.forEach(t => t.style.animationPlayState = 'running');

    row.addEventListener('mouseenter', pause);
    row.addEventListener('mouseleave', resume);
    // Touch support
    row.addEventListener('touchstart', pause, { passive: true });
    row.addEventListener('touchend',   resume, { passive: true });
  });
}());

/* ── 6. FAQ ACCORDION ───────────────────────────────────────── */
(function () {
  const items = document.querySelectorAll('.faq-item');

  items.forEach(item => {
    const btn    = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // shut all
      items.forEach(i => {
        i.classList.remove('open');
        const a = i.querySelector('.faq-answer');
        if (a) a.style.maxHeight = null;
      });

      // open if it was closed
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}());

/* ── 7. HERO PARALLAX ───────────────────────────────────────── */
(function () {
  const img = document.querySelector('.hero-img');
  if (!img) return;

  function tick() {
    const sy = window.scrollY;
    if (sy < window.innerHeight * 1.2) {
      img.style.transform = `translateY(${sy * 0.28}px)`;
    }
  }

  window.addEventListener('scroll', tick, { passive: true });
}());

/* ── 8. ACTIVE NAV LINK ─────────────────────────────────────── */
(function () {
  const links    = document.querySelectorAll('.nav-link:not(.nav-cta)');
  const sections = document.querySelectorAll('section[id]');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => {
        l.classList.remove('active');
        if (l.getAttribute('href') === '#' + e.target.id) l.classList.add('active');
      });
    });
  }, { threshold: 0.35 });

  sections.forEach(s => io.observe(s));
}());
