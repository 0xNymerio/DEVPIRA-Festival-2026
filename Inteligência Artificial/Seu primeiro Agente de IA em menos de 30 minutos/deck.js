/* Deck: palco 16:9 escalado, navegação por teclado/clicker, tema claro/escuro,
   cronômetro da demo ao vivo e uma cena GSAP por slide (data-scene). */
(() => {
  gsap.registerPlugin(DrawSVGPlugin, SplitText, MotionPathPlugin);

  const root = document.documentElement;
  const stage = document.getElementById('stage');
  const allSlides = [...stage.querySelectorAll('.slide')];
  const mainSlides = allSlides.filter((s) => !s.hasAttribute('data-reserve'));
  const counter = document.getElementById('counter');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const config = window.DECK_CONFIG || {};
  const pad = (n) => String(n).padStart(2, '0');

  /* ---------- Escala do palco ---------- */
  function fit() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.setProperty('--scale', s);
  }
  addEventListener('resize', fit);
  fit();

  /* ---------- Tema (T) ---------- */
  const THEME_KEY = 'devpira-agente-theme';
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch (e) { /* sem storage: fica no escuro */ }

  function toggleTheme() {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem(THEME_KEY, root.dataset.theme); } catch (e) {}
  }

  /* ---------- Cronômetro da demo (S, 0, 1–5) ---------- */
  const timer = {
    total: 30 * 60,
    left: 30 * 60,
    running: false,
    last: 0,
    el: document.getElementById('timer'),
    render() {
      const over = this.left < 0;
      const t = Math.abs(Math.ceil(this.left));
      this.el.textContent = `${over ? '+' : ''}${pad(Math.floor(t / 60))}:${pad(t % 60)}`;
      this.el.classList.toggle('is-running', this.running && !over);
      this.el.classList.toggle('is-over', over);
    },
    tick() {
      if (!timer.running) return;
      const now = performance.now();
      timer.left -= (now - timer.last) / 1000;
      timer.last = now;
      timer.render();
    },
    toggle() {
      this.running = !this.running;
      this.last = performance.now();
      this.render();
    },
    reset() {
      this.running = false;
      this.left = this.total;
      this.render();
    },
  };
  gsap.ticker.add(timer.tick);
  timer.render();

  const checks = [...document.querySelectorAll('#checks li')];
  function toggleCheck(n) {
    const li = checks[n - 1];
    if (!li) return;
    li.classList.toggle('is-done');
    if (!reduceMotion) gsap.fromTo(li, { scale: 0.92 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
  }

  /* ---------- Vídeos ---------- */
  const videoOf = (slide) => (slide ? slide.querySelector('video') : null);

  /* ---------- QR codes (gerados localmente, sem internet) ---------- */
  function qrSvg(url) {
    const qr = qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    return qr.createSvgTag({ cellSize: 8, margin: 0, scalable: true });
  }
  document.querySelectorAll('[data-qr]').forEach((box) => { box.innerHTML = qrSvg(box.dataset.qr); });

  (function buildChatQr() {
    const box = document.getElementById('chat-qr');
    const link = document.getElementById('chat-qr-link');
    if (!config.chatUrl) {
      box.classList.add('is-empty');
      box.textContent = 'Defina chatUrl no DECK_CONFIG do index.html para gerar o QR do chat.';
      return;
    }
    box.innerHTML = qrSvg(config.chatUrl);
    link.textContent = config.chatUrl.replace(/^https?:\/\//, '');
    document.getElementById('chat-user').textContent = config.chatUser || '';
    document.getElementById('chat-pass').textContent = config.chatPass || '';
    if (!config.chatUser && !config.chatPass) document.getElementById('chat-login').hidden = true;
  })();

  /* ---------- Cenas ---------- */
  // Entrada padrão: cada [data-a] sobe em sequência, na ordem do documento.
  function enter(el, tl) {
    const items = [...el.querySelectorAll('[data-a]')].filter((n) => !n.closest('svg'));
    tl.from(items, { y: 32, autoAlpha: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out' }, 0);
    return tl;
  }
  // Títulos grandes entram por palavra, com máscara.
  function splitTitle(target, tl, at = 0) {
    if (!target) return;
    const split = SplitText.create(target, { type: 'words', mask: 'words' });
    tl.from(split.words, { yPercent: 115, duration: 0.9, ease: 'power4.out', stagger: 0.04 }, at);
  }
  const timeline = () => gsap.timeline({ defaults: { duration: 0.8, ease: 'power3.out' } });

  const scenes = {
    cover(el) {
      const q = (s) => el.querySelectorAll(s);
      const tl = timeline();
      tl.from(q('[data-a="top"]'), { y: -24, autoAlpha: 0, stagger: 0.1 });
      splitTitle(el.querySelector('.cover__title'), tl, 0.15);
      tl.from(q('[data-a="lede"]'), { y: 24, autoAlpha: 0 }, 0.9)

        // o workflow se monta: nós principais, fios, sub-nós
        .addLabel('flow', 1.1)
        .from('#n-chat, #n-agent, #n-out', {
          scale: 0.6, autoAlpha: 0, transformOrigin: '50% 50%', stagger: 0.14, ease: 'back.out(1.7)', duration: 0.6,
        }, 'flow')
        .fromTo('#wire-in, #wire-out', { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.5, stagger: 0.2, ease: 'power2.inOut' }, 'flow+=0.25')
        .from('#wire-model, #wire-mem, #wire-tool', { autoAlpha: 0, duration: 0.3, stagger: 0.08 }, 'flow+=0.5')
        .from('.node--sub', {
          scale: 0, autoAlpha: 0, transformOrigin: '50% 50%', stagger: 0.1, ease: 'back.out(2)', duration: 0.5,
        }, 'flow+=0.6')

        // palestrante
        .fromTo(q('[data-a="photo"] .photo'),
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut' }, 'flow+=0.2')
        .from(q('[data-a="badge"]'), { scale: 0, rotation: -30, autoAlpha: 0, ease: 'back.out(2.2)', duration: 0.6 }, '>-0.2')
        .from(q('[data-a="speaker"] p'), { x: 28, autoAlpha: 0, stagger: 0.1 }, '<');

      // o agente "roda": mensagem -> agente -> ferramenta Agenda -> agente -> resposta
      const pulse = '#pulse';
      const loop = gsap.timeline({ repeat: -1, repeatDelay: 1.6, paused: true, defaults: { ease: 'power1.inOut' } });
      loop.set(pulse, { autoAlpha: 1 })
        .to(pulse, { motionPath: { path: '#wire-in' }, duration: 0.7 })
        .set(pulse, { autoAlpha: 0 })
        .to('#hl-agent', { opacity: 1, duration: 0.2 }, '<')
        .set(pulse, { autoAlpha: 1 }, '+=0.25')
        .to(pulse, { motionPath: { path: '#wire-tool' }, duration: 0.45 })
        .to('#hl-tool', { opacity: 1, duration: 0.15 })
        .to('#hl-tool', { opacity: 0, duration: 0.35 }, '+=0.25')
        .to(pulse, { motionPath: { path: '#wire-tool', start: 1, end: 0 }, duration: 0.45 }, '<')
        .set(pulse, { autoAlpha: 0 })
        .set(pulse, { autoAlpha: 1 }, '+=0.3')
        .to('#hl-agent', { opacity: 0, duration: 0.3 }, '<')
        .to(pulse, { motionPath: { path: '#wire-out' }, duration: 0.6 })
        .set(pulse, { autoAlpha: 0 })
        .to('#hl-out', { opacity: 1, duration: 0.15 }, '<')
        .to('#hl-out', { opacity: 0, duration: 0.6 }, '+=0.4');

      tl.add(() => loop.play(), '+=0.3');
    },

    problem(el) {
      const tl = timeline();
      splitTitle(el.querySelector('.h2'), tl);
      tl.from(el.querySelector('.problem__lead'), { y: 24, autoAlpha: 0 }, 0.6)
        .from(el.querySelectorAll('.pains span'), { x: -40, autoAlpha: 0, stagger: 0.1 }, 0.75)
        // cada item do "caminho de sempre" é riscado
        .to(el.querySelectorAll('.pains .strike'), { scaleX: 1, duration: 0.35, stagger: 0.16, ease: 'power2.in' }, '+=0.3')
        .to(el.querySelectorAll('.pains span'), { opacity: 0.4, duration: 0.3, stagger: 0.16 }, '<0.2')
        .from(el.querySelector('.problem__verdict'), { yPercent: 40, autoAlpha: 0, duration: 0.8, ease: 'back.out(1.4)' }, '-=0.1');
    },

    solution(el) {
      const tl = timeline();
      tl.fromTo(el.querySelector('.solution__mark'),
        { clipPath: 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power4.inOut' }, 0)
        .from(el.querySelector('.n8n-logo__icon'), { scale: 0, rotation: -90, transformOrigin: '50% 50%', duration: 0.9, ease: 'back.out(1.6)' }, 0.5)
        .from(el.querySelector('.n8n-logo__text'), { x: -40, autoAlpha: 0, duration: 0.7 }, 0.8);
      splitTitle(el.querySelector('.h2'), tl, 0.3);
      tl.from(el.querySelectorAll('.facts > div'), { y: 32, autoAlpha: 0, stagger: 0.12 }, 0.9);
    },

    about(el) {
      const tl = timeline();
      tl.fromTo(el.querySelector('.about__photo'),
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.inOut' }, 0)
        .from(el.querySelector('.about__photo img'), { scale: 1.25, duration: 1.6, ease: 'power3.out' }, 0);
      splitTitle(el.querySelector('.about__name'), tl, 0.35);
      tl.from(el.querySelectorAll('.about__role, .about__bio, .about__cert, .about__link'), { y: 28, autoAlpha: 0, stagger: 0.1 }, 0.8)
        .from(el.querySelector('.about__cert img'), { rotation: -25, scale: 0.4, duration: 0.7, ease: 'back.out(2)' }, '<0.2');
    },

    llm(el) {
      const tl = timeline();
      splitTitle(el.querySelector('.h2'), tl);
      const [llm, agent] = el.querySelectorAll('.lane');
      const pipe = (lane, at) => {
        tl.from(lane.querySelectorAll('.lane__pipe span, .lane__pipe b'), { autoAlpha: 0, y: 12, stagger: 0.25, duration: 0.4 }, at)
          .from(lane.querySelectorAll('.lane__pipe i'), { scaleX: 0, stagger: 0.25, duration: 0.3, ease: 'power2.inOut' }, `${at}+=0.2`);
      };
      tl.from(el.querySelector('.llm__ask'), { y: 20, autoAlpha: 0 }, 0.5)
        .from([llm, agent], { y: 40, autoAlpha: 0, stagger: 0.12 }, 0.7);
      // LLM: pedido -> texto. Só isso.
      pipe(llm, 1.2);
      tl.from(llm.querySelector('.lane__out'), { autoAlpha: 0, y: 16 }, 2)
        .from(llm.querySelector('.lane__verdict'), { autoAlpha: 0, x: -20 }, 2.5);
      // Agente: pedido -> ações executadas, uma a uma
      pipe(agent, 3);
      tl.from(agent.querySelectorAll('.actions li'), { autoAlpha: 0, x: -24, stagger: 0.45 }, 3.8)
        .from(agent.querySelector('.lane__verdict'), { autoAlpha: 0, scale: 0.8, transformOrigin: '0% 50%', ease: 'back.out(2.5)' }, '+=0.2');
    },

    agent(el) {
      const tl = timeline();
      splitTitle(el.querySelector('.h2'), tl);
      tl.from(el.querySelectorAll('.parts > div'), { x: -32, autoAlpha: 0, stagger: 0.12 }, 0.5)
        .fromTo('#loop-ring', { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.2, ease: 'power2.inOut' }, 0.3)
        .from(el.querySelectorAll('[data-stop]'), { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%', stagger: 0.15, ease: 'back.out(2)', duration: 0.5 }, 0.9)
        .from(el.querySelectorAll('.loop__center'), { autoAlpha: 0, y: 16, stagger: 0.1 }, 1.2);

      // o ponto percorre o loop e acende cada etapa ao passar
      const stops = [...el.querySelectorAll('[data-stop]')];
      const loop = gsap.timeline({ repeat: -1, paused: true });
      loop.to('#loop-dot', { motionPath: { path: '#loop-path' }, duration: 6, ease: 'none' }, 0);
      stops.forEach((s, i) => {
        loop.add(() => { stops.forEach((x) => x.classList.remove('is-lit')); s.classList.add('is-lit'); }, i * 1.5);
      });
      tl.add(() => loop.play(), '+=0.2');
    },

    spectrum(el) {
      const tl = timeline();
      splitTitle(el.querySelector('.h2'), tl);
      const stops = [...el.querySelectorAll('[data-stop]')];
      tl.from(stops, { y: 32, autoAlpha: 0, stagger: 0.12 }, 0.4)
        // a barra vai do Chat até o Agente
        .to(el.querySelector('.track__fill'), { scaleX: 1, duration: 1.6, ease: 'power2.inOut' }, '+=0.2');
      stops.forEach((s, i) => tl.add(() => s.classList.add('is-lit'), `<${i * 0.75}`));
      tl.from(el.querySelector('.is-here'), { scale: 1.08, duration: 0.5, ease: 'back.out(3)', transformOrigin: '0% 50%' }, '>')
        .from(el.querySelector('.spectrum__verdict'), { y: 32, autoAlpha: 0 }, '+=0.2');
    },

    build(el) {
      const tl = timeline();
      splitTitle(el.querySelector('.h2'), tl);
      tl.from(el.querySelectorAll('.steps li'), { x: -32, autoAlpha: 0, stagger: 0.1 }, 0.5)
        .from(el.querySelector('.chat'), { x: 60, autoAlpha: 0, duration: 0.8 }, 0.3)
        .from(el.querySelector('.bubble--me'), { y: 20, scale: 0.9, autoAlpha: 0, transformOrigin: '100% 100%', ease: 'back.out(2)' }, 1)
        .from(el.querySelector('.chat__tool'), { autoAlpha: 0, x: -16 }, '+=0.3')
        .to(el.querySelector('.chat__tool svg'), { rotation: 360, duration: 0.8, ease: 'power2.inOut', transformOrigin: '50% 50%' }, '<')
        .from(el.querySelector('.bubble--bot'), { y: 20, scale: 0.9, autoAlpha: 0, transformOrigin: '0% 100%', ease: 'back.out(2)' }, '+=0.4');
    },

    live(el) {
      const tl = timeline();
      enter(el, tl);
      tl.from('#timer', { scale: 0.7, duration: 1, ease: 'expo.out' }, 0.2);
    },

    video(el) {
      gsap.from(el.querySelector('.video__frame'), { y: 40, autoAlpha: 0, duration: 0.7, ease: 'power3.out' });
    },

    try(el) {
      const tl = timeline();
      splitTitle(el.querySelector('.h2'), tl);
      tl.from(el.querySelectorAll('.ideas li'), { y: 24, autoAlpha: 0, stagger: 0.12 }, 0.5)
        .from(el.querySelector('.qr'), { scale: 0.85, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.6)' }, 0.3);
    },

    end(el) {
      const tl = timeline();
      splitTitle(el.querySelector('.end__title'), tl);
      tl.from(el.querySelectorAll('.end__lead, .downloads .dl, .end__me'), { y: 28, autoAlpha: 0, stagger: 0.1 }, 0.5)
        .from(el.querySelector('.end__nps'), { scale: 0.85, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.6)' }, 0.3);
    },
  };

  /* ---------- Navegação ---------- */
  let current = null;   // slide visível
  let ctx = null;       // contexto GSAP da cena atual
  let returnTo = null;  // de onde viemos ao abrir o vídeo (V)

  function activate(el) {
    if (el === current) return;
    if (ctx) { ctx.revert(); ctx = null; }
    if (current) {
      current.classList.remove('is-active');
      current.querySelectorAll('.is-lit').forEach((n) => n.classList.remove('is-lit'));
    }
    const leaving = videoOf(current);
    if (leaving) leaving.pause();

    el.classList.add('is-active');
    current = el;

    const pos = mainSlides.indexOf(el);
    stage.classList.toggle('is-cover', pos === 0);
    counter.textContent = pos >= 0 ? `${pad(pos + 1)} / ${pad(mainSlides.length)}` : 'Plano B';
    history.replaceState(null, '', `#/${allSlides.indexOf(el) + 1}`);

    const scene = scenes[el.dataset.scene];
    if (scene && !reduceMotion) ctx = gsap.context(() => scene(el), el);
  }

  function step(delta) {
    let pos = mainSlides.indexOf(current);
    if (pos < 0) { // estava no vídeo: volta para a sequência
      pos = mainSlides.indexOf(returnTo || mainSlides[0]);
      if (delta < 0) delta = 0;
    }
    const next = Math.max(0, Math.min(mainSlides.length - 1, pos + delta));
    activate(mainSlides[next]);
  }

  // V: atalho do plano B. Pula para o primeiro vídeo e, apertando de novo, volta.
  function toggleVideo() {
    const planB = allSlides.find((s) => s.hasAttribute('data-plan-b'));
    if (current.dataset.scene === 'video' && returnTo) { activate(returnTo); returnTo = null; return; }
    returnTo = current;
    activate(planB);
  }

  function replay() {
    const el = current;
    current = null;
    el.classList.remove('is-active');
    activate(el);
  }

  function fromHash() {
    const n = parseInt((location.hash.match(/\d+/) || ['1'])[0], 10);
    activate(allSlides[Math.max(0, Math.min(allSlides.length - 1, n - 1))]);
  }

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key.toLowerCase();
    const video = videoOf(current);

    if (video && (key === ' ' || key === 'k')) {
      e.preventDefault();
      if (video.paused) video.play().catch(() => {}); else video.pause();
      return;
    }
    if (['arrowright', 'arrowdown', 'pagedown', ' ', 'enter'].includes(key)) { e.preventDefault(); step(1); }
    else if (['arrowleft', 'arrowup', 'pageup', 'backspace'].includes(key)) { e.preventDefault(); step(-1); }
    else if (key === 'home') activate(mainSlides[0]);
    else if (key === 'end') activate(mainSlides[mainSlides.length - 1]);
    else if (key === 't') toggleTheme();
    else if (key === 'v') toggleVideo();
    else if (key === 'r') replay();
    else if (key === 's') timer.toggle();
    else if (key === '0') timer.reset();
    else if (/^[1-5]$/.test(key)) toggleCheck(Number(key));
    else if (key === 'f') {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen().catch(() => {});
    }
  });

  addEventListener('hashchange', () => {
    const n = parseInt((location.hash.match(/\d+/) || ['1'])[0], 10);
    if (allSlides[n - 1] !== current) fromHash();
  });

  // espera as fontes para o SplitText medir certo
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fromHash);
})();
