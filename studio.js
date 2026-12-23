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
})();
