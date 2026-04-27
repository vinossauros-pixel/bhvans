(() => {
  const isTouch = matchMedia('(hover: none), (pointer: coarse)').matches;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============ INTRO OVERLAY ============ */
  const intro = document.getElementById('intro');
  if (intro) {
    document.body.classList.add('intro-active');
    const closeIntro = () => {
      intro.classList.add('is-leaving');
      document.body.classList.remove('intro-active');
      setTimeout(() => intro.classList.add('is-gone'), 800);
    };
    if (reduceMotion) {
      closeIntro();
    } else {
      setTimeout(closeIntro, 2700);
      intro.addEventListener('click', closeIntro);
    }
  }

  const WHATS_NUMERO = '5531994007080';

  const VEICULOS = [
    {
      brand: 'Mitsubishi',
      model: 'Lancer do Tio Bueno',
      tag: 'Lenda da família, agora na vitrine',
      img: 'vans/hiace-sport.png',
      ano: '2024/2024', km: '6.800', valor: 'R$ 519.000',
      specs: ['2024', '6.800 km', 'Diesel', 'Aerokit + rodas esportivas']
    },
    {
      brand: 'Toyota',
      model: 'Van A Nata Club',
      tag: 'Acesso exclusivo à nata sobre rodas',
      img: 'vans/hiace-gift.png',
      ano: '2024/2024', km: '0', valor: 'R$ 449.000',
      specs: ['2024', '0 km', 'Diesel', 'Edição clube']
    },
    {
      brand: 'Toyota',
      model: 'Van Scooby Doo',
      tag: 'A Máquina do Mistério, agora em Belo Horizonte',
      img: 'vans/hiace-misterio.png',
      ano: '2024/2024', km: '3.400', valor: 'R$ 479.000',
      specs: ['2024', '3.400 km', 'Diesel', 'Wrap temático']
    },
    {
      brand: 'Toyota',
      model: 'Van Mutt Cutts',
      tag: 'A van de Debi & Lóide, igualzinha do filme',
      img: 'vans/hiace-mutt.png',
      ano: '2024/2024', km: '1.200', valor: 'Sob consulta',
      specs: ['2024', 'Showcar', 'Wrap em pelúcia', 'Não para venda']
    },
    {
      brand: 'Toyota',
      model: 'Van Twisted Metal',
      tag: 'Sweet Tooth te dá um sorriso na estrada',
      img: 'vans/hiace-show.png',
      ano: '2024/2024', km: '120', valor: 'Sob consulta',
      specs: ['2024', 'Showcar', 'Edição Palhaço', 'Não para venda']
    },
  ];

  document.getElementById('ano').textContent = new Date().getFullYear();

  /* ============ CURSOR SUTIL (dot + ring com lerp) ============ */
  if (!isTouch && !reduceMotion) {
    const dot  = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (dot && ring) {
      let mx = window.innerWidth / 2, my = window.innerHeight / 2;
      let rx = mx, ry = my;
      let visible = false;

      const setPos = (el, x, y) => { el.style.transform = `translate3d(${x}px, ${y}px, 0)`; };
      setPos(dot, mx, my);
      setPos(ring, rx, ry);

      document.addEventListener('mousemove', (e) => {
        mx = e.clientX; my = e.clientY;
        setPos(dot, mx, my);
        if (!visible) {
          dot.classList.add('is-visible');
          ring.classList.add('is-visible');
          visible = true;
        }
      });

      document.addEventListener('mouseleave', () => {
        dot.classList.remove('is-visible');
        ring.classList.remove('is-visible');
        visible = false;
      });

      document.addEventListener('mousedown', () => {
        dot.classList.add('is-click');
        ring.classList.add('is-click');
      });
      document.addEventListener('mouseup', () => {
        dot.classList.remove('is-click');
        ring.classList.remove('is-click');
      });

      const hoverables = 'a, button, select, input, textarea, label, [data-cursor="hover"]';
      document.addEventListener('mouseover', (e) => {
        if (e.target.closest(hoverables)) {
          dot.classList.add('is-hover');
          ring.classList.add('is-hover');
        }
      });
      document.addEventListener('mouseout', (e) => {
        if (e.target.closest(hoverables)) {
          dot.classList.remove('is-hover');
          ring.classList.remove('is-hover');
        }
      });

      function loop() {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        setPos(ring, rx, ry);
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    }
  }

  /* ============ HERO TILT 3D (sutil) ============ */
  const stage = document.querySelector('.hero__stage');
  const carEl = document.querySelector('.hero__car');
  const haloL = document.querySelector('.hero__halo--left');
  const haloR = document.querySelector('.hero__halo--right');
  if (stage && carEl && !reduceMotion) {
    let raf = 0, tx = 0, ty = 0;
    stage.addEventListener('mousemove', (e) => {
      const r = stage.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width  - 0.5;
      ty = (e.clientY - r.top)  / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(applyTilt);
    });
    function applyTilt() {
      raf = 0;
      carEl.style.transform = `perspective(1400px) rotateY(${tx * 4}deg) rotateX(${-ty * 2}deg) translateZ(8px)`;
      if (haloL) haloL.style.transform = `translate(${tx *  18}px, ${ty *  18}px)`;
      if (haloR) haloR.style.transform = `translate(${tx * -18}px, ${ty * -18}px)`;
    }
    stage.addEventListener('mouseleave', () => {
      carEl.style.transform = '';
      if (haloL) haloL.style.transform = '';
      if (haloR) haloR.style.transform = '';
    });
  }

  /* ============ CONTADORES ============ */
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      const dur = 1600;
      const t0 = performance.now();
      function step(t) {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      counterIO.unobserve(el);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

  /* ============ SCROLL PARALLAX ============ */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (carEl && y < window.innerHeight) {
        carEl.style.opacity = Math.max(0, 1 - y / 700);
      }
      ticking = false;
    });
  });

  /* ============ HERO CAROUSEL ============ */
  const dotsWrap = document.getElementById('hero-dots');
  const imgA = document.getElementById('hero-img-a');
  const imgB = document.getElementById('hero-img-b');
  const heroBrand = document.querySelector('.hero__brand');
  const heroTitle = document.querySelector('.hero__title');
  const heroTag   = document.querySelector('.hero__tag');
  const heroInfo  = document.getElementById('hero-info');
  const heroTextWrap = document.getElementById('hero-textwrap');
  const heroCurrent  = document.getElementById('hero-current');
  const heroTotal    = document.getElementById('hero-total');

  const AUTOPLAY_MS = 6000;
  let heroIdx = 0;
  let activeSlot = 'a';
  let isAnimating = false;
  let auto = null;
  let dots = [];

  if (dotsWrap) {
    dotsWrap.innerHTML = VEICULOS.map((_, i) =>
      `<button data-i="${i}" aria-label="Veículo ${i + 1}"${i === 0 ? ' class="active"' : ''}><i></i></button>`
    ).join('');
    dots = [...dotsWrap.querySelectorAll('button')];
    dots.forEach(d => d.addEventListener('click', () => {
      const i = +d.dataset.i;
      if (i === heroIdx) return;
      resetAuto();
      goTo(i, i > heroIdx ? 1 : -1);
    }));
  }
  if (heroTotal) heroTotal.textContent = String(VEICULOS.length).padStart(2, '0');

  VEICULOS.forEach(v => { const im = new Image(); im.src = v.img; });

  function applyVeiculo(v, isInitial = false) {
    if (heroBrand) heroBrand.textContent = v.brand.toUpperCase();
    if (heroTitle) heroTitle.textContent = v.model;
    if (heroTag)   heroTag.textContent   = v.tag;
    if (heroInfo) {
      heroInfo.innerHTML = `
        <div><span>Ano</span><strong>${v.ano}</strong></div>
        <div><span>Km</span><strong>${v.km}</strong></div>
        <div class="hero__info-price"><span>Valor</span><strong>${v.valor}</strong></div>
      `;
    }
    if (!isInitial && heroTextWrap) {
      [...heroTextWrap.children].forEach(el => {
        el.style.animation = 'none';
        // force reflow para reiniciar animação
        void el.offsetWidth;
        el.style.animation = '';
      });
    }
  }

  function updatePager(i) {
    dots.forEach((d, idx) => {
      d.classList.toggle('active', idx === i);
      d.classList.toggle('is-done', idx < i);
    });
    if (heroCurrent) heroCurrent.textContent = String(i + 1).padStart(2, '0');
  }

  function goTo(i, dir = 1) {
    if (isAnimating || i === heroIdx) return;
    isAnimating = true;
    const v = VEICULOS[i];
    const current = activeSlot === 'a' ? imgA : imgB;
    const next    = activeSlot === 'a' ? imgB : imgA;

    next.src = v.img;
    next.alt = `${v.brand} ${v.model}`;
    next.classList.remove('is-current', 'is-leaving', 'is-leaving-back', 'is-entering-back');
    if (dir === -1) next.classList.add('is-entering-back');
    void next.offsetWidth;
    next.classList.remove('is-entering-back');
    next.classList.add('is-current');
    current.classList.remove('is-current');
    current.classList.add(dir === -1 ? 'is-leaving-back' : 'is-leaving');

    if (heroTextWrap) {
      heroTextWrap.classList.add('is-swapping');
      setTimeout(() => {
        applyVeiculo(v);
        heroTextWrap.classList.remove('is-swapping');
      }, 220);
    } else {
      applyVeiculo(v);
    }

    updatePager(i);
    heroIdx = i;
    activeSlot = activeSlot === 'a' ? 'b' : 'a';
    setTimeout(() => { isAnimating = false; }, 900);
  }

  if (imgA && VEICULOS[0]) {
    imgA.src = VEICULOS[0].img;
    imgA.alt = `${VEICULOS[0].brand} ${VEICULOS[0].model}`;
    applyVeiculo(VEICULOS[0], true);
    updatePager(0);
  }

  function heroPrev() {
    resetAuto();
    goTo((heroIdx - 1 + VEICULOS.length) % VEICULOS.length, -1);
  }
  function heroNext() {
    resetAuto();
    goTo((heroIdx + 1) % VEICULOS.length, 1);
  }
  document.getElementById('hero-prev')?.addEventListener('click', heroPrev);
  document.getElementById('hero-next')?.addEventListener('click', heroNext);

  // Teclado: setas ← / → controlam o carrossel quando o foco não está em campo de texto
  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (['input', 'textarea', 'select'].includes(tag) || e.target.isContentEditable) return;
    if (e.key === 'ArrowLeft')  { e.preventDefault(); heroPrev(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); heroNext(); }
  });

  // drag/swipe
  const dragTarget = document.getElementById('hero-car');
  let dragX0 = null;
  function dragStart(e) { dragX0 = (e.touches ? e.touches[0].clientX : e.clientX); }
  function dragEnd(e) {
    if (dragX0 == null) return;
    const x1 = (e.changedTouches ? e.changedTouches[0].clientX : e.clientX);
    const dx = x1 - dragX0;
    if (Math.abs(dx) > 40) {
      resetAuto();
      if (dx < 0) goTo((heroIdx + 1) % VEICULOS.length, 1);
      else        goTo((heroIdx - 1 + VEICULOS.length) % VEICULOS.length, -1);
    }
    dragX0 = null;
  }
  dragTarget?.addEventListener('mousedown', dragStart);
  dragTarget?.addEventListener('mouseup', dragEnd);
  dragTarget?.addEventListener('touchstart', dragStart, { passive: true });
  dragTarget?.addEventListener('touchend', dragEnd);

  function startAuto() {
    if (reduceMotion) return;
    auto = setInterval(() => goTo((heroIdx + 1) % VEICULOS.length, 1), AUTOPLAY_MS);
  }
  function resetAuto() { clearInterval(auto); startAuto(); }
  startAuto();
  document.querySelector('.hero')?.addEventListener('mouseenter', () => clearInterval(auto));
  document.querySelector('.hero')?.addEventListener('mouseleave', startAuto);

  /* ============ VITRINE (gerada via JS) ============ */
  const vitrineGrid = document.getElementById('vitrine-grid');
  if (vitrineGrid) {
    vitrineGrid.innerHTML = VEICULOS.map(v => `
      <article class="card">
        <div class="card__img" style="background-image:url('${v.img}')"></div>
        <div class="card__body">
          <p class="card__brand">${v.brand}</p>
          <h3>${v.model}</h3>
          <ul class="card__specs">
            ${v.specs.map(s => `<li>${s}</li>`).join('')}
          </ul>
          <div class="card__foot">
            <span class="card__price">${v.valor}</span>
            <a href="#contato" class="card__link">Conheça →</a>
          </div>
        </div>
      </article>
    `).join('');
  }

  /* ============ HERO SEARCH TABS ============ */
  const tabsBar = document.querySelector('.hero__search-tabs');
  const heroSearchForm = document.querySelector('.hero__search');
  const heroSubmitBtn = heroSearchForm?.querySelector('button[type=submit]');
  const TAB_LABELS = { comprar: 'BUSCAR', avaliar: 'AVALIAR', frota: 'PROPOSTA' };
  if (tabsBar && heroSearchForm) {
    tabsBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.hero__tab');
      if (!btn) return;
      tabsBar.querySelectorAll('.hero__tab').forEach(t => {
        t.classList.toggle('is-active', t === btn);
        t.setAttribute('aria-selected', t === btn ? 'true' : 'false');
      });
      const mode = btn.dataset.tab;
      heroSearchForm.dataset.mode = mode;
      if (heroSubmitBtn) heroSubmitBtn.textContent = TAB_LABELS[mode] || 'BUSCAR';
    });
  }

  /* ============ NAV BURGER ============ */
  const burger = document.getElementById('burger');
  burger?.addEventListener('click', () => {
    document.body.classList.toggle('nav-open');
  });
  document.querySelectorAll('.nav__links a').forEach(a => {
    a.addEventListener('click', () => document.body.classList.remove('nav-open'));
  });

  /* ============ SCROLLED NAV (sombra discreta) ============ */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ============ WHATSAPP HANDOFF ============ */
  function abrirWhats(form) {
    let msg = 'Olá! Tenho interesse em uma van.';
    if (form && form.elements) {
      const get = (n) => form.elements.namedItem(n)?.value?.trim();
      const nome = get('nome');
      if (nome) msg = `Olá, sou ${nome} e tenho interesse em uma van.`;
      const marca   = get('marca');
      const modelo  = get('modelo');
      const uso     = get('uso');
      const ano     = get('ano');
      const preco   = get('preco');
      const email   = get('email');
      const tel     = get('whatsapp');
      const txt     = get('mensagem');
      const ignorar = (v) => !v || /^(Selecione|Todas as marcas|Qualquer uso)$/i.test(v);
      if (!ignorar(marca))  msg += `\nMarca: ${marca}`;
      if (!ignorar(modelo)) msg += `\nModelo: ${modelo}`;
      if (!ignorar(uso))    msg += `\nFinalidade: ${uso}`;
      if (ano)              msg += `\nAno mínimo: ${ano}`;
      if (preco)            msg += `\nFaixa de preço: ${preco}`;
      if (tel)              msg += `\nTelefone: ${tel}`;
      if (email)            msg += `\nE-mail: ${email}`;
      if (txt)              msg += `\nMensagem: ${txt}`;
    }
    window.open(`https://wa.me/${WHATS_NUMERO}?text=${encodeURIComponent(msg)}`, '_blank');
  }
  window.abrirWhats = abrirWhats;

  /* ============ REVEAL ON SCROLL ============ */
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        reveal.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  const observe = (el) => {
    el.classList.add('reveal');
    reveal.observe(el);
  };
  document.querySelectorAll('.exp__item, .section__head, .sobre__copy, .contato__copy, .contato__form, .busca__copy, .busca__form').forEach(observe);
  // cards são gerados, então pegamos só agora:
  document.querySelectorAll('.vitrine__grid .card').forEach((el, i) => {
    el.style.setProperty('--reveal-delay', `${i * 70}ms`);
    observe(el);
  });
})();
