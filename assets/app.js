(() => {
  const body = document.body;
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const burger = document.querySelector('.burger');
  const drawerClose = document.querySelector('.drawer-close');
  const focusSelectors = 'a[href], button:not([disabled]), input:not([disabled])';

  function trapFocus(container, event) {
    if (event.key !== 'Tab') return;
    const nodes = [...container.querySelectorAll(focusSelectors)].filter(el => el.offsetParent !== null);
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const closeDrawer = () => {
    drawer?.classList.remove('open');
    backdrop?.classList.remove('open');
    body.classList.remove('drawer-lock');
    burger?.setAttribute('aria-expanded', 'false');
  };

  const openDrawer = () => {
    drawer?.classList.add('open');
    backdrop?.classList.add('open');
    body.classList.add('drawer-lock');
    burger?.setAttribute('aria-expanded', 'true');
    setTimeout(() => drawer?.querySelector('a,button')?.focus(), 50);
  };

  burger?.addEventListener('click', () => drawer?.classList.contains('open') ? closeDrawer() : openDrawer());
  drawerClose?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closePrivacy();
    }
    if (drawer?.classList.contains('open')) trapFocus(drawer, e);
    if (privacyModal?.classList.contains('open')) trapFocus(privacyContent, e);
  });

  document.querySelectorAll('.language-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const menu = btn.closest('.language-menu');
      menu?.classList.toggle('open');
      btn.setAttribute('aria-expanded', menu?.classList.contains('open') ? 'true' : 'false');
    });
  });

  document.addEventListener('click', (e) => {
    document.querySelectorAll('.language-menu').forEach((menu) => {
      if (!menu.contains(e.target)) {
        menu.classList.remove('open');
        menu.querySelector('.language-pill')?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.matches('.bar-fill')) entry.target.style.width = entry.target.dataset.width;
        if (entry.target.matches('.vbar')) entry.target.style.height = entry.target.dataset.height;
        if (entry.target.matches('[data-counter]')) animateCounter(entry.target);
      }
    });
  }, { threshold: 0.24 });

  document.querySelectorAll('.reveal, .bar-fill, .vbar, [data-counter]').forEach(el => observer.observe(el));

  function animateCounter(el) {
    if (el.dataset.done) return;
    el.dataset.done = 'true';
    const target = Number(el.dataset.counter);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.max(1, Math.round(target / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = `${prefix}${current}${suffix}`;
    }, 28);
  }

  document.querySelectorAll('.faq-item').forEach((item) => {
    const q = item.querySelector('.faq-question');
    q?.addEventListener('click', () => {
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  const privacyModal = document.querySelector('.privacy-modal');
  const privacyContent = document.querySelector('.privacy-content');
  const privacyOpeners = document.querySelectorAll('[data-open-privacy]');
  const privacyClosers = document.querySelectorAll('[data-close-privacy]');

  function openPrivacy() {
    privacyModal?.classList.add('open');
    body.classList.add('drawer-lock');
    privacyContent?.querySelector('.privacy-close')?.focus();
  }

  function closePrivacy() {
    privacyModal?.classList.remove('open');
    body.classList.remove('drawer-lock');
  }

  privacyOpeners.forEach(btn => btn.addEventListener('click', (e) => { e.preventDefault(); openPrivacy(); }));
  privacyClosers.forEach(btn => btn.addEventListener('click', closePrivacy));
  privacyModal?.addEventListener('click', (e) => { if (e.target === privacyModal) closePrivacy(); });
})();
