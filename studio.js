(() => {
  const content = {
    agents: {
      title: 'Agent workflows',
      copy: 'Explore command routing, specialist agents and the approval service in the Life OS prototype.',
      link: 'Explore Life OS',
      target: '#life-os'
    },
    automation: {
      title: 'Automated test workflows',
      copy: 'Follow acceptance criteria through predefined local HTTP checks and a traceable report in API TestPilot.',
      link: 'Explore API TestPilot',
      target: '#api-testpilot'
    },
    quality: {
      title: 'Quality engineering',
      copy: 'See how backend testing, integration checks, diagnostics and delivery tools shape my QA practice.',
      link: 'Explore my expertise',
      target: '#expertise'
    }
  };
  const buttons = [...document.querySelectorAll('[data-focus]')];
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const item = content[button.dataset.focus];
      if (!item) return;
      document.querySelector('.agent-studio').dataset.mode = button.dataset.focus;
      for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
      document.querySelector('#focus-title').textContent = item.title;
      document.querySelector('#focus-copy').textContent = item.copy;
      const link = document.querySelector('#focus-link');
      link.textContent = item.link;
      link.setAttribute('href', item.target);
    });
  }
  const art = document.querySelector('.orbit-art');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector('#motion-toggle');
  let paused = false;
  function syncMotion() {
    if (!art) return;
    if ((motion.matches || paused) && art.pauseAnimations) art.pauseAnimations();
    else if (art.unpauseAnimations) art.unpauseAnimations();
    if (toggle) {
      toggle.disabled = motion.matches;
      toggle.textContent = motion.matches ? 'Motion reduced' : paused ? 'Resume motion' : 'Pause motion';
      toggle.setAttribute('aria-pressed', String(motion.matches || paused));
    }
  }
  toggle?.addEventListener('click', () => { paused = !paused; syncMotion(); });
  syncMotion();
  motion.addEventListener('change', syncMotion);
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pointerFrame = 0;
  let pointerX = 0;
  let pointerY = 0;
  let webCanvas = null;
  let webContext = null;
  let webPoints = [];
  let webVisible = false;
  function sizeWeb() {
    if (!webCanvas || !webContext) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    webCanvas.width = Math.round(window.innerWidth * scale);
    webCanvas.height = Math.round(window.innerHeight * scale);
    webCanvas.style.width = window.innerWidth + 'px';
    webCanvas.style.height = window.innerHeight + 'px';
    webContext.setTransform(scale, 0, 0, scale, 0, 0);
    webPoints = [];
    const gap = 78;
    for (let y = gap / 2; y < window.innerHeight; y += gap) {
      for (let x = gap / 2; x < window.innerWidth; x += gap) {
        webPoints.push({ x: x + (Math.random() - .5) * 24, y: y + (Math.random() - .5) * 24 });
      }
    }
  }
  function drawWeb() {
    if (!webContext || !webVisible || reducedMotion.matches) return;
    const context = webContext;
    const radius = 190;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const near = webPoints.map(point => ({ point, distance: Math.hypot(point.x - pointerX, point.y - pointerY) }))
      .filter(item => item.distance < radius);
    context.lineWidth = 1;
    for (let i = 0; i < near.length; i++) {
      for (let j = i + 1; j < near.length; j++) {
        const a = near[i], b = near[j];
        const distance = Math.hypot(a.point.x - b.point.x, a.point.y - b.point.y);
        if (distance > 112) continue;
        context.strokeStyle = 'rgba(131, 231, 164, ' + (0.09 * (1 - Math.max(a.distance, b.distance) / radius)) + ')';
        context.beginPath();
        context.moveTo(a.point.x, a.point.y);
        context.lineTo(b.point.x, b.point.y);
        context.stroke();
      }
      const item = near[i];
      const opacity = 0.24 * (1 - item.distance / radius);
      context.strokeStyle = 'rgba(157, 239, 178, ' + opacity + ')';
      context.beginPath();
      context.moveTo(pointerX, pointerY);
      context.lineTo(item.point.x, item.point.y);
      context.stroke();
      context.fillStyle = 'rgba(190, 255, 204, ' + Math.min(.55, opacity + .1) + ')';
      context.beginPath();
      context.arc(item.point.x, item.point.y, 1.7, 0, Math.PI * 2);
      context.fill();
    }
  }
  if (finePointer.matches && !reducedMotion.matches) {
    webCanvas = document.createElement('canvas');
    webCanvas.className = 'cursor-web';
    webCanvas.setAttribute('aria-hidden', 'true');
    document.body.append(webCanvas);
    webContext = webCanvas.getContext('2d', { alpha: true });
    sizeWeb();
    window.addEventListener('resize', sizeWeb, { passive: true });
  }
  window.addEventListener('pointermove', event => {
    if (!finePointer.matches || event.pointerType === 'touch') return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (pointerFrame) return;
    pointerFrame = requestAnimationFrame(() => {
      root.style.setProperty('--pointer-x', String(pointerX) + 'px');
      root.style.setProperty('--pointer-y', String(pointerY) + 'px');
      document.body.classList.add('has-pointer');
      webVisible = true;
      webCanvas?.classList.add('is-visible');
      drawWeb();
      pointerFrame = 0;
    });
  }, { passive: true });
  function hidePointerEffects() {
    document.body.classList.remove('has-pointer');
    webVisible = false;
    webCanvas?.classList.remove('is-visible');
    if (webContext) webContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
  window.addEventListener('blur', hidePointerEffects);
  document.addEventListener('pointerout', event => {
    if (!event.relatedTarget) hidePointerEffects();
  }, { passive: true });
  reducedMotion.addEventListener('change', event => {
    if (event.matches) hidePointerEffects();
  });

  // Move one small, prepainted web during native touch scrolling.
  let touchWeb;
  let touchFrame = 0;
  let touchX = 0;
  let touchY = 0;
  function hideTouchWeb() {
    cancelAnimationFrame(touchFrame);
    touchFrame = 0;
    touchWeb?.classList.remove('is-visible');
  }
  function followTouch(event) {
    if (paused || motion.matches || event.touches.length !== 1) {
      hideTouchWeb();
      return;
    }
    if (!touchWeb) {
      touchWeb = document.createElement('div');
      touchWeb.className = 'touch-web';
      touchWeb.setAttribute('aria-hidden', 'true');
      document.body.append(touchWeb);
    }
    touchX = event.touches[0].clientX - 64;
    touchY = event.touches[0].clientY - 64;
    if (touchFrame) return;
    touchFrame = requestAnimationFrame(() => {
      touchFrame = 0;
      touchWeb.style.transform = 'translate3d(' + touchX + 'px,' + touchY + 'px,0)';
      touchWeb.classList.add('is-visible');
    });
  }
  const passive = { passive: true };
  window.addEventListener('touchstart', followTouch, passive);
  window.addEventListener('touchmove', followTouch, passive);
  window.addEventListener('touchend', hideTouchWeb, passive);
  window.addEventListener('touchcancel', hideTouchWeb, passive);
  window.addEventListener('blur', hideTouchWeb);
  motion.addEventListener('change', hideTouchWeb);
})();
