/* La apariencia se aplica antes de mostrar la pantalla. */
(() => {
  const key = 'infinity.apariencia';
  const root = document.documentElement;
  const switches = [];

  function apply(mode) {
    root.dataset.mode = mode === 'oscuro' ? 'oscuro' : 'claro';
    for (const control of switches) {
      for (const input of control.querySelectorAll('input')) {
        input.checked = input.value === root.dataset.mode;
      }
    }
  }

  function restore() {
    try { apply(localStorage.getItem(key)); }
    catch { apply(root.dataset.mode); }
  }

  restore();
  window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
  window.addEventListener('storage', event => { if (event.key === key || event.key === null) restore(); });

  document.addEventListener('DOMContentLoaded', () => {
    const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>';
    const moon = '<path d="M20 14.1A8.4 8.4 0 0 1 9.9 4a8.5 8.5 0 1 0 10.1 10.1Z"/>';
    for (const header of document.querySelectorAll('.topbar')) {
      const control = document.createElement('fieldset');
      control.className = 'mode-switch';
      control.setAttribute('aria-label', 'Modo de apariencia');
      const name = 'apariencia-' + switches.length;
      for (const [value, label, icon] of [['claro', 'Claro', sun], ['oscuro', 'Oscuro', moon]]) {
        const option = document.createElement('label');
        option.innerHTML = `<input type="radio" name="${name}" value="${value}"><svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>${label}`;
        control.append(option);
      }
      control.addEventListener('change', event => {
        apply(event.target.value);
        try { localStorage.setItem(key, root.dataset.mode); } catch { /* Sigue activo en esta pantalla. */ }
      });
      switches.push(control);
      header.append(control);
    }
    apply(root.dataset.mode);
  });
})();
