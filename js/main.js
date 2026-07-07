/* ==========================================================================
   CLINIX PLUS — shared interactions
   ========================================================================== */

// ----- Sticky header -----
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ----- Mobile nav -----
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    })
  );
}

// ----- Scroll reveal -----
const revealObserver = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('revealed');
      revealObserver.unobserve(e.target);
    }
  }),
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// ----- Animated counters (fixes the broken "0" statistics) -----
function animateCounter(el) {
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const start = performance.now();
  const fmt = n => n >= 1000 ? n.toLocaleString('en-US') : String(n);
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 4);
    el.innerHTML = fmt(Math.round(target * eased)) + '<span class="suffix">' + suffix + '</span>';
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const counterObserver = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  }),
  { threshold: 0.4 }
);
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// ----- Hero slider (crossfade + Ken Burns) -----
const slides = document.querySelectorAll('.hero-slide');
if (slides.length > 1) {
  let cur = 0;
  setInterval(() => {
    slides[cur].classList.remove('active');
    cur = (cur + 1) % slides.length;
    slides[cur].classList.add('active');
  }, 6500);
}

// ----- Mission / Vision tabs -----
document.querySelectorAll('.mv-tabs').forEach(tabs => {
  tabs.querySelectorAll('.mv-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.querySelectorAll('.mv-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.mv-panel').forEach(p => p.classList.remove('active'));
      document.getElementById(btn.dataset.panel).classList.add('active');
    });
  });
});

// ----- Testimonials slider -----
const testis = document.querySelectorAll('.testi');
const testiDots = document.querySelectorAll('.testi-dots button');
if (testis.length) {
  let tCur = 0, tTimer;
  const showTesti = i => {
    testis.forEach(t => t.classList.remove('active'));
    testiDots.forEach(d => d.classList.remove('active'));
    testis[i].classList.add('active');
    testiDots[i].classList.add('active');
    tCur = i;
  };
  const autoTesti = () => { tTimer = setInterval(() => showTesti((tCur + 1) % testis.length), 5500); };
  testiDots.forEach((d, i) => d.addEventListener('click', () => {
    clearInterval(tTimer);
    showTesti(i);
    autoTesti();
  }));
  autoTesti();
}

// ----- Accordion -----
document.querySelectorAll('.acc-head').forEach(head => {
  head.addEventListener('click', () => {
    const item = head.parentElement;
    const body = item.querySelector('.acc-body');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.acc-item.open').forEach(o => {
      o.classList.remove('open');
      o.querySelector('.acc-body').style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add('open');
      body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
});

// ----- Toast helper -----
function showToast(msg) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add('show'));
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 4200);
}

// ----- Footer year -----
document.querySelectorAll('.year').forEach(el => (el.textContent = new Date().getFullYear()));

// ----- WhatsApp deep link helper -----
const WA_NUMBER = '923213744533';
function waLink(text) {
  return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
}
