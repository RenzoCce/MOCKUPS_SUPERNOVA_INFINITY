/* Navegación compartida entre los mockups (igual en supernova/ e infinyt/).
   - Convierte el riel de cada pantalla en el panel lateral con todos los módulos.
   - El panel se puede contraer a solo íconos; la preferencia se recuerda.
   - Agrega "Atrás" (historial del navegador; si no hay, vuelve a Inicio).
   - Conecta los botones de cada pantalla que llevan a otra. */
(function () {
  const PAGES = {
    inicio: 'inicio-rediseno.html',
    ventas: 'ventas-cobro.html',
    cobro: 'ventas-cobro.html',
    inventario: 'inventario-rediseno.html',
    config: 'configuracion-usuarios.html',
    perfil: 'perfil.html',
    gastos: 'rendiciones.html',
  };
  const go = (url) => {
    location.href = url;
  };
  const publicados = document.documentElement.dataset.modulosPublicados?.split(' ');
  const disponible = (href) => !publicados || publicados.includes(href);
  const current = location.pathname.split('/').pop() || PAGES.inicio;
  const hasHistory = history.length > 1;
  const goBack = () => (hasHistory ? history.back() : go(PAGES.inicio));

  const I = {
    home: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><rect x="7" y="13" width="3" height="3" rx=".5"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6"/>',
    bag: '<path d="M6 7h12l1 14H5z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
    history:
      '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
    wallet:
      '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M21 9h-5a3 3 0 0 0 0 6h5z"/>',
    cash: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M15 12h3"/><path d="M3 9h12v6H3"/>',
    box: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
    store:
      '<path d="M3 9 5 4h14l2 5"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>',
    cartplus:
      '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6"/><path d="M13 6v5M10.5 8.5h5"/>',
    receivable:
      '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 7v10M14.5 9h-3.3a1.7 1.7 0 0 0 0 3.4h1.6a1.7 1.7 0 0 1 0 3.4H9.5"/>',
    pie: '<path d="M12 3v9h9"/><circle cx="12" cy="12" r="9"/>',
    bank: '<path d="m3 9 9-5 9 5"/><path d="M5 9v9M10 9v9M14 9v9M19 9v9M3 21h18"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    receipt:
      '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    users:
      '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    target:
      '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    book: '<path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M4 16a4 4 0 0 1 4-4h12"/>',
    tax: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/>',
    swap: '<path d="M7 4 3 8l4 4"/><path d="M3 8h14"/><path d="m17 20 4-4-4-4"/><path d="M21 16H7"/>',
    folder:
      '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
    back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    collapse:
      '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15.5 10l-2 2 2 2"/>',
  };

  // Mismo orden y nombres que el menú de SPEAS INFINITY
  const MENU = [
    ['Inicio', 'home', PAGES.inicio],
    ['Calendario', 'cal', 'calendario.html'],
    ['Ventas', 'cart', PAGES.ventas],
    ['Despacho Web', 'bag', 'despacho-web.html'],
    ['Canjes / Terceros', 'qr', 'canjes-terceros.html'],
    ['Historial Ventas', 'history', 'historial-ventas.html'],
    ['Flujo de Caja', 'wallet', 'flujo-caja.html'],
    ['Caja Chica', 'cash', 'caja-chica.html'],
    ['Inventario', 'box', PAGES.inventario],
    ['Proveedores', 'store', 'proveedores.html'],
    ['Ordenes de Compra', 'cartplus', 'ordenes-compra.html'],
    ['Cuentas por cobrar', 'receivable', 'cobranzas.html'],
    ['Presupuestos y Metas', 'pie', 'presupuestos.html'],
    ['Bancos y movimientos', 'bank', 'bancos.html'],
    ['Proyección de caja', 'trend', 'proyeccion-caja.html'],
    ['Contratos y obligaciones', 'file', 'contratos.html'],
    ['Contabilidad', 'book', 'contabilidad.html'],
    ['Tributario', 'tax', 'tributario.html'],
    ['Activos y mantenimiento', 'tool', 'activos.html'],
    ['Operaciones entre empresas', 'swap', 'interempresa.html'],
    ['Documentos y tareas', 'folder', 'documentos.html'],
    ['Clientes', 'users', 'clientes-visitas.html'],
    ['CRM / Leads', 'target', 'crm.html'],
    ['Analitica', 'chart', 'analitica.html'],
    ['Configuracion', 'gear', PAGES.config],
    ['Gastos / Rendiciones', 'receipt', PAGES.gastos],
  ];
  const svg = (k) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
  const isCurrent = (href) =>
    href === current ||
    (href === PAGES.ventas && current === 'ventas-rediseno.html');

  // ---------- Estado del panel
  // Por defecto está contraído (solo íconos) y se despliega encima del contenido al pasar el cursor
  // o al llegar con el teclado. El botón del panel lo fija abierto; esa preferencia se recuerda.
  const KEY = 'mockups-panel-fijo';
  const root = document.documentElement;
  let pinned = false;
  try {
    pinned = localStorage.getItem(KEY) === '1';
  } catch {
    /* sin almacenamiento: queda contraído */
  }
  const setCollapsed = (on) => {
    root.toggleAttribute('data-sb-collapsed', on);
  };
  // Ventas (caja) necesita todo el ancho: aunque esté fijado, ahí solo se abre fijo en pantallas muy anchas
  const COMPACT = /^ventas-(cobro|rediseno).html$/.test(current);
  setCollapsed(!pinned || (COMPACT && innerWidth < 1600));

  // Contraído con mouse: el panel mide 260px pero se recorta a 72px. Al pasar el cursor, la columna
  // del panel crece a 260px y empuja el contenido del módulo; el recorte se abre a la par
  // (misma duración y curva) para que el borde del panel y el contenido avancen juntos.
  const OPEN = ':is(:not([data-sb-reposo]):hover, :has(:focus-visible))';
  const overlayCss = (r) => `
    ${r} { transition: --sb-w 160ms var(--sb-ease); }
    ${r}:is(:has(.rail.sb:not([data-sb-reposo]):hover), :has(.rail.sb :focus-visible)) { --sb-w: 260px; transition: --sb-w 220ms var(--sb-ease) 90ms; }
    ${r} .rail.sb { width: 260px; z-index: 15; clip-path: inset(0 188px 0 0); transition: clip-path 160ms var(--sb-ease); }
    ${r} .rail.sb${OPEN} { clip-path: inset(0 0 0 0); transition: clip-path 220ms var(--sb-ease) 90ms; }
    ${r} .rail.sb:is(:not(:hover), [data-sb-reposo]):not(:has(:focus-visible)) .sb-item[aria-current="page"] { background: transparent; box-shadow: none; }
    ${r} .rail.sb:is(:not(:hover), [data-sb-reposo]):not(:has(:focus-visible)) .sb-item[aria-current="page"] svg { background: var(--sb-active-bg); }
    ${r} .rail.sb:is(:not(:hover), [data-sb-reposo]):not(:has(:focus-visible)) .sb-user { background: transparent; }
    ${r} .rail.sb :is(.sb-label, .sb-name, .sb-user-txt, .sb-toggle) { transition: opacity 180ms ease 90ms; }
    ${r} .rail.sb:is(:not(:hover), [data-sb-reposo]):not(:has(:focus-visible)) :is(.sb-label, .sb-name, .sb-user-txt, .sb-toggle) { opacity: 0; transition-duration: 80ms; transition-delay: 0ms; }
    ${r} .rail.sb[data-marca="infinity"]::after { content: ''; position: absolute; top: 0; bottom: 0; left: 71px; width: 1px; background: var(--sb-line);
      transition: opacity 120ms ease; }
    ${r} .rail.sb[data-marca="infinity"]:is(:not([data-sb-reposo]):hover, :has(:focus-visible))::after { opacity: 0; }
    ${r} .sb-toggle svg { transform: scaleX(-1); }`;
  const collapsedCss = (r) => `
    ${r} .rail.sb { padding-inline: 12px !important; }
    ${r} .sb-brand { flex-direction: column; gap: 8px; padding-inline: 0; }
    ${r} .sb-name, ${r} .sb-label, ${r} .sb-user-txt { display: none; }
    ${r} .sb-item { justify-content: center; padding: 0; }
    ${r} .sb-user { justify-content: center; padding: 6px 0; background: transparent; }
    ${r} .sb-logout { padding: 0; }
    ${r} .sb-toggle svg { transform: scaleX(-1); }`;
  const css = document.createElement('style');
  css.textContent = `
    @property --sb-w { syntax: '<length>'; inherits: true; initial-value: 260px; }
    :root { --sb-w: 260px; --sb-ease: cubic-bezier(0.23, 1, 0.32, 1); }
    :root[data-sb-collapsed] { --sb-w: 72px; }
    .rail.sb { --sb-bg: #151515; --sb-fg: #c8c3be; --sb-strong: #fff; --sb-hover: #2a2827; --sb-line: #353230;
      --sb-active-bg: var(--action, var(--primary)); --sb-active-fg: #fff; --sb-card: #222020; }
    .rail.sb[data-marca="supernova"] { --sb-fg: rgba(255,255,255,.8); --sb-strong: #fff; --sb-hover: rgba(255,255,255,.12);
      --sb-line: rgba(255,255,255,.18); --sb-active-bg: var(--sn-primary-soft, #fff); --sb-active-fg: var(--sn-primary-ink, #3b2560); --sb-card: rgba(255,255,255,.12); }
    @media (min-width: 601px) {
      .app { grid-template-columns: var(--sb-w) minmax(0, 1fr) !important; }
      .rail.sb { position: sticky; top: 0; height: 100vh; }
    }
    .rail.sb { background: var(--sb-bg); border-right: 1px solid var(--sb-line) !important; display: flex !important; flex-direction: column;
      align-items: stretch !important; gap: 0 !important; padding: 14px 10px 12px !important; min-width: 0; overflow: hidden; color: var(--sb-fg); }
    .rail.sb[data-marca="supernova"] { border-right: 0 !important; }
    .sb-brand { display: flex; align-items: center; gap: 10px; padding: 0 2px 14px 5px; min-width: 0; }
    .sb-logo { width: 42px; height: 42px; flex: none; border-radius: 11px; display: grid; place-items: center; padding: 3px; cursor: pointer; }
    .rail.sb[data-marca="supernova"] .sb-logo { background: #fff; }
    .sb-logo img { width: 100%; height: 100%; object-fit: contain; }
    .sb-name { min-width: 0; flex: 1; line-height: 1.2; }
    .sb-name b { display: block; font-size: 17px; font-weight: 700; color: var(--sb-strong); letter-spacing: -.01em; }
    .sb-name small { font-size: 13px; color: var(--sb-fg); }
    .sb-btn { width: 32px; height: 32px; flex: none; border-radius: 8px; display: grid; place-items: center; color: var(--sb-fg);
      background: transparent; border: 0; cursor: pointer; transition: background-color 120ms ease, color 120ms ease, transform 120ms var(--ease-out, ease-out); }
    .sb-btn:active { transform: scale(.94); }
    .sb-btn svg { width: 18px; height: 18px; }
    .sb-list { flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 2px;
      margin: 0 -6px; padding: 8px 6px; border-top: 1px solid var(--sb-line); border-bottom: 1px solid var(--sb-line);
      scrollbar-width: thin; scrollbar-color: var(--sb-line) transparent; }
    .sb-item { display: flex; align-items: center; gap: 12px; flex: none; min-height: 40px; padding: 6px 12px 6px 16px; line-height: 1.25; border-radius: 10px;
      color: var(--sb-fg); font-size: 15px; font-weight: 500; text-decoration: none; border: 0; background: transparent;
      width: 100%; text-align: left; cursor: pointer; transition: background-color 120ms ease, color 120ms ease; }
    /* El ícono queda centrado en los 72px del panel contraído; su relleno sirve de marca del módulo activo */
    .sb-item svg { width: 19px; height: 19px; flex: none; box-sizing: content-box; padding: 9px; margin: -9px; border-radius: 10px;
      transition: background-color 120ms ease; }
    .sb-item .sb-label { min-width: 0; white-space: normal; overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
    .sb-item[aria-disabled], .sb-user[aria-disabled] { opacity: .65; cursor: default; }
    .sb-item[aria-current="page"] { background: var(--sb-active-bg); color: var(--sb-active-fg); font-weight: 600; box-shadow: 0 1px 2px rgba(0,0,0,.12); }
    .sb-back { min-height: 34px; padding-block: 4px; font-size: 14px; margin-bottom: 8px; }
    .sb-user { margin-top: 12px; display: flex; align-items: center; gap: 10px; padding: 8px; border-radius: 12px; background: var(--sb-card);
      color: var(--sb-strong); text-decoration: none; min-width: 0; transition: background-color 120ms ease; }
    .sb-user[aria-current="page"] { box-shadow: inset 0 0 0 1.5px var(--sb-active-bg); }
    .sb-avatar { width: 38px; height: 38px; flex: none; border-radius: 50%; display: grid; place-items: center; font-size: 14px; font-weight: 700;
      background: var(--sb-active-bg); color: var(--sb-active-fg); }
    .sb-user-txt { min-width: 0; line-height: 1.25; }
    .sb-user-txt b { display: block; font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: .02em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .sb-user-txt small { font-size: 13px; color: var(--sb-fg); }
    .sb-logout { margin-top: 6px; min-height: 36px; font-size: 14px; }
    .rail.sb a:focus-visible, .rail.sb button:focus-visible, .sb-logo:focus-visible { outline: 2px solid var(--sb-strong); outline-offset: 2px; }
    @media (hover: hover) and (pointer: fine) {
      .sb-item:not([aria-current="page"], [aria-disabled]):hover, .sb-btn:hover, .sb-user:not([aria-disabled]):hover { background: var(--sb-hover); color: var(--sb-strong); }
    }
    /* Contraído con mouse: se despliega al pasar el cursor (en tablet angosta, siempre contraído) */
    @media (min-width: 601px) and (hover: hover) and (pointer: fine) {
      ${overlayCss(':root[data-sb-collapsed]')}
    }
    @media (min-width: 601px) and (max-width: 900px) {
      :root { --sb-w: 72px; } .sb-toggle { display: none !important; }
    }
    @media (min-width: 601px) and (max-width: 900px) and (hover: hover) and (pointer: fine) {
      ${overlayCss(':root')}
    }
    /* Contraído en pantallas táctiles: solo íconos, sin depender del cursor */
    @media (min-width: 601px) and (hover: none), (min-width: 601px) and (pointer: coarse) {
      ${collapsedCss(':root[data-sb-collapsed]')}
    }
    @media (min-width: 601px) and (max-width: 900px) and (hover: none), (min-width: 601px) and (max-width: 900px) and (pointer: coarse) {
      ${collapsedCss(':root')}
    }
    /* Móvil: barra superior con íconos */
    @media (max-width: 600px) {
      .rail.sb { flex-direction: row !important; align-items: center !important; height: auto; padding: 8px 12px !important; gap: 8px !important;
        position: sticky; top: 0; z-index: 15; overflow-x: auto; border-right: 0 !important; border-bottom: 1px solid var(--sb-line); }
      .sb-brand { padding: 0; flex-direction: row; }
      .sb-name, .sb-label, .sb-user-txt, .sb-toggle { display: none !important; }
      .sb-list { flex-direction: row; overflow: visible; border: 0; margin: 0; padding: 0; }
      .sb-item { width: 40px; padding: 0; justify-content: center; }
      .sb-back { margin: 0; }
      .sb-user { margin: 0 0 0 auto; padding: 0; background: transparent; }
      .sb-logout { margin: 0; flex: none; }
    }
    .sb-toast { position: fixed; left: 50%; bottom: 24px; z-index: 90; transform: translateX(-50%); padding: 10px 16px; border-radius: 10px;
      background: #151515; color: #fff; font-size: 14px; box-shadow: 0 8px 24px rgba(0,0,0,.2); transition: opacity 200ms ease, transform 200ms var(--ease-out, ease-out); }
    .sb-toast[data-closed] { opacity: 0; transform: translate(-50%, 8px); pointer-events: none; }
    @media (prefers-reduced-motion: reduce) { .sb-btn, .sb-item, :root, .sb-item svg, .sb-user, .sb-toast, .rail.sb, .rail.sb::after, .sb-label, .sb-name, .sb-user-txt, .sb-toggle { transition: none !important; } }
  `;
  document.head.appendChild(css);

  // ---------- Panel lateral
  const rail = document.querySelector('.rail');
  if (rail) {
    const img = rail.querySelector('.logo img');
    const marca = /infinity/i.test(img?.getAttribute('src') || '')
      ? 'infinity'
      : 'supernova';
    const logoSrc = img?.getAttribute('src') || `assets/${marca}.png`;
    const nombre = marca === 'infinity' ? 'Infinity' : 'Supernova';

    rail.classList.add('sb');
    rail.dataset.marca = marca;
    rail.setAttribute('aria-label', 'Módulos');
    const item = ([label, ic, href]) => {
      const content = `${svg(ic)}<span class="sb-label">${label}</span>`;
      if (!disponible(href)) {
        return `<span class="sb-item" role="link" aria-disabled="true" aria-label="${label}" title="${label} · No publicado">${content}</span>`;
      }
      return `<a class="sb-item" href="${href}" title="${label}"${isCurrent(href) ? ' aria-current="page"' : ''}>${content}</a>`;
    };
    const usuario = disponible(PAGES.perfil) ? 'a' : 'span';
    const showBack = !(current === PAGES.inicio && !hasHistory);
    rail.innerHTML = `
      <div class="sb-brand">
        <a class="sb-logo" href="${PAGES.inicio}" title="Inicio"><img src="${logoSrc}" alt="${nombre} · Inicio"></a>
        <div class="sb-name"><b>${nombre}</b><small>Gestión</small></div>
        <button type="button" class="sb-btn sb-toggle" aria-label="Contraer panel" title="Contraer o expandir el panel">${svg('collapse')}</button>
      </div>
      ${showBack ? `<button type="button" class="sb-item sb-back" title="Atrás (Alt + ←)">${svg('back')}<span class="sb-label">Atrás</span></button>` : ''}
      <div class="sb-list">${MENU.map(item).join('')}</div>
      <${usuario} class="sb-user"${usuario === 'a' ? ` href="${PAGES.perfil}" title="Mi perfil"${isCurrent(PAGES.perfil) ? ' aria-current="page"' : ''}` : ' aria-disabled="true"'}>
        <span class="sb-avatar" aria-hidden="true">RC</span>
        <span class="sb-user-txt"><b>Renzo Ccente</b><small>Superadmin</small></span>
      </${usuario}>
      <button type="button" class="sb-item sb-logout" title="Cerrar Sesión">${svg('logout')}<span class="sb-label">Cerrar Sesión</span></button>`;

    const toggle = rail.querySelector('.sb-toggle');
    const syncToggle = () => {
      const on = root.hasAttribute('data-sb-collapsed');
      toggle.setAttribute('aria-expanded', String(!on));
      toggle.setAttribute('aria-label', on ? 'Fijar panel abierto' : 'Contraer panel');
      toggle.title = on ? 'Fijar el panel abierto' : 'Contraer el panel (se abre al pasar el cursor)';
    };
    syncToggle();
    toggle.addEventListener('click', () => {
      const on = !root.hasAttribute('data-sb-collapsed');
      setCollapsed(on);
      // Al contraer con el cursor encima, no se vuelve a desplegar hasta que el cursor salga
      if (on) rail.toggleAttribute('data-sb-reposo', true);
      if (!COMPACT)
        try {
          localStorage.setItem(KEY, on ? '0' : '1');
        } catch {
          /* sin almacenamiento */
        }
      syncToggle();
    });
    rail.addEventListener('pointerleave', () => rail.removeAttribute('data-sb-reposo'));
    rail.querySelector('.sb-back')?.addEventListener('click', goBack);
    rail.querySelector('.sb-logout').addEventListener('click', () => {
      let t = document.querySelector('.sb-toast');
      if (!t) { t = document.createElement('div'); t.className = 'sb-toast'; t.setAttribute('role', 'status'); t.toggleAttribute('data-closed', true); document.body.append(t); }
      t.textContent = 'Cerrar Sesión: en el mockup la sesión no se cierra.';
      requestAnimationFrame(() => t.removeAttribute('data-closed'));
      clearTimeout(t._timer);
      t._timer = setTimeout(() => t.setAttribute('data-closed', ''), 2600);
    });

    // Deja visible el módulo actual dentro de la lista
    const list = rail.querySelector('.sb-list');
    const active = list.querySelector('[aria-current="page"]');
    if (active)
      list.scrollTop = Math.max(
        0,
        active.offsetTop -
          list.offsetTop -
          list.clientHeight / 2 +
          active.offsetHeight / 2,
      );
    // En móvil la barra es horizontal
    if (active && rail.scrollWidth > rail.clientWidth)
      rail.scrollLeft = Math.max(
        0,
        active.offsetLeft - rail.clientWidth / 2 + active.offsetWidth / 2,
      );
  }

  document.addEventListener('keydown', (e) => {
    if (
      e.altKey &&
      e.key === 'ArrowLeft' &&
      !e.target.closest('input, textarea, select')
    ) {
      e.preventDefault();
      goBack();
    }
  });

  // ---------- Enlaces propios de cada pantalla ----------
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (current === PAGES.inicio) {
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
