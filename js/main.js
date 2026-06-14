// Nav scroll shadow
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
});

// Set active nav link based on current page
function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    a.classList.toggle('active', href === page);
  });
}

// Hamburger
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('navLinks');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', menu.classList.contains('open'));
  });
}

// Scroll fade-in
function initFadeIn() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.card, .project-card, .reflection-card, .exp-card, .timeline-col, .soft-item, .gap-row, .career-banner, .evidence-banner, .company-banner, .skill-bar-item').forEach(el => {
    el.classList.add('fade-in');
    obs.observe(el);
  });
}

// Animate skill bars
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const w = e.target.getAttribute('data-width');
        setTimeout(() => { e.target.style.width = w; }, 150);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  bars.forEach(bar => {
    const w = bar.style.width;
    bar.setAttribute('data-width', w);
    bar.style.width = '0';
    obs.observe(bar);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initHamburger();
  setTimeout(() => { initFadeIn(); initSkillBars(); }, 100);
});
