(() => {
  const storageKey = 'supernova.tema';
  const root = document.documentElement;
  const controls = [];

  function applyTheme(value) {
    root.dataset.tema = value === 'rosa' ? 'rosa' : 'lila';
    for (const control of controls) {
      for (const radio of control.elements) {
        radio.checked = radio.value === root.dataset.tema;
      }
    }
  }

  function restoreTheme() {
    try { applyTheme(localStorage.getItem(storageKey)); }
    catch { applyTheme(root.dataset.tema); }
  }

  restoreTheme();
  window.addEventListener('pageshow', event => { if (event.persisted) restoreTheme(); });
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) restoreTheme();
  });

  document.addEventListener('DOMContentLoaded', () => {
    for (const header of document.querySelectorAll('.topbar')) {
      const control = document.createElement('fieldset');
      control.className = 'tema-selector';
      control.setAttribute('aria-label', 'Color de Supernova');
      const group = 'tema-supernova-' + controls.length;
      for (const label of ['Lila', 'Rosa']) {
        const option = document.createElement('label');
        option.innerHTML = `<input type="radio" name="${group}" value="${label.toLowerCase()}"><span class="muestra" aria-hidden="true"></span>${label}`;
        control.append(option);
      }
      control.addEventListener('change', event => {
        applyTheme(event.target.value);
        try { localStorage.setItem(storageKey, root.dataset.tema); }
        catch { /* La selección sigue activa si el navegador bloquea el almacenamiento. */ }
      });
      header.append(control);
      controls.push(control);
    }
    applyTheme(root.dataset.tema);
  });
})();
