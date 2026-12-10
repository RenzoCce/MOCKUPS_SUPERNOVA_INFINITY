/* =====================================================================
   Pantallas de módulo: dibuja la página a partir de MODULOS[id]
   (definidos en modulos-datos.js). Solo frontend con datos de ejemplo:
   no hay backend ni llamadas a APIs.

   Uso en cada HTML:
     <body data-marca="supernova|infinity" data-modulo="bancos">
     <script src="modulos-datos.js"></script>
     <script src="modulos.js"></script>
     <script src="nav.js"></script>

   Esquema resumido de un módulo:
     { titulo, subtitulo, area,
       acciones: [{ t, tipo: 'excel'|'primary', icono, abre: 'idFormulario', aviso }],
       tabs: [{ id, t, vista: 'tabla'|'tablero'|'tarjetas'|'calendario'|'chat'|'formulario', ... }],
       formularios: { id: { titulo, sub, secciones: [...], enviar } } }
   Un valor con { soloMarca: 'supernova' } solo aparece en esa marca.
   ===================================================================== */
(() => {
  'use strict';
  const body = document.body;
  const publicados = document.documentElement.dataset.modulosPublicados?.split(' ');
  const MARCA = body.dataset.marca === 'infinity' ? 'infinity' : 'supernova';
  const mod = (window.MODULOS || {})[body.dataset.modulo];
  if (!mod) { body.textContent = 'Módulo no encontrado: ' + body.dataset.modulo; return; }

  /* ---------- Utilidades ---------- */
  const vis = (x) => !(x && typeof x === 'object' && x.soloMarca && x.soloMarca !== MARCA);
  const only = (arr) => (arr || []).filter(vis);
  const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const norm = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const money = (n, cur = 'PEN') => {
    if (n === null || n === undefined || n === '') return '—';
    const v = Number(n);
    const sym = cur === 'USD' ? 'US$ ' : cur === 'EUR' ? '€ ' : 'S/ ';
    return (v < 0 ? '−' : '') + sym + Math.abs(v).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  const fecha = (v) => {
    if (!v) return '—';
    const d = new Date(v.length === 10 ? v + 'T12:00:00' : v);
    return isNaN(d) ? v : d.toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }).replace('.', '');
  };
  const TONOS = [
    [/^sin (pendientes|observaciones|deuda|incidencias)/, 'ok'],
    [/anulad|rechaz|vencid|perdid|error|inactiv|cancelad|no cuadra|riesgo|desconectad|sin stock|bloquead|faltante/, 'danger'],
    [/pendiente|revisi[oó]n|parcial|por vencer|vence|borrador|observad|cotizad|seguimiento|en cola|por revisar|por aprobar|contactad|prueba|piloto|sobrante|en curso|programad/, 'warn'],
    [/pagad|aprob|conciliad|entregad|vigente|activ|ganad|aceptad|cuadra|saldad|disponible|canjead|conectad|completad|confirmad|registrad|al d[ií]a|emitid|recibid/, 'ok'],
  ];
  const tono = (v, map) => (map && map[v]) || (TONOS.find(([re]) => re.test(norm(v))) || [, 'primary'])[1];
  const iniciales = (n) => String(n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase();

  const I = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    pdf: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 14h6M9 18h4"/>',
    upload: '<path d="M12 21V9M7 14l5-5 5 5"/><path d="M4 3h16"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 19h16"/>',
    print: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
    money: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
    bank: '<path d="M3 10h18L12 4zM5 10v8M9 10v8M15 10v8M19 10v8M3 21h18"/>',
    cal: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/>',
    link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    chevl: '<path d="m15 18-6-6 6-6"/>', chevr: '<path d="m9 18 6-6-6-6"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    deal: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  };
  const svg = (name, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name] || I.doc}</svg>`;
  /* Ícono de Excel: hoja verde con una X */
  const XLS = '<svg class="xls" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4"/><path d="M8.2 7.8l7.6 8.4M15.8 7.8l-7.6 8.4" fill="none" stroke-width="2.3" stroke-linecap="round"/></svg>';
  const RAIL = [
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6"/>',
    '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    '<path d="M3 17l6-6 4 4 8-8"/>',
  ];

  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  let toastTimer;
  function toast(msg) {
    let t = document.querySelector('.toast');
    if (!t) { t = h('<div class="toast" role="status" data-closed></div>'); body.append(t); }
    t.textContent = msg;
    requestAnimationFrame(() => t.removeAttribute('data-closed'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.setAttribute('data-closed', ''), 2600);
  }

  /* ---------- Botones ---------- */
  function boton(a, extra = '') {
    if (!vis(a)) return '';
    const ruta = a.href?.split(/[?#]/, 1)[0];
    if (publicados && ruta && !publicados.includes(ruta)) return '';
    const cls = a.tipo === 'primary' ? 'btn primary' : a.tipo === 'danger' ? 'btn danger' : 'btn';
    const icon = a.tipo === 'excel' ? XLS : a.icono ? svg(a.icono) : a.tipo === 'primary' ? svg('plus', 2.2) : '';
    if (a.href) return `<a class="${cls}${extra}" href="${esc(a.href)}">${icon}${esc(a.t)}</a>`;
    const data = a.abre ? ` data-abre="${esc(a.abre)}"` : a.tipo === 'excel' ? ` data-excel="${esc(a.archivo || mod.titulo)}"` : ` data-aviso="${esc(a.aviso || a.t)}"`;
    return `<button type="button" class="${cls}${extra}"${data}>${icon}${esc(a.t)}</button>`;
  }

  /* ---------- Celdas ---------- */
  function celda(c, f) {
    const v = f[c.k];
    switch (c.tipo) {
      case 'principal':
        return `<div class="cell-main">${esc(v)}</div>${c.sub && f[c.sub] ? `<div class="cell-sub">${esc(f[c.sub])}</div>` : ''}`;
      case 'dinero': {
        const n = Number(v);
        const cls = c.signo && n < 0 ? ' neg' : c.signo && n > 0 ? ' pos' : '';
        return `<span class="money${cls}">${c.signo && n > 0 ? '+' : ''}${money(v, f.moneda || c.moneda)}</span>`;
      }
      case 'estado': return v ? `<span class="badge ${tono(v, c.tonos)}">${esc(v)}</span>` : '<span class="cell-sub">—</span>';
      case 'usuario': return v ? `<span class="user"><span class="avatar">${esc(iniciales(v))}</span>${esc(v)}</span>` : '—';
      case 'fecha': return `<span class="num">${esc(fecha(v))}</span>${c.sub && f[c.sub] ? `<div class="cell-sub">${esc(f[c.sub])}</div>` : ''}`;
      case 'progreso': {
        const n = Number(v) || 0;
        return `<span class="dots" role="img" aria-label="${n} de 8 visitas">${Array.from({ length: 8 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span><div class="cell-sub">${n} de 8 · ciclo ${f.ciclo || 1}</div>`;
      }
      case 'ver': return `<button type="button" class="icon-btn" aria-label="Ver detalle">${svg('eye')}</button>`;
      case 'acciones': {
        const B = { ver: ['eye', 'Ver'], editar: ['edit', 'Editar'], eliminar: ['trash', 'Eliminar'] };
        return `<span class="row-acts">${(c.botones || ['ver']).map((b) => `<button type="button" class="icon-btn${b === 'eliminar' ? ' danger' : ''}" data-act="${b}" aria-label="${B[b][1]}" title="${B[b][1]}">${svg(B[b][0])}</button>`).join('')}</span>`;
      }
      default: return `${esc(v ?? '—')}${c.sub && f[c.sub] ? `<div class="cell-sub">${esc(f[c.sub])}</div>` : ''}`;
    }
  }

  /* ---------- Vistas ---------- */
  function kpis(list) {
    const k = only(list);
    if (!k.length) return '';
    return `<section class="kpis" style="--n:${Math.min(k.length, 4)}">${k.map((x) => `<div class="kpi ${x.tono || ''}"><span class="label">${esc(x.l)}</span><span class="value">${esc(x.v)}</span>${x.h ? `<span class="hint">${esc(x.h)}</span>` : ''}</div>`).join('')}</section>`;
  }

  function filtrosHTML(fs) {
    return only(fs).map((f, i) => {
      if (f.tipo === 'buscar') return `<label class="search">${svg('search')}<input type="search" data-f="${i}" aria-label="${esc(f.ph)}" placeholder="${esc(f.ph)}" autocomplete="off"></label>`;
      if (f.tipo === 'seg') return `<div class="seg" data-f="${i}">${only(f.opciones).map((o, j) => `<button type="button" class="${j === 0 ? 'on' : ''}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
      if (f.tipo === 'fechas') return `<span class="range"><input class="date" type="date" aria-label="Desde" value="${f.desde || ''}">–<input class="date" type="date" aria-label="Hasta" value="${f.hasta || ''}"></span>`;
      if (f.tipo === 'espacio') return '<span class="spacer"></span>';
      const sel = `<select class="select" data-f="${i}" aria-label="${esc(f.l)}">${only(f.opciones).map((o) => `<option>${esc(o)}</option>`).join('')}</select>`;
      return f.etiqueta ? `<label class="inline-l"><span>${esc(f.etiqueta)}</span>${sel}</label>` : sel;
    }).join('');
  }

  function tabla(tab, root) {
    const cols = only(tab.columnas);
    const rows = only(tab.filas);
    const fs = only(tab.filtros);
    const acciones = only(tab.acciones).map((a) => boton(a)).join('');
    const panel = h(`<section class="panel">
      ${tab.panel ? `<div class="panel-head"><div><h2>${esc(tab.panel)}</h2>${tab.panelSub ? `<p>${esc(tab.panelSub)}</p>` : ''}</div>${tab.accionesEnCabecera ? acciones : ''}</div>` : ''}
      ${fs.length || (acciones && !tab.accionesEnCabecera) ? `<div class="toolbar">${filtrosHTML(fs)}${acciones && !tab.accionesEnCabecera ? `<span class="spacer"></span>${acciones}` : ''}</div>` : ''}
      <div class="subbar" aria-live="polite"></div>
      <div class="table-wrap"><table>
        <thead><tr>${cols.map((c) => `<th class="${c.r || c.tipo === 'dinero' ? 'r' : ''}"${c.min ? ` style="min-width:${c.min}px"` : ''}>${esc(c.t)}</th>`).join('')}</tr></thead>
        <tbody></tbody></table></div>
      ${tab.paginador === 'simple'
        ? `<div class="pager simple"><button type="button" class="btn sm" disabled>${svg('chevl')}Anterior</button><span class="pg">Página 1</span><button type="button" class="btn sm" disabled>Siguiente${svg('chevr')}</button></div>`
        : `<div class="pager"><span></span><span class="pages"><button type="button" class="btn sm" disabled>${svg('chevl')}Anterior</button><button type="button" class="btn sm">Siguiente${svg('chevr')}</button></span></div>`}
    </section>`);
    root.append(panel);
    const tbody = panel.querySelector('tbody');
    const subbar = panel.querySelector('.subbar');
    const state = {};
    function draw() {
      const visibles = rows.filter((f) => fs.every((flt, i) => {
        const v = state[i];
        if (!v) return true;
        if (flt.tipo === 'buscar') return norm(Object.values(f).join(' ')).includes(norm(v));
        if (!flt.campo) return true;
        return norm(f[flt.campo]) === norm(v);
      }));
      tbody.innerHTML = visibles.length
        ? visibles.map((f) => `<tr data-i="${rows.indexOf(f)}" tabindex="0">${cols.map((c) => `<td class="${c.r || c.tipo === 'dinero' ? 'r' : ''}${c.tipo === 'fecha' || c.tipo === 'dinero' || c.nw ? ' nw' : ''}">${celda(c, f)}</td>`).join('')}</tr>`).join('')
        : `<tr><td colspan="${cols.length}"><div class="empty"><strong>${esc(tab.vacio || 'No hay registros con estos filtros')}</strong><span>Prueba con otro texto o quita un filtro.</span></div></td></tr>`;
      const activos = fs.map((flt, i) => state[i] && flt.tipo !== 'buscar' ? state[i] : null).filter(Boolean);
      subbar.innerHTML = `<span><b class="num">${visibles.length}</b> de ${rows.length} registros</span>${activos.map((a) => `<span class="filter-chip">${esc(a)}</span>`).join('')}${activos.length || state.q ? '<button type="button" class="clear">Limpiar filtros</button>' : ''}<span style="margin-left:auto">Datos de ejemplo</span>`;
      const pg = panel.querySelector('.pager:not(.simple) > span');
      if (pg) pg.textContent = `Página 1 de 1 · ${visibles.length} registros`;
    }
    panel.addEventListener('input', (e) => {
      const i = e.target.dataset.f;
      if (i === undefined) return;
      const flt = fs[i];
      state[i] = flt.tipo === 'buscar' ? e.target.value.trim() : e.target.selectedIndex > 0 ? e.target.value : '';
      if (flt.tipo === 'buscar') state.q = state[i];
      draw();
    });
    panel.addEventListener('click', (e) => {
      const b = e.target.closest('.seg button');
      if (b) {
        const seg = b.parentElement, i = seg.dataset.f;
        seg.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
        state[i] = b === seg.firstElementChild ? '' : b.dataset.v;
        return draw();
      }
      if (e.target.closest('.clear')) {
        Object.keys(state).forEach((k) => delete state[k]);
        panel.querySelectorAll('input[data-f]').forEach((x) => (x.value = ''));
        panel.querySelectorAll('select[data-f]').forEach((x) => (x.selectedIndex = 0));
        panel.querySelectorAll('.seg').forEach((s) => s.querySelectorAll('button').forEach((x, j) => x.classList.toggle('on', j === 0)));
        return draw();
      }
      const act = e.target.closest('[data-act]');
      if (act) {
        const f = rows[act.closest('tr').dataset.i];
        if (act.dataset.act === 'editar') return abrirFormulario(tab.editar, f);
        if (act.dataset.act === 'eliminar') return eliminar(tab, f);
        return detalle(tab, f);
      }
      const tr = e.target.closest('tr[data-i]');
      if (tr) detalle(tab, rows[tr.dataset.i]);
    });
    panel.addEventListener('keydown', (e) => {
      const tr = e.target.closest('tr[data-i]');
      if (tr && e.key === 'Enter' && !e.target.closest('button')) detalle(tab, rows[tr.dataset.i]);
    });
    draw();
  }

  function bloque(b) {
    if (!vis(b)) return '';
    let inner = '';
    if (b.tipo === 'barras') {
      const max = Math.max(...b.datos.map((d) => d[1]), 1);
      inner = `<div class="bars">${b.datos.map(([l, v, alt]) => `<div class="b${alt ? ' alt' : ''}" title="${esc(l)}: ${esc(b.dinero ? money(v) : v)}"><i style="--h:${Math.round((v / max) * 100)}%"></i><span>${esc(l)}</span></div>`).join('')}</div>`;
    } else if (b.tipo === 'hbarras') {
      const max = Math.max(...b.datos.map((d) => d[1]), 1);
      inner = `<div class="hbars">${b.datos.map(([l, v]) => `<div class="h"><span>${esc(l)}</span><span class="track"><i style="--w:${Math.round((v / max) * 100)}%"></i></span><b>${esc(b.dinero ? money(v) : v)}</b></div>`).join('')}</div>`;
    } else if (b.tipo === 'lista') {
      inner = `<ul class="list">${only(b.items).map((it) => `<li><div class="grow">${esc(it[0])}${it[1] ? `<small>${esc(it[1])}</small>` : ''}</div>${it[2] ? `<span class="badge ${tono(it[2])}">${esc(it[2])}</span>` : ''}${it[3] ? `<b class="num">${esc(it[3])}</b>` : ''}</li>`).join('')}</ul>`;
    } else if (b.tipo === 'kv') {
      inner = `<dl class="kv">${b.datos.map(([l, v]) => `<dt>${esc(l)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
    } else if (b.tipo === 'nota') {
      inner = `<p class="note">${esc(b.texto)}</p>`;
    } else if (b.tipo === 'tabla') {
      const cols = only(b.columnas);
      inner = `<div class="table-wrap"><table><thead><tr>${cols.map((c) => `<th class="${c.r || c.tipo === 'dinero' ? 'r' : ''}">${esc(c.t)}</th>`).join('')}</tr></thead><tbody>${only(b.filas).map((f) => `<tr>${cols.map((c) => `<td class="${c.r || c.tipo === 'dinero' ? 'r' : ''}${c.tipo === 'fecha' || c.tipo === 'dinero' ? ' nw' : ''}">${celda(c, f)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    const head = b.t ? `<div class="card-head">${b.icono ? `<span class="tile">${svg(b.icono)}</span>` : ''}<div><h3>${esc(b.t)}</h3>${b.sub ? `<p>${esc(b.sub)}</p>` : ''}</div>${b.badge ? `<span class="badge ${tono(b.badge)}">${esc(b.badge)}</span>` : ''}</div>` : '';
    const acc = b.acciones ? `<div class="form-foot" style="justify-content:flex-start">${b.acciones.map((a) => boton(a, ' sm')).join('')}</div>` : '';
    return `<article class="card" style="${b.span ? 'grid-column:1/-1' : ''}">${head}${inner}${acc}</article>`;
  }

  function tablero(tab, root) {
    root.insertAdjacentHTML('beforeend', kpis(tab.kpis));
    if (tab.filtros) root.insertAdjacentHTML('beforeend', `<section class="panel"><div class="toolbar">${filtrosHTML(tab.filtros)}</div></section>`);
    root.insertAdjacentHTML('beforeend', `<section class="grid ${tab.cols || 'c2'}">${only(tab.bloques).map(bloque).join('')}</section>`);
  }

  function tarjetas(tab, root) {
    root.insertAdjacentHTML('beforeend', kpis(tab.kpis));
    if (tab.nota) root.insertAdjacentHTML('beforeend', `<p class="note">${esc(tab.nota)}</p>`);
    root.insertAdjacentHTML('beforeend', `<section class="grid ${tab.cols || 'c3'}">${only(tab.tarjetas).map((c) => bloque({ ...c, tipo: c.kv ? 'kv' : c.items ? 'lista' : c.texto ? 'nota' : '', datos: c.kv, items: c.items })).join('')}</section>`);
  }

  function formulario(tab, root) {
    root.insertAdjacentHTML('beforeend', `<form class="form-cards" novalidate>${seccionesHTML(tab.secciones)}${tab.enviar ? `<div class="form-foot"><button type="reset" class="btn">Cancelar</button><button type="submit" class="btn primary">${svg('check')}${esc(tab.enviar)}</button></div>` : ''}</form>`);
    root.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); toast('Cambios guardados (datos de ejemplo).'); });
  }

  /* Agenda de reservas: filtros por sede, sala y texto; vistas Mes / Semana / Día / Lista.
     Cada evento: { d: 'AAAA-MM-DD', h, t, estado, cliente, sede, sala, personas }.
     sala 'Todas las salas' bloquea la sede completa; sede 'Todas las sedes' aplica a ambas. */
  const ESTADOS_CAL = { Reservado: 'res', Confirmado: 'conf', Finalizado: 'fin', Bloqueado: 'blo' };
  const isoDe = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const deIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const sumar = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const lunes = (d) => sumar(d, -((d.getDay() + 6) % 7));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  function calendario(tab, root) {
    const salas = only(tab.salas);
    const sedes = [...new Set(salas.map((s) => s.sede))];
    const ev = only(tab.eventos);
    const hoy = tab.hoy || isoDe(new Date());
    const VISTAS_CAL = [['mes', 'Mes'], ['semana', 'Semana'], ['dia', 'Día'], ['lista', 'Lista']];
    const vista = new URLSearchParams(location.search).get('vista');
    const st = {
      vista: VISTAS_CAL.some(([id]) => id === vista) ? vista : tab.vistaInicial || 'mes',
      cursor: deIso(hoy), sede: '', q: '', on: new Set(salas.map((s) => s.n)),
    };
    root.insertAdjacentHTML('beforeend', kpis(tab.kpis));
    const panel = h(`<section class="panel agenda">
      <div class="panel-head"><div><h2>${esc(tab.panel || 'Agenda de reservas')}</h2>${tab.panelSub ? `<p>${esc(tab.panelSub)}</p>` : ''}</div></div>
      <div class="agenda-filtros">
        <label class="fl"><span>Sede</span><select class="select" data-k="sede"><option value="">Todas las sedes</option>${sedes.map((s) => `<option>${esc(s)}</option>`).join('')}</select></label>
        <label class="fl grow"><span>Buscar evento o cliente</span><span class="search">${svg('search')}<input type="search" data-k="q" placeholder="Nombre, cliente o sala" autocomplete="off"></span></label>
        <label class="fl"><span>Ir a una fecha</span><input class="date" type="date" data-k="fecha" value="${hoy}"></label>
      </div>
      <div class="salas" role="group" aria-labelledby="salas-t"><span class="salas-t" id="salas-t">Filtrar por sala</span><span class="salas-list"></span><button type="button" class="btn sm" data-todas>Mostrar todas</button></div>
      <div class="agenda-meta"><span class="conteo" aria-live="polite"></span><button type="button" class="btn sm" data-actualizar>${svg('refresh')}Actualizar</button>
        <span class="leyenda" aria-label="Estados">${Object.entries(ESTADOS_CAL).map(([l, c]) => `<span><i class="lg st-${c}"></i>${l}</span>`).join('')}</span></div>
      <div class="cal-head"><button type="button" class="icon-btn" data-nav="-1" aria-label="Anterior">${svg('chevl')}</button><button type="button" class="icon-btn" data-nav="1" aria-label="Siguiente">${svg('chevr')}</button>
        <button type="button" class="btn sm" data-hoy>Hoy</button><h2></h2><span style="flex:1"></span>
        <div class="seg" aria-label="Vista">${VISTAS_CAL.map(([v, l]) => `<button type="button" data-vista="${v}" aria-pressed="${v === st.vista}">${l}</button>`).join('')}</div></div>
      <div class="cal-body"></div></section>`);
    root.append(panel);
    const $ = (s) => panel.querySelector(s);
    const salasVisibles = () => salas.filter((s) => !st.sede || s.sede === st.sede);
    const pasa = (e) => {
      if (st.sede && e.sede !== st.sede && e.sede !== 'Todas las sedes') return false;
      const marcadas = salasVisibles().filter((s) => st.on.has(s.n));
      const ok = e.sala === 'Todas las salas'
        ? marcadas.some((s) => e.sede === 'Todas las sedes' || s.sede === e.sede)
        : marcadas.some((s) => s.n === e.sala);
      return ok && (!st.q || norm([e.t, e.cliente, e.sala, e.sede].join(' ')).includes(norm(st.q)));
    };
    const rango = () => {
      const c = st.cursor;
      if (st.vista === 'semana') { const a = lunes(c); return [a, sumar(a, 6)]; }
      if (st.vista === 'dia') return [c, c];
      return [new Date(c.getFullYear(), c.getMonth(), 1), new Date(c.getFullYear(), c.getMonth() + 1, 0)];
    };
    const cls = (e) => 'st-' + (ESTADOS_CAL[e.estado] || 'res');
    const lugar = (e) => `${e.sede === 'Todas las sedes' ? 'Todas las sedes' : e.sede} · ${e.sala}`;
    const chip = (e) => `<button type="button" class="ev ${cls(e)}" data-ev="${ev.indexOf(e)}" title="${esc(`${e.h} · ${e.t} · ${lugar(e)}`)}"><b>${esc(e.h)}</b> ${esc(e.t)}</button>`;
    const badge = (e) => `<span class="badge st ${cls(e)}">${esc(e.estado)}</span>`;
    const vacio = '<div class="empty"><strong>No hay reservas en este período</strong><span>Cambia la fecha o revisa la sede y las salas seleccionadas.</span></div>';
    function pintarSalas() {
      $('.salas-list').innerHTML = salasVisibles().map((s) => `<label class="sala-chip"><input type="checkbox" value="${esc(s.n)}"${st.on.has(s.n) ? ' checked' : ''}><span>${esc(s.n)}</span><small>· ${esc(s.sede)}</small></label>`).join('');
    }
    function pintar() {
      const [a, b] = rango();
      const ia = isoDe(a), ib = isoDe(b);
      const vis = ev.filter((e) => e.d >= ia && e.d <= ib && pasa(e)).sort((x, y) => (x.d + x.h).localeCompare(y.d + y.h));
      const nSalas = salasVisibles().filter((s) => st.on.has(s.n)).length;
      const nRes = vis.filter((e) => e.estado !== 'Bloqueado').length;
      $('.conteo').innerHTML = `<b class="num">${nRes}</b> ${nRes === 1 ? 'reserva visible' : 'reservas visibles'} · <b class="num">${nSalas}</b> ${nSalas === 1 ? 'sala seleccionada' : 'salas seleccionadas'}`;
      panel.querySelectorAll('[data-vista]').forEach((x) => { const on = x.dataset.vista === st.vista; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      $('[data-k="fecha"]').value = isoDe(st.cursor);
      const c = st.cursor;
      let titulo = cap(c.toLocaleDateString('es-PE', { month: 'long', year: 'numeric' }));
      let html;
      if (st.vista === 'mes') {
        const inicio = lunes(a);
        const celdas = Math.ceil(((a.getDay() + 6) % 7 + b.getDate()) / 7) * 7;
        html = `<div class="cal">${['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((d) => `<div class="dow">${d}</div>`).join('')}${Array.from({ length: celdas }, (_, i) => {
          const d = sumar(inicio, i), iso = isoDe(d);
          const items = vis.filter((e) => e.d === iso);
          const extra = items.length - 3;
          return `<div class="day${d.getMonth() !== c.getMonth() ? ' out' : ''}${iso === hoy ? ' today' : ''}${items.some((e) => e.estado === 'Bloqueado') ? ' blocked' : ''}"><button type="button" class="n" data-dia="${iso}" aria-label="Ver el día ${d.getDate()}">${d.getDate()}</button>${items.slice(0, 3).map(chip).join('')}${extra > 0 ? `<button type="button" class="mas" data-dia="${iso}">+${extra} más</button>` : ''}</div>`;
        }).join('')}</div>`;
      } else if (st.vista === 'semana') {
        const corto = (d, y) => d.toLocaleDateString('es-PE', y ? { day: 'numeric', month: 'short', year: 'numeric' } : { day: 'numeric', month: 'short' }).replace(/\./g, '');
        titulo = `${corto(a)} – ${corto(b, true)}`;
        html = `<div class="semana">${Array.from({ length: 7 }, (_, i) => {
          const d = sumar(a, i), iso = isoDe(d);
          const items = vis.filter((e) => e.d === iso);
          return `<div class="col${iso === hoy ? ' today' : ''}"><button type="button" class="col-h" data-dia="${iso}"><span>${esc(d.toLocaleDateString('es-PE', { weekday: 'short' }).replace('.', ''))}</span><b class="num">${d.getDate()}</b></button>${items.map((e) => `<button type="button" class="ev-card ${cls(e)}" data-ev="${ev.indexOf(e)}"><b class="num">${esc(e.h)}</b><span>${esc(e.t)}</span><small>${esc(e.sala)}</small></button>`).join('') || '<span class="vacio">Sin reservas</span>'}</div>`;
        }).join('')}</div>`;
      } else if (st.vista === 'dia') {
        titulo = cap(c.toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
        html = vis.length ? `<ul class="dia">${vis.map((e) => `<li><button type="button" class="dia-row ${cls(e)}" data-ev="${ev.indexOf(e)}"><b class="num">${esc(e.h)}</b><span class="txt"><span class="t">${esc(e.t)}</span><small>${esc(lugar(e))}${e.cliente && e.cliente !== '—' ? ' · ' + esc(e.cliente) : ''}</small></span>${badge(e)}</button></li>`).join('')}</ul>` : vacio;
      } else {
        html = vis.length ? `<div class="table-wrap"><table><thead><tr><th>Fecha</th><th>Hora</th><th>Evento</th><th>Cliente</th><th>Sede · Sala</th><th class="r">Personas</th><th>Estado</th></tr></thead><tbody>${vis.map((e) => `<tr data-ev="${ev.indexOf(e)}" tabindex="0"><td class="nw num">${esc(fecha(e.d))}</td><td class="nw num">${esc(e.h)}</td><td><div class="cell-main">${esc(e.t)}</div></td><td>${esc(e.cliente)}</td><td>${esc(lugar(e))}</td><td class="r">${e.personas || '—'}</td><td>${badge(e)}</td></tr>`).join('')}</tbody></table></div>` : vacio;
      }
      $('.cal-head h2').textContent = titulo;
      $('.cal-body').innerHTML = html;
    }
    panel.addEventListener('change', (e) => {
      const t = e.target;
      if (t.matches('.salas-list input')) { if (t.checked) st.on.add(t.value); else st.on.delete(t.value); }
      else if (t.dataset.k === 'sede') { st.sede = t.value; pintarSalas(); }
      else if (t.dataset.k === 'fecha' && t.value) st.cursor = deIso(t.value);
      else return;
      pintar();
    });
    panel.addEventListener('input', (e) => { if (e.target.dataset.k === 'q') { st.q = e.target.value.trim(); pintar(); } });
    panel.addEventListener('click', (e) => {
      const t = e.target;
      const evb = t.closest('[data-ev]');
      if (evb) return detalle(tab, ev[evb.dataset.ev]);
      const dia = t.closest('[data-dia]');
      if (dia) { st.cursor = deIso(dia.dataset.dia); st.vista = 'dia'; return pintar(); }
      const v = t.closest('[data-vista]');
      if (v) { st.vista = v.dataset.vista; return pintar(); }
      const n = t.closest('[data-nav]');
      if (n) {
        const k = Number(n.dataset.nav), c = st.cursor;
        st.cursor = st.vista === 'semana' ? sumar(c, 7 * k) : st.vista === 'dia' ? sumar(c, k) : new Date(c.getFullYear(), c.getMonth() + k, 1);
        return pintar();
      }
      if (t.closest('[data-hoy]')) { st.cursor = deIso(hoy); return pintar(); }
      if (t.closest('[data-todas]')) {
        salasVisibles().forEach((s) => st.on.add(s.n));
        pintarSalas();
        return pintar();
      }
      if (t.closest('[data-actualizar]')) toast('Agenda actualizada (datos de ejemplo).');
    });
    panel.addEventListener('keydown', (e) => { const tr = e.target.closest('tr[data-ev]'); if (tr && e.key === 'Enter') detalle(tab, ev[tr.dataset.ev]); });
    pintarSalas();
    pintar();
  }

  function chat(tab, root) {
    const hilos = only(tab.hilos);
    root.insertAdjacentHTML('beforeend', kpis(tab.kpis));
    const panel = h(`<section class="panel"><div class="chat">
      <div class="threads" role="list">${hilos.map((t, i) => `<button type="button" role="listitem" class="thread${i === 0 ? ' on' : ''}" data-t="${i}"><span class="avatar">${esc(iniciales(t.nombre))}</span><span><b>${esc(t.nombre)}</b><small>${esc(t.canal)} · ${esc(t.ultimo)}</small></span><span class="cell-sub">${esc(t.hora)}${t.sinLeer ? `<br><span class="badge primary">${t.sinLeer}</span>` : ''}</span></button>`).join('')}</div>
      <div class="msgs"></div><aside class="ctx"></aside></div></section>`);
    root.append(panel);
    const show = (i) => {
      const t = hilos[i];
      panel.querySelectorAll('.thread').forEach((x) => x.classList.toggle('on', x.dataset.t == i));
      panel.querySelector('.msgs').innerHTML = `<div class="card-head"><span class="avatar">${esc(iniciales(t.nombre))}</span><div><h3>${esc(t.nombre)}</h3><p>${esc(t.canal)} · ${esc(t.estado || 'Abierta')}</p></div></div>${t.mensajes.map((m) => `<div class="msg${m.yo ? ' me' : ''}">${esc(m.t)}<small>${esc(m.h)}</small></div>`).join('')}<div class="composer"><input aria-label="Escribe una respuesta" placeholder="Escribe una respuesta (simulada)"><button type="button" class="btn primary" data-aviso="Mensaje no enviado: canal en modo demostración">${svg('send')}Enviar</button></div>`;
      panel.querySelector('.ctx').innerHTML = `<h3>Contexto</h3><dl class="kv">${(t.ctx || []).map(([l, v]) => `<dt>${esc(l)}</dt><dd>${esc(v)}</dd>`).join('')}</dl><p class="note">Canal desconectado: las respuestas no se envían.</p>`;
    };
    panel.addEventListener('click', (e) => { const b = e.target.closest('.thread'); if (b) show(b.dataset.t); });
    if (hilos.length) show(0);
  }

  /* ---------- Formularios por tarjetas ---------- */
  function campo(c) {
    if (!vis(c)) return '';
    const id = 'f' + Math.random().toString(36).slice(2, 8);
    const label = `<label for="${id}">${esc(c.l)}${c.opcional ? ' <small>(opcional)</small>' : ''}</label>`;
    let input;
    if (c.tipo === 'select') input = `<select id="${id}">${only(c.opciones).map((o) => `<option${o === c.v ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
    else if (c.tipo === 'textarea') input = `<textarea id="${id}" placeholder="${esc(c.ph || '')}">${esc(c.v || '')}</textarea>`;
    else input = `<input id="${id}" type="${c.tipo || 'text'}" value="${esc(c.v ?? '')}" placeholder="${esc(c.ph || '')}"${c.readonly ? ' readonly' : ''} autocomplete="off">`;
    return `<div class="field${c.full ? ' full' : ''}">${label}${input}${c.ayuda ? `<span class="help">${esc(c.ayuda)}</span>` : ''}</div>`;
  }
  const seccionesHTML = (secs) => only(secs).map((s) => `<section class="card"><div class="card-head"><span class="tile">${svg(s.icono || 'doc')}</span><div><h3>${esc(s.t)}</h3>${s.sub ? `<p>${esc(s.sub)}</p>` : ''}</div></div><div class="fields">${only(s.campos).map(campo).join('')}</div></section>`).join('');

  /* ---------- Panel lateral y diálogo ---------- */
  let capa = null, ultimoFoco = null;
  function abrir(kind, html) {
    const foco = capa ? ultimoFoco : document.activeElement;
    cerrar(true);
    ultimoFoco = foco;
    const scrim = h('<div class="scrim"></div>');
    const box = h(`<div class="${kind}" role="dialog" aria-modal="true">${html}</div>`);
    box.setAttribute('aria-label', box.querySelector('h2')?.textContent || 'Detalle');
    body.append(scrim, box);
    capa = { scrim, box };
    requestAnimationFrame(() => { scrim.classList.add('open'); box.classList.add('open'); box.querySelector('input, select, textarea, button')?.focus({ preventScroll: true }); });
    scrim.addEventListener('click', () => cerrar());
    box.addEventListener('click', (e) => {
      if (e.target.closest('[data-cerrar]')) cerrar();
      const ok = e.target.closest('[data-ok]');
      if (ok) { cerrar(); toast(ok.dataset.ok); }
    });
    return box;
  }
  function cerrar(inmediato) {
    if (!capa) return;
    const { scrim, box } = capa;
    capa = null;
    if (inmediato) { scrim.remove(); box.remove(); return; }
    scrim.classList.remove('open'); box.classList.remove('open');
    setTimeout(() => { scrim.remove(); box.remove(); }, 260);
    ultimoFoco?.focus?.({ preventScroll: true });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });

  function detalle(tab, f) {
    if (!f) return;
    const d = tab.detalle || {};
    const cabecera = (t, s) => `<div class="sheet-head"><div><h2>${esc(t)}</h2>${s ? `<p>${esc(s)}</p>` : ''}</div><button type="button" class="icon-btn" data-cerrar aria-label="Cerrar">${svg('x')}</button></div>`;
    // Detalle a medida (diálogo): d.html(f) devuelve el contenido
    if (d.html) {
      const t = typeof d.titulo === 'function' ? d.titulo(f) : f[d.titulo] ?? 'Detalle';
      const s = typeof d.sub === 'function' ? d.sub(f) : d.sub ? f[d.sub] : '';
      const caja = abrir(`dialog ${d.ancho || 'wide'}`, `${cabecera(t, s)}<div class="sheet-body">${d.html(f)}</div><div class="sheet-foot"><button type="button" class="btn" data-cerrar>Cerrar</button>${tab.editar ? `<button type="button" class="btn primary" data-editar>${svg('edit')}Editar</button>` : ''}</div>`);
      caja.querySelector('[data-editar]')?.addEventListener('click', () => abrirFormulario(tab.editar, f));
      return caja;
    }
    const cols = only(tab.columnas).filter((c) => c.tipo !== 'ver');
    const titulo = f[d.titulo] ?? f[cols[0]?.k] ?? 'Detalle';
    const sub = d.sub ? f[d.sub] : '';
    const valor = (c) => { const t = document.createElement('div'); t.innerHTML = celda(c, f); return t.textContent.trim() || '—'; };
    const secs = d.secciones
      ? d.secciones.map((s) => bloque(s.kv ? { t: s.t, icono: s.icono, tipo: 'kv', datos: s.kv.map(([l, k, tipo]) => {
          const v = f[k];
          if (tipo === 'dinero') return [l, money(v, f.moneda)];
          return [l, /^\d{4}-\d{2}-\d{2}$/.test(v ?? '') ? fecha(v) : v ?? '—'];
        }) } : { ...s }))
      : [bloque({ t: 'Resumen', icono: 'doc', tipo: 'kv', datos: cols.map((c) => [c.t, valor(c)]) })];
    if (f.extra) secs.push(...f.extra.map(bloque));
    const acciones = (d.acciones || [{ t: 'Cerrar', cerrar: true }]).filter(vis);
    abrir('sheet', `<div class="sheet-head"><div><h2>${esc(titulo)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div><button type="button" class="icon-btn" data-cerrar aria-label="Cerrar detalle">${svg('x')}</button></div>
      <div class="sheet-body">${secs.join('')}</div>
      <div class="sheet-foot">${acciones.map((a) => a.cerrar ? `<button type="button" class="btn" data-cerrar>${esc(a.t)}</button>` : a.href ? boton(a) : a.tipo === 'excel' ? `<button type="button" class="btn" data-ok="Se generó «${esc(titulo)}.xlsx» (datos de ejemplo).">${XLS}${esc(a.t)}</button>` : `<button type="button" class="btn${a.tipo === 'primary' ? ' primary' : a.tipo === 'danger' ? ' danger' : ''}" data-ok="${esc(a.aviso || a.t + ': acción simulada.')}">${a.icono ? svg(a.icono) : ''}${esc(a.t)}</button>`).join('')}</div>`);
  }

  /* fila: registro a editar (opcional). titulo, sub, enviar y aviso pueden ser funciones de la fila.
     f.html(fila) reemplaza las secciones; f.init(caja, fila) conecta su comportamiento. */
  function abrirFormulario(id, fila) {
    const f = (mod.formularios || {})[id];
    if (!f) return toast('Formulario no definido en el mockup.');
    const val = (v) => (typeof v === 'function' ? v(fila) : v);
    const box = abrir(`dialog${f.ancho ? ' ' + f.ancho : ''}`, `<div class="sheet-head"><div><h2>${esc(val(f.titulo))}</h2>${f.sub ? `<p>${esc(val(f.sub))}</p>` : ''}</div><button type="button" class="icon-btn" data-cerrar aria-label="Cerrar">${svg('x')}</button></div>
      <div class="sheet-body">${f.html ? f.html(fila) : seccionesHTML(f.secciones)}</div>
      <div class="sheet-foot"><button type="button" class="btn" data-cerrar>Cancelar</button><button type="button" class="btn primary" data-ok="${esc(val(f.aviso) || 'Registro guardado (datos de ejemplo).')}">${svg('check')}${esc(val(f.enviar) || 'Guardar')}</button></div>`);
    if (f.init) f.init(box, fila);
  }

  function eliminar(tab, f) {
    const tipo = tab.eliminarTipo || 'registro';
    abrir('dialog confirm', `<div class="sheet-head"><div><h2>¿Eliminar ${esc(tipo)}?</h2>${tab.eliminarCampo ? `<p>${esc(f[tab.eliminarCampo])}</p>` : ''}</div><button type="button" class="icon-btn" data-cerrar aria-label="Cerrar">${svg('x')}</button></div>
      <div class="sheet-body"><p class="note">No se podrá recuperar. En el mockup no se borra ningún dato.</p></div>
      <div class="sheet-foot"><button type="button" class="btn" data-cerrar>Cancelar</button><button type="button" class="btn danger-fill" data-ok="${esc(cap(tipo))} eliminado (simulado).">${svg('trash')}Eliminar</button></div>`);
  }

  // Utilidades para el contenido a medida definido en modulos-datos.js
  window.MOD_UI = { money, esc, svg, fecha, toast, norm };

  /* ---------- Página ---------- */
  const logo = MARCA === 'infinity'
    ? '<img src="assets/infinity.png" alt="Infinity · Inicio" width="44" height="44">'
    : '<img src="assets/supernova.png" alt="Supernova · Inicio" width="900" height="455">';
  const tabs = only(mod.tabs);
  document.title = `${mod.titulo} · ${MARCA === 'infinity' ? 'Infinity' : 'Supernova'}`;
  const app = h(`<div class="app">
    <nav class="rail" aria-label="Navegación"><div class="logo">${logo}</div>${RAIL.map((p) => `<span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${p}</svg></span>`).join('')}</nav>
    <main class="main">
      <header class="topbar"><div>${mod.area ? `<p class="crumb">${esc(mod.area)}</p>` : ''}<h1>${esc(mod.titulo)}<span class="demo-tag">Datos de ejemplo</span></h1>${mod.subtitulo ? `<p>${esc(mod.subtitulo)}</p>` : ''}</div>
        <div class="actions">${only(mod.acciones).map((a) => boton(a)).join('')}</div></header>
      ${tabs.length > 1 ? `<nav class="tabs tabs-sel" role="tablist" aria-label="Secciones">${tabs.map((t, i) => `<button type="button" role="tab" class="tab${i === 0 ? ' on' : ''}" aria-selected="${i === 0}" data-tab="${i}">${t.icono ? svg(t.icono) : ''}${esc(t.t)}${t.count != null ? `<span class="count">${esc(t.count)}</span>` : ''}</button>`).join('')}</nav>` : ''}
      <div class="views"></div>
    </main></div>`);
  body.prepend(app);
  const views = app.querySelector('.views');
  const VISTAS = { tabla, tablero, tarjetas, formulario, calendario, chat };
  const pintadas = new Map();
  function mostrar(i) {
    app.querySelectorAll('.tabs-sel [data-tab]').forEach((t) => { const on = t.dataset.tab == i; t.classList.toggle('on', on); t.setAttribute('aria-selected', on); });
    pintadas.forEach((v) => (v.hidden = true));
    if (!pintadas.has(i)) {
      const tab = tabs[i];
      const v = h('<div class="view"></div>');
      views.append(v);
      if (tab.antes) v.insertAdjacentHTML('beforeend', kpis(tab.antes));
      if (tab.vista !== 'tablero' && tab.vista !== 'tarjetas' && tab.vista !== 'calendario' && tab.vista !== 'chat') v.insertAdjacentHTML('beforeend', kpis(tab.kpis));
      (VISTAS[tab.vista] || tabla)(tab, v);
      pintadas.set(i, v);
    }
    pintadas.get(i).hidden = false;
  }
  app.querySelector('.tabs-sel')?.addEventListener('click', (e) => { const t = e.target.closest('[data-tab]'); if (t) mostrar(Number(t.dataset.tab)); });

  body.addEventListener('click', (e) => {
    const a = e.target.closest('[data-abre]');
    if (a) return abrirFormulario(a.dataset.abre);
    const x = e.target.closest('[data-excel]');
    if (x) return toast(`Se generó «${x.dataset.excel}.xlsx» con los datos visibles (datos de ejemplo).`);
    const s = e.target.closest('[data-aviso]');
    if (s) toast(s.dataset.aviso.endsWith('.') ? s.dataset.aviso : `${s.dataset.aviso}: acción simulada en el mockup.`);
  });

  const inicial = Math.max(0, tabs.findIndex((t) => t.id && t.id === location.hash.slice(1)));
  mostrar(inicial);
})();
