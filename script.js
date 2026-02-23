/* ─── script.js: 19c 발전소 × 리브위드 ESG 파트너십 ─── */

document.addEventListener('DOMContentLoaded', () => {

  // ─── 1. Navbar scroll effect ───
  const navbar = document.getElementById('navbar');
  const scrollHandler = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', scrollHandler, { passive: true });

  // ─── 2. Hamburger menu ───
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger?.classList.remove('active');
    });
  });

  // ─── 3. Particle System ───
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const PARTICLE_COUNT = 32;
    const colors = [
      'rgba(124,58,237,', // purple
      'rgba(16,185,129,', // green
      'rgba(167,139,250,', // purple-light
      'rgba(52,211,153,', // green-light
      'rgba(245,158,11,', // gold
    ];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      const colorBase = colors[Math.floor(Math.random() * colors.length)];
      const opacity = (Math.random() * 0.4 + 0.1).toFixed(2);
      const size = Math.random() * 4 + 1;
      const left = Math.random() * 100;
      const dur = (Math.random() * 10 + 6).toFixed(1);
      const delay = -(Math.random() * 10).toFixed(1);
      p.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        background: ${colorBase}${opacity});
        --dur: ${dur}s;
        --delay: ${delay}s;
        --op: ${opacity};
      `;
      particlesContainer.appendChild(p);
    }
  }

  // ─── 4. Intersection Observer for fade-in ───
  const observerConfig = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        entry.target.style.setProperty('--delay', delay);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 0);
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerConfig);

  document.querySelectorAll('.bg-card, .impact-card, .stakeholder-item').forEach(el => {
    fadeObserver.observe(el);
  });

  // ─── 5. Counter Animation ───
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const items = entry.target.querySelectorAll('.stat-item');
        items.forEach((item, idx) => {
          const target = parseInt(item.dataset.count, 10);
          const suffix = item.dataset.suffix || '';
          const el = item.querySelector('.stat-number');
          if (!el || item.dataset.counted) return;
          item.dataset.counted = true;

          const STEP_COUNT = 40;
          const DURATION = 1800;
          let start = null;

          const step = (ts) => {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / DURATION, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            const current = Math.round(eased * target);
            el.textContent = current.toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(step);
          };
          setTimeout(() => requestAnimationFrame(step), idx * 120);
        });
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const statsStrip = document.querySelector('.stats-strip');
  if (statsStrip) counterObserver.observe(statsStrip);

  // ─── 6. Smooth scroll for all anchor links ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── 7. Killer Quote Reveal ───
  const killerQuote = document.getElementById('killerQuote');
  if (killerQuote) {
    const quoteObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          killerQuote.style.animation = 'fadeInScale 0.8s ease forwards';
          quoteObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    quoteObserver.observe(killerQuote);

    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInScale {
        from { opacity: 0; transform: scale(0.97); }
        to { opacity: 1; transform: scale(1); }
      }
      #killerQuote { opacity: 0; }
    `;
    document.head.appendChild(style);
  }

  // ─── 8. Active nav link highlighting ───
  const sections = document.querySelectorAll('section[id]');
  const navAnchor = document.querySelectorAll('.nav-links a[href^="#"]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchor.forEach(a => {
          a.style.color = '';
          if (a.getAttribute('href') === '#' + entry.target.id) {
            a.style.color = 'var(--color-text)';
          }
        });
      }
    });
  }, { threshold: 0.35 });
  sections.forEach(s => sectionObserver.observe(s));

  // ─── 9. Animated KPI numbers in dashboard ───
  const kpiObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const kpiEl = document.getElementById('kpiBooks');
        if (kpiEl && !kpiEl.dataset.animated) {
          kpiEl.dataset.animated = true;
          animateNumber(kpiEl, 0, 2340, 1500);
        }
        // Animate bars
        document.querySelectorAll('.kpi-fill').forEach(bar => {
          bar.style.width = bar.style.width; // trigger
        });
        kpiObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  const dashMock = document.querySelector('.dashboard-mock');
  if (dashMock) kpiObserver.observe(dashMock);

  function animateNumber(el, start, end, duration) {
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * (end - start) + start).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // ─── 10. Typewriter effect for hero title ───
  const heroTitle = document.querySelector('.title-line-2');
  if (heroTitle) {
    const originalText = heroTitle.innerHTML;
    heroTitle.style.opacity = '1';
    // Just add a subtle entrance
    heroTitle.style.animation = 'heroTitleIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both';
    const tStyle = document.createElement('style');
    tStyle.textContent = `
      @keyframes heroTitleIn {
        from { opacity: 0; transform: translateY(24px); filter: blur(8px); }
        to { opacity: 1; transform: translateY(0); filter: blur(0); }
      }
      .title-line-1 {
        animation: heroTitleIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both;
      }
      .hero-badge {
        animation: heroTitleIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0s both;
      }
      .hero-subtitle {
        animation: heroTitleIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.6s both;
      }
      .hero-partners {
        animation: heroTitleIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.8s both;
      }
      .hero-actions {
        animation: heroTitleIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) 1.0s both;
      }
    `;
    document.head.appendChild(tStyle);
  }

  // ─── 11. Service card hover glow ───
  document.querySelectorAll('.service-card--center').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
      const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
      card.style.background = `
        radial-gradient(circle at ${x}% ${y}%, rgba(124,58,237,0.12), transparent 60%),
        linear-gradient(135deg, rgba(124,58,237,0.06) 0%, rgba(16,185,129,0.06) 100%)
      `;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

  // ─── 12. Scroll progress indicator ───
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 70px;
    left: 0;
    height: 2px;
    background: linear-gradient(90deg, #7c3aed, #10b981);
    z-index: 999;
    transition: width 0.1s linear;
    width: 0%;
  `;
  document.body.appendChild(progressBar);
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = (scrollTop / docHeight * 100).toFixed(1);
    progressBar.style.width = pct + '%';
  }, { passive: true });

});
