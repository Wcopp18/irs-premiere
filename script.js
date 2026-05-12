/* ============================================================
   IRS — Red Carpet Premiere
   Interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- sticky nav shrink on scroll ----------
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 60) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- active nav link by section ----------
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = Array.from(document.querySelectorAll('section[id]'));

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
  sections.forEach(s => sectionObserver.observe(s));

  // ---------- reveal on scroll ----------
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ---------- hero carousel ----------
  const heroCardImages = [
    'Post1.png',
    'Cover%20image.png',
    'CoverImage2.png',
    'Teen.png',
    'Floorplan.png'
  ];
  let center = 1; // index in heroCardImages currently in the center slot
  const cardEls = document.querySelectorAll('#heroCards .hero__card img');

  const updatePhoneClass = () => {
    cardEls.forEach(img => {
      const card = img.parentElement;
      if (img.src.includes('Post1')) {
        card.classList.add('hero__card--phone');
      } else {
        card.classList.remove('hero__card--phone');
      }
    });
  };

  const setCards = () => {
    const len = heroCardImages.length;
    const left = (center - 1 + len) % len;
    const right = (center + 1) % len;
    cardEls[0].src = heroCardImages[left];
    cardEls[1].src = heroCardImages[center];
    cardEls[2].src = heroCardImages[right];

    // small re-trigger of fade so the swap feels intentional
    cardEls.forEach(img => {
      img.style.opacity = '0';
      requestAnimationFrame(() => {
        img.style.transition = 'opacity 0.5s';
        img.style.opacity = '';
      });
    });

    updatePhoneClass();
  };

  updatePhoneClass();

  document.getElementById('prevCard').addEventListener('click', () => {
    center = (center - 1 + heroCardImages.length) % heroCardImages.length;
    setCards();
  });
  document.getElementById('nextCard').addEventListener('click', () => {
    center = (center + 1) % heroCardImages.length;
    setCards();
  });

  // auto-advance every 7 seconds
  let auto = setInterval(() => {
    center = (center + 1) % heroCardImages.length;
    setCards();
  }, 7000);
  document.querySelector('.hero__cards').addEventListener('mouseenter', () => clearInterval(auto));

  // ---------- countdown to July 3, 2026, 6:00 PM EDT ----------
  const TARGET = new Date('2026-07-03T18:00:00-04:00').getTime();
  const $d = document.getElementById('cdDays');
  const $h = document.getElementById('cdHours');
  const $m = document.getElementById('cdMins');
  const $s = document.getElementById('cdSecs');

  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');
  const tick = () => {
    const now = Date.now();
    let diff = Math.max(0, TARGET - now);
    const days = Math.floor(diff / 86400000); diff -= days * 86400000;
    const hrs  = Math.floor(diff / 3600000);  diff -= hrs * 3600000;
    const mins = Math.floor(diff / 60000);    diff -= mins * 60000;
    const secs = Math.floor(diff / 1000);
    if ($d) $d.textContent = pad(days);
    if ($h) $h.textContent = pad(hrs);
    if ($m) $m.textContent = pad(mins);
    if ($s) $s.textContent = pad(secs);
  };
  tick();
  setInterval(tick, 1000);

  // ---------- cursor glow follow ----------
  const glow = document.getElementById('cursorGlow');
  if (glow && window.matchMedia('(hover: hover)').matches) {
    let tx = 0, ty = 0, gx = 0, gy = 0;
    document.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
    const animate = () => {
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%, -50%)`;
      requestAnimationFrame(animate);
    };
    animate();
  } else if (glow) {
    glow.style.display = 'none';
  }

  // ---------- mobile burger toggle ----------
  const burger = document.getElementById('navBurger');
  const links = document.querySelector('.nav__links');
  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = links.style.display === 'flex';
      if (open) {
        links.style.display = '';
      } else {
        links.style.display = 'flex';
        links.style.position = 'absolute';
        links.style.top = '100%';
        links.style.left = '0';
        links.style.right = '0';
        links.style.flexDirection = 'column';
        links.style.background = 'rgba(5,5,5,0.98)';
        links.style.padding = '1.5rem';
        links.style.borderBottom = '1px solid var(--line)';
      }
    });
    links.addEventListener('click', (e) => {
      if (e.target.matches('.nav__link') && window.innerWidth <= 980) {
        links.style.display = '';
      }
    });
  }

  // ---------- subtle parallax on hero pulse ----------
  const heroPulse = document.querySelector('.hero__bg-pulse');
  if (heroPulse && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      heroPulse.style.marginLeft = `${x}px`;
      heroPulse.style.marginTop = `${y}px`;
    });
  }

  // ---------- random glitch on logo every 6-12s ----------
  const logo = document.querySelector('.nav__logo');
  if (logo) {
    const triggerGlitch = () => {
      logo.dispatchEvent(new MouseEvent('mouseenter'));
      logo.classList.add('hover');
      setTimeout(() => logo.classList.remove('hover'), 600);
      setTimeout(triggerGlitch, 6000 + Math.random() * 6000);
    };
    setTimeout(triggerGlitch, 4000);
  }

});
