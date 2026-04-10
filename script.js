// ─────────────────────────────────────────────
//  COOKEATO – Premium Cloud Kitchen JS
// ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  /* ── NAVBAR SCROLL ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });


  /* ── HAMBURGER MENU ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close nav on link click (mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });


  /* ── MENU TABS ── */
  const tabBtns  = document.querySelectorAll('.tab-btn');
  const tabFull  = document.getElementById('tab-full');
  const tabHalf  = document.getElementById('tab-half');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (btn.dataset.tab === 'full') {
        tabFull.classList.remove('hidden');
        tabHalf.classList.add('hidden');
      } else {
        tabHalf.classList.remove('hidden');
        tabFull.classList.add('hidden');
      }
    });
  });


  /* ── SCROLL REVEAL ANIMATION ── */
  const revealEls = document.querySelectorAll(
    '.spec-card, .service-card, .testi-card, .menu-card, .gallery-item, .section-header, .contact-item'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = `fadeUp 0.6s ${entry.target.dataset.delay || '0s'} ease both`;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.dataset.delay = `${(i % 4) * 0.1}s`;
    observer.observe(el);
  });


  /* ── ACTIVE NAV LINK HIGHLIGHT ON SCROLL ── */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navAnchors.forEach(a => {
      a.style.color = '';
      if (a.getAttribute('href') === `#${current}`) {
        a.style.color = 'var(--gold)';
      }
    });
  }, { passive: true });


  /* ── SMOOTH COUNTER ANIMATION FOR HERO STATS ── */
  const stats = document.querySelectorAll('.stat-num');
  let statsAnimated = false;

  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !statsAnimated) {
      statsAnimated = true;
      stats.forEach(stat => {
        const text = stat.textContent;
        const num  = parseInt(text.replace(/[^0-9]/g, ''), 10);
        if (!isNaN(num)) {
          animateCounter(stat, num, text);
        }
      });
    }
  }, { threshold: 0.5 });

  if (stats.length) statsObserver.observe(stats[0].closest('.hero-stats'));

  function animateCounter(el, target, originalText) {
    const suffix = originalText.replace(/[0-9]/g, '');
    let start = 0;
    const step = target / 60;
    const interval = setInterval(() => {
      start = Math.min(start + step, target);
      el.textContent = Math.floor(start) + suffix;
      if (start >= target) clearInterval(interval);
    }, 16);
  }


  /* ── GALLERY HOVER TILT ── */
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 8;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 8;
      item.style.transform = `perspective(600px) rotateX(${-y}deg) rotateY(${x}deg) scale(1.02)`;
    });
    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
    });
  });


  /* ── MENU CARD SHIMMER ON HOVER ── */
  document.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width)  * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      card.style.setProperty('--shine-x', `${x}%`);
      card.style.setProperty('--shine-y', `${y}%`);
    });
  });


  /* ── BACK TO TOP (scroll to hero) ── */
  document.querySelectorAll('a[href="#hero"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

});


