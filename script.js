(() => {
  const controls = [...document.querySelectorAll('[data-target]')];
  const panels = [...document.querySelectorAll('.guide-panel')];
  function showGuide(id, updateHash = true) {
    const target = document.getElementById(id);
    if (!target || !target.classList.contains('guide-panel')) return;
    panels.forEach(panel => {
      const active = panel.id === id;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
    controls.forEach(control => {
      const active = control.dataset.target === id;
      control.classList.toggle('active', active);
      if (control.matches('[role="tab"]')) control.setAttribute('aria-selected', String(active));
    });
    if (updateHash) history.replaceState(null, '', `#${id}`);
  }
  controls.forEach(control => control.addEventListener('click', () => showGuide(control.dataset.target)));
  const initial = location.hash.slice(1);
  showGuide(document.getElementById(initial)?.classList.contains('guide-panel') ? initial : 'overview', false);
})();