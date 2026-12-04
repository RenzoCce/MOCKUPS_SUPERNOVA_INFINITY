/* Navegación compartida entre los mockups.
   - Convierte los íconos del rail en enlaces entre pantallas.
   - Agrega un botón "Atrás" (historial del navegador; si no hay, vuelve a Inicio).
   - Conecta los botones de cada pantalla que llevan a otra. */
(function () {
  const PAGES = {
    inicio: 'inicio-rediseno.html',
    ventas: 'ventas-cobro.html',
    cobro: 'ventas-cobro.html',
    inventario: 'inventario-rediseno.html',
    config: 'configuracion-usuarios.html',
  };
  const go = (url) => { location.href = url; };
  const current = location.pathname.split('/').pop();
  const hasHistory = history.length > 1;

  function goBack() {
    if (hasHistory) history.back();
    else go(PAGES.inicio);
  }

  const css = document.createElement('style');
  css.textContent = `
    .rail .ico[data-href], .rail .logo, .rail .nav-back { cursor: pointer; transition: background-color 120ms ease, color 120ms ease; }
    .rail .ico[data-soon] { opacity: .45; cursor: not-allowed; }
    .rail .nav-back { width: 38px; height: 38px; border-radius: 10px; display: grid; place-items: center; color: var(--muted);
      border: 1px solid var(--border); margin: -6px 0 8px; }
    @media (hover: hover) and (pointer: fine) {
      .rail .ico[data-href]:not(.on):hover, .rail .nav-back:hover { background: var(--bg); color: var(--text); }
    }
    .rail .ico[data-href]:focus-visible, .rail .nav-back:focus-visible, .rail .logo:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
  `;
  document.head.appendChild(css);

  const rail = document.querySelector('.rail');
  if (rail) {
    const icons = [...rail.querySelectorAll('.ico')];
    const GEAR = '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>';

    // Si la pantalla no tiene ícono de configuración, se agrega.
    let gear = icons.find((i) => i.querySelector('circle[r="3"]'));
    if (!gear) {
      gear = document.createElement('span');
      gear.className = 'ico';
      gear.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${GEAR}</svg>`;
      icons[icons.length - 1].after(gear);
    }

    const links = [
      [icons[0], 'Inicio', PAGES.inicio],
      [icons[1], 'Ventas', PAGES.ventas],
      [icons[2], 'Inventario', PAGES.inventario],
      [gear, 'Configuración · Usuarios', PAGES.config],
    ];
    links.forEach(([el, label, href]) => {
      if (!el) return;
      el.dataset.href = href;
      el.title = label;
      el.setAttribute('role', 'link');
      el.setAttribute('aria-label', label);
      el.tabIndex = 0;
      if (href === current || (href === PAGES.ventas && current === 'ventas-rediseno.html')) el.setAttribute('aria-current', 'page');
    });
    [[icons[3], 'Historial (próximamente)'], [icons[4], 'Reportes (próximamente)']].forEach(([el, t]) => {
      if (el && !el.dataset.href) { el.title = t; el.dataset.soon = ''; }
    });

    rail.addEventListener('click', (e) => {
      const el = e.target.closest('[data-href]');
      if (el && el.dataset.href !== current) go(el.dataset.href);
    });
    rail.addEventListener('keydown', (e) => {
      const el = e.target.closest('[data-href]');
      if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); el.click(); }
    });

    const logo = rail.querySelector('.logo');
    if (logo) {
      logo.title = 'Inicio';
      logo.setAttribute('role', 'link');
      logo.tabIndex = 0;
      logo.addEventListener('click', () => current !== PAGES.inicio && go(PAGES.inicio));
      logo.addEventListener('keydown', (e) => { if (e.key === 'Enter') logo.click(); });
    }

    // Botón Atrás (no se muestra en Inicio si se abrió directamente)
    if (!(current === PAGES.inicio && !hasHistory)) {
      const back = document.createElement('button');
      back.className = 'nav-back';
      back.type = 'button';
      back.title = 'Atrás (Alt + ←)';
      back.setAttribute('aria-label', 'Atrás');
      back.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>';
      back.addEventListener('click', goBack);
      (logo || rail.firstChild).after(back);
    }
  }

  // ---------- Enlaces propios de cada pantalla ----------
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (current === PAGES.inicio) {
      const mod = t.closest('.mod');
      if (mod && mod.textContent.trim() === 'Ventas') return go(PAGES.ventas);
      const btn = t.closest('.btn.primary');
      if (btn && /Nueva venta/.test(btn.textContent)) return go(PAGES.ventas);
    }
    if (current === 'ventas-rediseno.html') {
      const pay = t.closest('#pay');
      if (pay && !pay.disabled) return go(PAGES.cobro + '#cobro');
    }
  });

  // Hash de presets: recargar al usar Atrás/Adelante entre estados de la misma página
  window.addEventListener('hashchange', () => location.reload());
})();
