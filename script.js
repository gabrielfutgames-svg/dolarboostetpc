// Scroll com "peso" — desacelera aos poucos em vez de parar seco,
  // rolando sozinho por cerca de 1s após o usuário soltar o mouse/trackpad
  if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
      duration: 1.2,                 // quanto maior, mais "pesado" o scroll fica
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  } else {
    console.warn('Lenis não carregou (CDN indisponível) — site segue funcionando com scroll normal.');
  }

  // Menu mobile
  const burger = document.getElementById('burger');
  const navLinks = document.querySelector('.nav-links');
  burger.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    navLinks.style.display = open ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '64px';
    navLinks.style.right = '24px';
    navLinks.style.background = '#14171C';
    navLinks.style.border = '1px solid #262B33';
    navLinks.style.borderRadius = '8px';
    navLinks.style.padding = '16px 20px';
    navLinks.style.gap = '14px';
  });

  // Monta a trilha de elo dinamicamente (altura + rótulo)
  document.querySelectorAll('#ladder .rung').forEach(r => {
    r.style.height = r.dataset.h + 'px';
    const lbl = document.createElement('span');
    lbl.className = 'tick-label';
    lbl.textContent = r.dataset.r;
    r.appendChild(lbl);
  });

  // Fade in + scroll reveal (mesmo efeito usado no site de referência: opacidade + leve
  // deslocamento vertical, com atraso escalonado entre elementos do mesmo grupo)
  const revealGroups = [
    document.querySelectorAll('.hero .eyebrow, .hero h1, .hero .lead, .hero-actions, .trust-row'),
    document.querySelectorAll('.about .eyebrow, .about h2, .about p'),
    document.querySelectorAll('.stat'),
    document.querySelectorAll('.step'),
    document.querySelectorAll('.plan'),
    [document.querySelector('.calc-box')],
    document.querySelectorAll('.testi-card'),
    document.querySelectorAll('.social-card'),
    [document.querySelector('.final-cta h2'), document.querySelector('.final-cta p'), document.querySelector('.final-actions')]
  ];

  revealGroups.forEach(group => {
    group.forEach((el, i) => {
      if (!el) return;
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', (i * 0.09) + 's');
    });
  });

  // O ladder-card usa .fade-only (só opacidade) porque o transform dele já é
  // controlado pelo parallax do scroll logo abaixo — evita os dois efeitos brigarem.
  const ladderCard = document.querySelector('.ladder-card');
  if (ladderCard) ladderCard.classList.add('fade-only');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .fade-only').forEach(el => io.observe(el));

  // Parallax sutil no card da trilha de elo, acompanhando o scroll
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ladderCard || ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const offset = window.scrollY;
      ladderCard.style.transform = `translateY(${Math.min(offset * 0.06, 40)}px)`;
      ticking = false;
    });
  });