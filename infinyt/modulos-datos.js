/* =====================================================================
   Datos de ejemplo de los módulos (solo frontend, sin backend).
   Campos, filtros y acciones tomados de SPEAS_INFINITY (solo lectura).
   El esquema está descrito al inicio de modulos.js.
   Mantener este archivo igual en supernova/ e infinyt/: las diferencias
   por marca se marcan con { soloMarca: 'supernova' | 'infinity' }.
   ===================================================================== */
window.MODULOS = window.MODULOS || {};
(() => {
  const M = window.MODULOS;
  const SEDES = ['Todas las sedes', 'La Molina', 'Primavera'];
  const soloSN = (o) => ({ ...o, soloMarca: 'supernova' });

  /* ------------------------------------------------------------------ */
  M.historial = {
    titulo: 'Historial Ventas', area: 'Operación diaria',
    subtitulo: 'Ventas del POS, comprobantes y seguimiento fiscal.',
    acciones: [{ t: 'Exportar Excel', tipo: 'excel', archivo: 'Historial-de-ventas' }, { t: 'Actualizar seguimiento', icono: 'refresh' }],
    tabs: [{
      id: 'ventas', t: 'Ventas', vista: 'tabla',
      kpis: [
        { l: 'Ventas del período', v: 'S/ 18,420.50', h: '312 tickets · 7 días' },
        { l: 'Ticket promedio', v: 'S/ 59.04', h: '+4.2% vs. semana anterior' },
        { l: 'Comprobantes por revisar', v: '3', h: 'Error o rechazo de SUNAT', tono: 'warn' },
        { l: 'Anuladas', v: '5', h: 'S/ 284.00 revertidos', tono: 'danger' },
      ],
      filtros: [
        { tipo: 'buscar', ph: 'Comprobante, ticket, cliente, documento o usuario' },
        { tipo: 'select', l: 'Sede', campo: 'sede', opciones: SEDES },
        { tipo: 'select', l: 'Medio de pago', campo: 'metodo', opciones: ['Todos los medios', 'Efectivo', 'Yape', 'Plin', 'Transferencia', 'Tarjeta de débito', 'Tarjeta de crédito', 'Pago mixto', 'Cuponatic', 'Joinnus'] },
        { tipo: 'select', l: 'Comprobante', campo: 'doc', opciones: ['Todos los comprobantes', 'Factura', 'Boleta', 'Ticket'] },
        { tipo: 'select', l: 'Estado fiscal', campo: 'fiscal', opciones: ['Todos los estados', 'Aceptada', 'Pendiente', 'Error', 'Rechazada', 'Anulada'] },
        { tipo: 'espacio' },
        { tipo: 'seg', campo: 'estado', opciones: ['Todas', 'Vigentes', 'Anuladas'] },
        { tipo: 'fechas', desde: '2026-11-25', hasta: '2026-12-08' },
      ],
      columnas: [
        { t: 'Fecha', k: 'fecha', tipo: 'fecha', sub: 'hora' },
        { t: 'Ticket', k: 'ticket', tipo: 'principal', sub: 'comprobante' },
        { t: 'Cliente', k: 'cliente', sub: 'dni' },
        { t: 'Sede', k: 'sede' },
        { t: 'Método', k: 'metodo' },
        { t: 'Total', k: 'total', tipo: 'dinero' },
        { t: 'Estado fiscal', k: 'fiscal', tipo: 'estado' },
        { t: 'Cajero', k: 'cajero', tipo: 'usuario' },
        { t: '', k: '', tipo: 'ver' },
      ],
      filas: [
        { fecha: '2026-12-08', hora: '12:41', ticket: 'T-004812', comprobante: 'B001-2311', doc: 'Boleta', cliente: 'María Pérez', dni: 'DNI 71234567', sede: 'Primavera', metodo: 'Yape', total: 89.5, fiscal: 'Aceptada', estado: 'Vigentes', cajero: 'Lucía Ramos' },
        { fecha: '2026-12-08', hora: '12:18', ticket: 'T-004811', comprobante: 'F001-0418', doc: 'Factura', cliente: 'Eventos Andinos SAC', dni: 'RUC 20601234567', sede: 'Primavera', metodo: 'Transferencia', total: 1250, fiscal: 'Pendiente', estado: 'Vigentes', cajero: 'Lucía Ramos' },
        { fecha: '2026-12-08', hora: '11:52', ticket: 'T-004810', comprobante: 'B001-2310', doc: 'Boleta', cliente: 'Cliente varios', dni: '—', sede: 'La Molina', metodo: 'Efectivo', total: 34, fiscal: 'Aceptada', estado: 'Vigentes', cajero: 'Jorge Salas' },
        { fecha: '2026-12-07', hora: '19:05', ticket: 'T-004806', comprobante: 'B001-2306', doc: 'Boleta', cliente: 'Andrea Torres', dni: 'DNI 45678912', sede: 'Primavera', metodo: 'Tarjeta de crédito', total: 156, fiscal: 'Error', estado: 'Vigentes', cajero: 'Rosa Quispe' },
        { fecha: '2026-12-07', hora: '17:40', ticket: 'T-004801', comprobante: 'B001-2301', doc: 'Boleta', cliente: 'Diego Huamán', dni: 'DNI 70011223', sede: 'Primavera', metodo: 'Pago mixto', total: 210, fiscal: 'Aceptada', estado: 'Vigentes', cajero: 'Lucía Ramos' },
                { fecha: '2026-12-06', hora: '15:10', ticket: 'T-004790', comprobante: 'B001-2290', doc: 'Boleta', cliente: 'Luis Gamarra', dni: 'DNI 40123456', sede: 'Primavera', metodo: 'Plin', total: 62, fiscal: 'Anulada', estado: 'Anuladas', cajero: 'Rosa Quispe' },
        { fecha: '2026-12-06', hora: '13:02', ticket: 'T-004785', comprobante: 'T-INT-0098', doc: 'Ticket', cliente: 'Cliente varios', dni: '—', sede: 'Primavera', metodo: 'Efectivo', total: 18, fiscal: 'Aceptada', estado: 'Vigentes', cajero: 'Lucía Ramos' },
        { fecha: '2026-12-05', hora: '18:47', ticket: 'T-004770', comprobante: 'B001-2270', doc: 'Boleta', cliente: 'Patricia Vela', dni: 'DNI 43322110', sede: 'La Molina', metodo: 'Tarjeta de débito', total: 120, fiscal: 'Rechazada', estado: 'Vigentes', cajero: 'Jorge Salas' },
        { fecha: '2026-11-28', hora: '16:22', ticket: 'T-004512', comprobante: 'Canje', doc: 'Ticket', cliente: 'Carla Mendoza', dni: 'DNI 47788990', sede: 'La Molina', metodo: 'Cuponatic', total: 0, fiscal: 'Aceptada', estado: 'Vigentes', cajero: 'Jorge Salas' },
      ],
      detalle: {
        titulo: 'ticket', sub: 'comprobante',
        secciones: [
          { t: 'Venta y cliente', icono: 'doc', kv: [['Fecha', 'fecha'], ['Hora', 'hora'], ['Cliente', 'cliente'], ['Documento', 'dni'], ['Sede', 'sede']] },
          { t: 'Datos del pago', icono: 'money', kv: [['Método de pago', 'metodo'], ['Comprobante', 'comprobante'], ['Estado fiscal', 'fiscal'], ['Cajero', 'cajero']] },
          { t: 'Productos y servicios', icono: 'box', tipo: 'tabla', columnas: [{ t: 'Producto', k: 'p' }, { t: 'Cant.', k: 'c', r: true }, { t: 'P. unitario', k: 'u', tipo: 'dinero' }], filas: [{ p: 'Entrada general 2 h', c: 1, u: 45 }, { p: 'Coca Cola 500ml', c: 2, u: 5.5 }, { p: 'Pop corn mediano', c: 1, u: 12 }] },
        ],
        acciones: [{ t: 'Cerrar', cerrar: true }, { t: 'Enviar comprobante', icono: 'send', aviso: 'Comprobante enviado al correo del cliente (simulado).' }, { t: 'Anular venta', tipo: 'danger', aviso: 'Se pidió el motivo de anulación (simulado).' }],
      },
    }, {
      id: 'seguimiento', t: 'Seguimiento de comprobantes', vista: 'tablero',
      kpis: [{ l: 'Aceptadas', v: '304', tono: 'ok' }, { l: 'En cola de emisión', v: '4', tono: 'warn' }, { l: 'Requieren revisión', v: '3', tono: 'danger' }, { l: 'Anulación pendiente', v: '1' }],
      bloques: [
        { t: 'Comprobantes por revisar', icono: 'doc', tipo: 'lista', span: true, items: [['B001-2306 · Andrea Torres', 'SUNAT: RUC/DNI no coincide con el nombre · 07 dic', 'Error', 'S/ 156.00'], ['B001-2270 · Patricia Vela', 'Rechazada: serie fuera de rango · 05 dic', 'Rechazada', 'S/ 120.00'], ['F001-0418 · Eventos Andinos SAC', 'En cola de emisión desde 12:18', 'Pendiente', 'S/ 1,250.00']] },
      ],
    }],
  };

  /* ------------------------------------------------------------------ */
  M.calendario = {
    titulo: 'Calendario', area: 'Operación diaria',
    subtitulo: 'Agenda de reservas, eventos y días bloqueados por sede.',
    acciones: [{ t: 'Descargar Excel', tipo: 'excel', archivo: 'Agenda-de-reservas' }, { t: 'Descargar PDF', icono: 'pdf' }, { t: 'Bloquear día', icono: 'lock', abre: 'bloqueo' }, { t: 'Gestionar reservas', tipo: 'primary', icono: 'cal', href: 'crm.html' }],
    tabs: [{
      id: 'agenda', t: 'Agenda', vista: 'calendario', hoy: '2026-12-10',
      panel: 'Agenda de reservas', panelSub: 'Horarios, salas y estado de cada reserva.',
      kpis: [{ l: 'Reservas del mes', v: '14', h: '5 por confirmar' }, { l: 'Eventos hoy', v: '4', h: 'Operaciones programadas' }, { l: 'Días bloqueados', v: '2', tono: 'warn' }, { l: 'Salas ocupadas hoy', v: '2 de 5' }],
      // Sedes y salas configuradas: La Molina (1 salón) y Primavera (4 salones)
      salas: [
        { n: 'Salón 1 - Galaxia', sede: 'La Molina' },
        { n: 'Salón 1 - Cometa', sede: 'Primavera' },
        { n: 'Salón 2 - Astrokids', sede: 'Primavera' },
        { n: 'Salón 3 - Nebulosa', sede: 'Primavera' },
        { n: 'Salón 4 - Nova', sede: 'Primavera' },
      ],
      eventos: [
        { d: '2026-12-03', h: '16:00', t: 'Cumpleaños: MATEO (25 niños)', estado: 'Finalizado', cliente: 'María Pérez', sede: 'Primavera', sala: 'Salón 2 - Astrokids', personas: 25 },
        { d: '2026-12-05', h: '11:00', t: 'Colegio San Andrés · Full Day', estado: 'Finalizado', cliente: 'Colegio San Andrés', sede: 'Primavera', sala: 'Salón 4 - Nova', personas: 80 },
        { d: '2026-12-06', h: '15:00', t: 'Cumpleaños: VALENTINA (18 niños)', estado: 'Finalizado', cliente: 'Andrea Torres', sede: 'La Molina', sala: 'Salón 1 - Galaxia', personas: 18 },
        { d: '2026-12-08', h: 'Todo el día', t: 'Mantenimiento de juegos', estado: 'Bloqueado', cliente: '—', sede: 'La Molina', sala: 'Todas las salas', personas: 0 },
        { d: '2026-12-09', h: '17:00', t: 'Cumpleaños: THIAGO (30 niños)', estado: 'Finalizado', cliente: 'Diego Huamán', sede: 'Primavera', sala: 'Salón 1 - Cometa', personas: 30 },
        { d: '2026-12-10', h: '13:00', t: 'Cumpleaños: reu fin de año (40 niños)', estado: 'Confirmado', cliente: 'Patricia Vela', sede: 'Primavera', sala: 'Salón 3 - Nebulosa', personas: 40 },
        { d: '2026-12-10', h: '15:30', t: 'Cumpleaños: VINCENSO (20 niños)', estado: 'Confirmado', cliente: 'Luis Gamarra', sede: 'Primavera', sala: 'Salón 3 - Nebulosa', personas: 20 },
        { d: '2026-12-10', h: '19:00', t: 'CAYETANA (15 niños)', estado: 'Confirmado', cliente: 'Carla Mendoza', sede: 'Primavera', sala: 'Salón 3 - Nebulosa', personas: 15 },
        { d: '2026-12-10', h: '19:00', t: 'SOFIA (15 niños)', estado: 'Confirmado', cliente: 'María Cárdenas', sede: 'Primavera', sala: 'Salón 1 - Cometa', personas: 15 },
        { d: '2026-12-12', h: '12:00', t: 'Evento corporativo Andinos', estado: 'Reservado', cliente: 'Eventos Andinos S.A.C.', sede: 'Primavera', sala: 'Salón 4 - Nova', personas: 60 },
        { d: '2026-12-13', h: '15:30', t: 'Cumpleaños: LUCIANA (22 niños)', estado: 'Confirmado', cliente: 'Patricia Vela', sede: 'La Molina', sala: 'Salón 1 - Galaxia', personas: 22 },
        { d: '2026-12-13', h: '16:00', t: 'Cumpleaños: GAEL (20 niños)', estado: 'Reservado', cliente: 'Luis Gamarra', sede: 'Primavera', sala: 'Salón 2 - Astrokids', personas: 20 },
        { d: '2026-12-19', h: '16:00', t: 'Navidad Kids', estado: 'Reservado', cliente: 'Interno', sede: 'Primavera', sala: 'Salón 4 - Nova', personas: 150 },
        { d: '2026-12-20', h: '15:00', t: 'Cumpleaños: ALESSIA (18 niños)', estado: 'Reservado', cliente: 'Andrea Torres', sede: 'La Molina', sala: 'Salón 1 - Galaxia', personas: 18 },
        { d: '2026-12-24', h: 'Todo el día', t: 'Cerrado por Nochebuena', estado: 'Bloqueado', cliente: '—', sede: 'Todas las sedes', sala: 'Todas las salas', personas: 0 },
        { d: '2026-12-27', h: '15:00', t: 'Cumpleaños: RENATA (20 niños)', estado: 'Reservado', cliente: 'Diego Huamán', sede: 'Primavera', sala: 'Salón 3 - Nebulosa', personas: 20 },
      ],
      detalle: {
        titulo: 't', sub: 'cliente',
        secciones: [
          { t: 'Reserva', icono: 'cal', kv: [['Fecha', 'd'], ['Hora', 'h'], ['Cliente', 'cliente'], ['Personas', 'personas'], ['Estado', 'estado']] },
          { t: 'Sede y sala', icono: 'box', kv: [['Sede', 'sede'], ['Sala', 'sala']] },
        ],
        acciones: [{ t: 'Cerrar', cerrar: true }, { t: 'Gestionar en CRM', tipo: 'primary', icono: 'chat', href: 'crm.html' }],
      },
    }],
    formularios: {
      bloqueo: {
        titulo: 'Bloquear un día por evento', sub: 'Las salas quedan sin reservas nuevas durante todo el día.', enviar: 'Guardar bloqueo', aviso: 'Día bloqueado (datos de ejemplo).',
        secciones: [{ t: 'Bloqueo', icono: 'lock', campos: [{ l: 'Sede', tipo: 'select', opciones: ['La Molina', 'Primavera'] }, { l: 'Salas', tipo: 'select', opciones: ['Todas las salas de la sede', 'Salón 1 - Galaxia', 'Salón 1 - Cometa', 'Salón 2 - Astrokids', 'Salón 3 - Nebulosa', 'Salón 4 - Nova'] }, { l: 'Fecha · todo el día', tipo: 'date', v: '2026-12-24' }, { l: 'Nombre del evento', ph: 'Ej: Evento privado de la empresa' }, { l: 'Detalle', tipo: 'textarea', opcional: true, ph: 'Información para el equipo', full: true }] }],
      },
    },
  };

  /* ------------------------------------------------------------------ */
  M.analitica = {
    titulo: 'Analitica', area: 'Reportes',
    subtitulo: 'El pulso de tu negocio: ventas, productos, caja y finanzas.',
    acciones: [{ t: 'Exportar Excel', tipo: 'excel', archivo: 'Analitica' }, { t: 'Actualizar', icono: 'refresh' }],
    tabs: [{
      id: 'resumen', t: 'Resumen', vista: 'tablero',
      filtros: [{ tipo: 'seg', opciones: ['Hoy', 'Últimos 7 días', 'Este mes'] }, { tipo: 'select', l: 'Sede', opciones: SEDES }, { tipo: 'select', l: 'Base', opciones: ['Sin IGV', 'Con IGV'] }, { tipo: 'espacio' }, { tipo: 'fechas', desde: '2026-12-01', hasta: '2026-12-08' }],
      kpis: [{ l: 'Ingresos base (sin IGV)', v: 'S/ 62,310', h: '+8.1% vs. noviembre' }, { l: 'Egresos y mermas', v: 'S/ 21,480', h: '34% de los ingresos', tono: 'warn' }, { l: 'Ticket promedio (POS)', v: 'S/ 58.70' }, { l: 'Ventas de hoy', v: 'S/ 2,946', h: '48 tickets' }],
      bloques: [
        { t: 'Evolución de ventas', sub: 'Diaria · sin IGV', tipo: 'barras', dinero: true, span: true, datos: [['1', 6200], ['2', 5400], ['3', 4800], ['4', 7100], ['5', 9800], ['6', 12400], ['7', 11800], ['8', 4760, true]] },
        { t: 'Cobros por categoría', tipo: 'hbarras', dinero: true, datos: [['Taquilla', 28400], ['Cumpleaños', 16200], ['Cafetería', 9800], ['Evento corporativo', 5100], ['Merch / Juguetes', 2810]] },
        { t: '¿Qué días concentran más ventas?', tipo: 'hbarras', dinero: true, datos: [['Sábado', 18400], ['Domingo', 16900], ['Viernes', 9200], ['Miércoles', 6100], ['Lunes', 4300]] },
      ],
    }, {
      id: 'productos', t: 'Productos y equipo', vista: 'tablero',
      bloques: [
        { t: 'Productos que lideran tus ventas', tipo: 'tabla', span: true, columnas: [{ t: 'Puesto', k: 'n', r: true }, { t: 'Producto', k: 'p' }, { t: 'Unidades', k: 'u', r: true }, { t: 'Venta neta PEN', k: 'v', tipo: 'dinero' }], filas: [{ n: 1, p: 'Entrada general 2 h', u: 820, v: 31200 }, { n: 2, p: 'Paquete cumpleaños Galaxia', u: 14, v: 11900 }, { n: 3, p: 'Coca Cola 500ml', u: 610, v: 2840 }, { n: 4, p: 'Pop corn mediano', u: 402, v: 3980 }, { n: 5, p: 'Peluche astronauta', u: 58, v: 2320 }] },
        { t: 'Ventas por vendedor', tipo: 'hbarras', dinero: true, datos: [['Lucía Ramos', 21400], ['Jorge Salas', 17800], ['Rosa Quispe', 12100], ['Equipo eventos', 11010]] },
        { t: 'Horas punta', sub: 'Tickets por hora', tipo: 'barras', datos: [['10', 12], ['12', 28], ['14', 35], ['16', 52], ['18', 44], ['20', 19]] },
      ],
    }, {
      id: 'finanzas', t: 'Finanzas', vista: 'tablero',
      kpis: [{ l: 'Venta neta (real)', v: 'S/ 62,310' }, { l: 'IGV (18%)', v: 'S/ 11,216' }, { l: 'Egresos', v: 'S/ 21,480', tono: 'warn' }, { l: 'Utilidad final', v: 'S/ 29,614', tono: 'ok', h: 'Margen neto 47.5%' }],
      bloques: [
        { t: 'Mix de ingresos PEN', tipo: 'hbarras', dinero: true, datos: [['Taquilla', 28400], ['Eventos', 21300], ['Cafetería', 9800], ['Merch', 2810]] },
        { t: 'Gastos y mermas', tipo: 'hbarras', dinero: true, datos: [['Planilla', 11800], ['Insumos cafetería', 4200], ['Mantenimiento', 3100], ['Mermas', 1380], ['Servicios', 1000]] },
      ],
    }],
  };
})();

/* ==== lote c ==== */
/* Datos de ejemplo · lote C (solo frontend, sin backend). */
(() => {
  const M = window.MODULOS;
  const SEDES = ['Todas las sedes', 'La Molina', 'Primavera'];
  const soloSN = (o) => ({ ...o, soloMarca: 'supernova' });

  const clientes = [
    { cliente: 'Mariela Quispe Rojas', documento: 'DNI 74821635', visitas: 6, ciclo: 1, premios: '1 disponible · 6 horas gratis', ultimo: '2026-12-07', estado: 'Sin pendientes', segmento: 'Con premios', rango: '4 a 7', sede: 'Primavera', celular: '900111201', correo: 'mariela.quispe@example.com' },
    { cliente: 'Diego Salazar Huamán', documento: 'DNI 70843526', visitas: 2, ciclo: 1, premios: 'Sin premios pendientes', ultimo: '2026-12-08', estado: 'Registrado hoy', segmento: 'Ingresaron hoy', rango: '1 a 3', sede: 'La Molina', celular: '900111202', correo: 'diego.salazar@example.com' },
    { cliente: 'Rocío Cárdenas León', documento: 'DNI 46781239', visitas: 7, ciclo: 1, premios: '6 horas gratis · canjeado', ultimo: '2026-12-06', estado: 'Sin pendientes', segmento: '', rango: 'A una visita del premio', sede: 'Primavera', celular: '900111203', correo: 'rocio.cardenas@example.com' },
    { cliente: 'Luis Paredes Soto', documento: 'DNI 42367815', visitas: 0, ciclo: 2, premios: '1 disponible · Full Day', ultimo: '2026-12-05', estado: 'Sin pendientes', segmento: 'Con premios', rango: 'Sin visitas', sede: 'Primavera', celular: '900111204', correo: 'luis.paredes@example.com' },
    { cliente: 'Ana Lucía Gamarra', documento: 'DNI 76321485', visitas: 3, ciclo: 1, premios: 'Sin premios pendientes', ultimo: '2026-12-04', estado: 'Sin pendientes', segmento: '', rango: 'A una visita del premio', sede: 'La Molina', celular: '900111205', correo: 'ana.gamarra@example.com' },
    { cliente: 'Renato Chumpitaz Vera', documento: 'DNI 71683542', visitas: 1, ciclo: 1, premios: 'Sin premios pendientes', ultimo: '2026-12-08', estado: 'Registrado hoy', segmento: 'Ingresaron hoy', rango: '1 a 3', sede: 'Primavera', celular: '900111206', correo: 'renato.chumpitaz@example.com' },
    { cliente: 'Valeria Medina Torres', documento: 'DNI 75843216', visitas: 5, ciclo: 1, premios: 'Historial por revisar', ultimo: '2026-11-30', estado: 'Por revisar', segmento: '', rango: '4 a 7', sede: 'Primavera', celular: '900111207', correo: 'valeria.medina@example.com' },
    { cliente: 'Jorge Alarcón Peña', documento: 'DNI 43762158', visitas: 0, ciclo: 1, premios: 'Sin premios pendientes', ultimo: '2026-12-08', estado: 'Registrado hoy', segmento: 'Ingresaron hoy', rango: 'Sin visitas', sede: 'La Molina', celular: '900111208', correo: 'jorge.alarcon@example.com' },
  ];
  // El renderizador compara filtros por igualdad: las categorías de visitas son excluyentes.
  // Los próximos hitos (3 y 7) se agrupan en «A una visita del premio».
  clientes.forEach((c, i) => {
    const total = (c.ciclo - 1) * 8 + c.visitas;
    c.total = total;
    const premio = i === 0 ? [['6 horas gratis', 'Ciclo 1 · visita 4 · 2026-12-03', 'Disponible']]
      : i === 2 ? [['6 horas gratis', 'Ciclo 1 · visita 4 · canje 2026-12-02', 'Canjeado']]
      : i === 3 ? [['6 horas gratis', 'Ciclo 1 · visita 4 · canje 2026-11-28', 'Canjeado'], ['Full Day', 'Ciclo 1 · visita 8 · 2026-12-05', 'Disponible']]
      : i === 6 ? [['6 horas gratis', 'Validar el historial antes del canje', 'Por revisar']]
      : [['Todavía sin premios', 'Visita 4: 6 horas gratis · visita 8: Full Day']];
    // Seis ingresos por ficha; los gratuitos se muestran sin incrementar el ciclo.
    const ingresos = Array.from({ length: 6 }, (_, j) => {
      const dia = new Date(c.ultimo + 'T12:00:00Z');
      dia.setUTCDate(dia.getUTCDate() - j);
      const fecha = dia.toISOString().slice(0, 10);
      const ordinal = total - j;
      const acumula = ordinal > 0;
      return { fecha, ingreso: acumula ? 'Visita #' + ordinal : 'Ingreso gratuito · no acumula', sede: c.sede, usuario: ['Lucía Ramos', 'Jorge Salas', 'Rosa Quispe'][i % 3], estado: 'Registrado' };
    });
    c.extra = [
      { t: 'Premios y canjes', icono: 'star', tipo: 'lista', items: premio },
      { t: 'Historial de ingresos', icono: 'cal', tipo: 'tabla', sub: 'Últimos 6 ingresos · los gratuitos no acumulan visitas.', columnas: [{ t: 'Fecha', k: 'fecha', tipo: 'fecha' }, { t: 'Ingreso', k: 'ingreso' }, { t: 'Sede', k: 'sede' }, { t: 'Registrado por', k: 'usuario', tipo: 'usuario' }, { t: 'Estado', k: 'estado', tipo: 'estado' }], filas: ingresos },
    ];
  });

  M.clientes = {
    titulo: 'Clientes', area: 'Clientes', subtitulo: 'Directorio, ingresos y premios por ciclos de 8 visitas.',
    acciones: [{ t: 'Exportar Excel', tipo: 'excel', archivo: 'Clientes-y-visitas' }, { t: 'Registrar ingreso', icono: 'scan', abre: 'ingreso' }, { t: 'Nuevo cliente B2B', abre: 'b2b' }, { t: 'Nuevo cliente', tipo: 'primary', abre: 'cliente' }],
    tabs: [{
      id: 'visitas', t: 'Visitas y premios', vista: 'tabla', panel: 'Cada visita cuenta',
      panelSub: '4 visitas: 6 horas gratis · 8 visitas: Full Day y nuevo ciclo. Una visita por día; los ingresos gratuitos no acumulan.',
      kpis: [{ l: 'Clientes registrados', v: '8' }, { l: 'Visitas de hoy', v: '2', h: 'Más 1 ingreso gratuito · 2026-12-08' }, { l: 'Premios disponibles', v: '2', h: '1 de 6 horas gratis y 1 Full Day', tono: 'ok' }],
      filtros: [{ tipo: 'buscar', ph: 'Buscar por nombre o documento' }, { tipo: 'seg', campo: 'segmento', opciones: ['Todos', 'Con premios', 'Ingresaron hoy'] }, { tipo: 'select', l: 'Visitas del ciclo', campo: 'rango', opciones: ['Todas las visitas', 'Sin visitas', '1 a 3', '4 a 7', 'A una visita del premio'] }, { tipo: 'select', l: 'Sede del último ingreso', campo: 'sede', opciones: SEDES }],
      columnas: [{ t: 'Cliente', k: 'cliente', tipo: 'principal', sub: 'documento' }, { t: 'Progreso del ciclo', k: 'visitas', tipo: 'progreso' }, { t: 'Premios', k: 'premios' }, { t: 'Último ingreso', k: 'ultimo', tipo: 'fecha' }, { t: 'Estado', k: 'estado', tipo: 'estado' }, { t: '', k: '', tipo: 'ver' }],
      filas: clientes,
      detalle: { titulo: 'cliente', sub: 'documento', secciones: [
        { t: 'Resumen del cliente', icono: 'user', kv: [['Documento', 'documento'], ['Celular', 'celular'], ['Correo', 'correo'], ['Última sede', 'sede']] },
        { t: 'Visitas y recompensas', icono: 'star', kv: [['Ciclo actual', 'ciclo'], ['Visitas del ciclo', 'visitas'], ['Visitas acumuladas', 'total'], ['Premios', 'premios'], ['Estado', 'estado']] },
      ], acciones: [{ t: 'Cerrar', cerrar: true }, { t: 'Revisar canje', icono: 'star', aviso: 'Validar el premio disponible y la sede antes de confirmar el canje (simulado).' }, { t: 'Editar ficha', icono: 'edit' }] },
    }, {
      id: 'directorio', t: 'Directorio y facturación', vista: 'tabla',
      kpis: [{ l: 'Clientes B2B', v: '6' }, { l: 'Activos y estratégicos', v: '4' }, { l: 'Clientes observados', v: '1', tono: 'warn', h: 'Revisar condiciones antes de facturar' }],
      filtros: [{ tipo: 'buscar', ph: 'Razón social, RUC o contacto' }, { tipo: 'select', l: 'Estado comercial', campo: 'estado', opciones: ['Todos los estados', 'Prospecto', 'Cliente activo', 'Estratégico', 'Observado · riesgo'] }],
      columnas: [{ t: 'Cliente', k: 'cliente', tipo: 'principal', sub: 'direccion' }, { t: 'Documento', k: 'documento' }, { t: 'Contactos', k: 'contacto', sub: 'correo' }, { t: 'Facturación', k: 'frecuencia', sub: 'credito' }, { t: 'Estado comercial', k: 'estado', tipo: 'estado' }, { t: '', k: '', tipo: 'ver' }],
      filas: [
        { cliente: 'Eventos Valle Claro SAC', documento: '20604578123', direccion: 'Av. Los Cedros 245 · Ate', contacto: 'Paola Rivas', correo: 'paola@valleclaro.example.com', frecuencia: 'Mensual', credito: '30 días de crédito', estado: 'Estratégico', oc: 'Sí', hes: 'Sí', moneda: 'PEN', cobranza: 'cobranza@valleclaro.example.com' },
        { cliente: 'Colegio Nuevo Horizonte SAC', documento: '20603289145', direccion: 'Jr. Los Álamos 180 · San Miguel', contacto: 'César Luján', correo: 'cesar@horizonte.example.com', frecuencia: 'Por servicio', credito: '0 días · contado', estado: 'Cliente activo', oc: 'Sí', hes: 'No', moneda: 'PEN', cobranza: 'pagos@horizonte.example.com' },
        { cliente: 'Servicios Brisa Norte SAC', documento: '20607842136', direccion: 'Av. Las Palmeras 520 · Independencia', contacto: 'Milagros Cueva', correo: 'milagros@brisanorte.example.com', frecuencia: 'Quincenal', credito: '15 días de crédito', estado: 'Cliente activo', oc: 'Sí', hes: 'Sí', moneda: 'PEN', cobranza: 'pagos@brisanorte.example.com' },
        { cliente: 'Talleres Killa Sur SAC', documento: '20605192384', direccion: 'Jr. Las Lomas 132 · Ate', contacto: 'Óscar Benavides', correo: 'oscar@killasur.example.com', frecuencia: 'Manual', credito: '0 días · contado', estado: 'Prospecto', oc: 'No', hes: 'No', moneda: 'PEN', cobranza: 'admin@killasur.example.com' },
        { cliente: 'Distribuidora Loma Verde SAC', documento: '20606731482', direccion: 'Av. El Parque 680 · San Miguel', contacto: 'Teresa Huerta', correo: 'teresa@lomaverde.example.com', frecuencia: 'Mensual', credito: '45 días de crédito', estado: 'Observado · riesgo', oc: 'Sí', hes: 'Sí', moneda: 'PEN', cobranza: 'pagos@lomaverde.example.com' },
        { cliente: 'Consultora Inti Azul SAC', documento: '20608312745', direccion: 'Calle Los Pinos 410 · Los Olivos', contacto: 'Bruno Palomino', correo: 'bruno@intiazul.example.com', frecuencia: 'Semanal', credito: '7 días de crédito', estado: 'Cliente activo', oc: 'No', hes: 'Sí', moneda: 'USD', cobranza: 'admin@intiazul.example.com' },
      ],
      detalle: { titulo: 'cliente', sub: 'documento', secciones: [
        { t: 'Datos del cliente', icono: 'user', kv: [['RUC', 'documento'], ['Dirección fiscal', 'direccion'], ['Contacto', 'contacto'], ['Correo', 'correo']] },
        { t: 'Facturación y cobranza', icono: 'money', kv: [['Frecuencia', 'frecuencia'], ['Crédito', 'credito'], ['Requiere OC/OS', 'oc'], ['Requiere HES', 'hes'], ['Moneda habitual', 'moneda'], ['Correo de cobranza', 'cobranza']] },
        { t: 'Gestión comercial', icono: 'doc', kv: [['Estado comercial', 'estado']] },
      ], acciones: [{ t: 'Cerrar', cerrar: true }, { t: 'Editar ficha', icono: 'edit' }, { t: 'Revisar condiciones', icono: 'doc' }] },
    }],
    formularios: {
      ingreso: { titulo: 'Registrar ingreso', sub: 'Una visita que acumula por cliente al día. El ingreso gratuito no suma visitas ni canjea un premio automáticamente.', enviar: 'Confirmar ingreso', secciones: [
        { t: 'Cliente e ingreso', icono: 'scan', campos: [{ l: 'Cliente', tipo: 'select', opciones: clientes.map(c => c.cliente + ' · ' + c.documento) }, { l: 'Sede del ingreso', tipo: 'select', opciones: SEDES.slice(1) }, { l: 'Tipo de ingreso', tipo: 'select', opciones: ['Visita que acumula', 'Ingreso gratuito · no acumula'] }, { l: 'Fecha', tipo: 'date', v: '2026-12-08', readonly: true }] },
      ] },
      cliente: { titulo: 'Nuevo cliente', enviar: 'Guardar cliente', secciones: [
        { t: 'Identificación', icono: 'user', campos: [{ l: 'Tipo de documento', tipo: 'select', opciones: ['DNI', 'Carné de extranjería'] }, { l: 'Número de documento', ph: '8 dígitos para DNI' }, { l: 'Nombres', ph: 'Nombres del cliente' }, { l: 'Apellidos', ph: 'Apellidos del cliente' }] },
        { t: 'Contacto', icono: 'chat', campos: [{ l: 'Celular', tipo: 'tel', ph: '9 dígitos' }, { l: 'Correo', tipo: 'email', opcional: true }, { l: 'Consentimiento de contacto', tipo: 'select', opciones: ['Pendiente', 'Otorgado', 'No otorgado'] }, { l: 'Sede', tipo: 'select', opciones: SEDES.slice(1) }] },
      ] },
      b2b: { titulo: 'Nuevo cliente B2B', enviar: 'Guardar ficha', secciones: [
        { t: 'Datos del cliente', icono: 'user', campos: [{ l: 'Razón social / nombre comercial', full: true }, { l: 'RUC', ph: '11 dígitos' }, { l: 'DNI / CE si aplica', opcional: true }, { l: 'Teléfono / WhatsApp', tipo: 'tel' }, { l: 'Correo principal', tipo: 'email' }, { l: 'Dirección fiscal / distrito', full: true }] },
        { t: 'Facturación B2B / OC-HES', icono: 'money', campos: [{ l: 'Exige OC/OS', tipo: 'select', opciones: ['No', 'Sí'] }, { l: 'Exige HES / acta de conformidad', tipo: 'select', opciones: ['No', 'Sí'] }, { l: 'Frecuencia de facturación', tipo: 'select', opciones: ['Manual', 'Mensual', 'Quincenal', 'Semanal', 'Por servicio'] }, { l: 'Día sugerido', tipo: 'number', v: 15 }, { l: 'Días de crédito', tipo: 'number', v: 30 }, { l: 'Moneda habitual', tipo: 'select', opciones: ['PEN', 'USD', 'Mixta'] }, { l: 'Correos de facturación y cobranza', full: true }, { l: 'Notas de facturación', tipo: 'textarea', opcional: true, full: true }] },
        { t: 'Gestión comercial', icono: 'doc', campos: [{ l: 'Estado comercial', tipo: 'select', opciones: ['Prospecto', 'Cliente activo', 'Estratégico', 'Observado · riesgo'] }, { l: 'Contacto comercial' }, { l: 'Correo comercial', tipo: 'email' }, { l: 'Contacto administrativo' }] },
      ] },
    },
  };

  M.crm = {
    titulo: 'CRM / Leads', area: 'Clientes', subtitulo: 'Prospectos, reservas y atención comercial en un solo espacio.',
    acciones: [{ t: 'Exportar Excel', tipo: 'excel', archivo: 'CRM-Leads-y-reservas' }, { t: 'Nuevo lead', tipo: 'primary', abre: 'lead' }],
    tabs: [{
      id: 'leads', t: 'Leads y reservas', vista: 'tabla',
      kpis: [{ l: 'Leads registrados', v: '6' }, { l: 'En gestión', v: '4', h: 'Nuevo, contactado, cotizado y seguimiento' }, { l: 'Reservas ganadas', v: '1', tono: 'ok' }, { l: 'Con pago pendiente', v: '4', tono: 'warn' }],
      filtros: [{ tipo: 'buscar', ph: 'Cliente, contacto, evento o reserva' }, { tipo: 'select', l: 'Sede', campo: 'sede', opciones: SEDES }, { tipo: 'select', l: 'Estado del lead', campo: 'estado', opciones: ['Todos los estados', 'Nuevo', 'Contactado', 'Cotizado', 'Seguimiento', 'Ganado', 'Perdido'] }, { tipo: 'select', l: 'Origen', campo: 'origen', opciones: ['Todos los orígenes', 'WhatsApp', 'Facebook Ads', 'Instagram', 'Página Web', 'Recomendación'] }, { tipo: 'seg', campo: 'pago', opciones: ['Todos', 'Pagado', 'Pago parcial', 'Pendiente'] }],
      columnas: [{ t: 'Cliente / prospecto', k: 'cliente', tipo: 'principal', sub: 'reserva' }, { t: 'Contacto', k: 'contacto' }, { t: 'Origen', k: 'origen' }, { t: 'Evento / paquete', k: 'evento', sub: 'paquete' }, { t: 'Fecha del evento', k: 'fecha', tipo: 'fecha' }, { t: 'Estado de pago', k: 'pago', tipo: 'estado' }, { t: 'Estado del lead', k: 'estado', tipo: 'estado' }, { t: 'Vendedor', k: 'vendedor', tipo: 'usuario' }, { t: '', k: '', tipo: 'ver' }],
      filas: [
        { cliente: 'Mariela Quispe Rojas', reserva: 'L-0261', contacto: '900111201', origen: 'WhatsApp', evento: 'Cumpleaños de Mateo', paquete: 'Galaxia', fecha: '2026-12-20', pago: 'Pendiente', estado: 'Nuevo', vendedor: 'Lucía Ramos', sede: 'Primavera', sala: 'Galaxia', personas: 20, total: 1200, abonado: 0, saldo: 1200, notas: 'Confirmar horario y temática.' },
        { cliente: 'Diego Salazar Huamán', reserva: 'L-0262', contacto: '900111202', origen: 'Facebook Ads', evento: 'Cumpleaños de Thiago', paquete: 'Órbita', fecha: '2026-12-18', pago: 'Pendiente', estado: 'Contactado', vendedor: 'Jorge Salas', sede: 'La Molina', sala: 'Órbita', personas: 15, total: 900, abonado: 0, saldo: 900, notas: 'Solicita opciones para 15 personas.' },
        { cliente: 'Rocío Cárdenas León', reserva: 'L-0263', contacto: '900111203', origen: 'Instagram', evento: 'Cumpleaños de Valentina', paquete: 'Nebulosa', fecha: '2026-12-19', pago: 'Pendiente', estado: 'Cotizado', vendedor: 'Rosa Quispe', sede: 'Primavera', sala: 'Nebulosa', personas: 25, total: 1500, abonado: 0, saldo: 1500, notas: 'Cotización enviada el 2026-12-07.' },
        { cliente: 'Eventos Valle Claro SAC', reserva: 'R-0264', contacto: 'Paola Rivas · 900111210', origen: 'Página Web', evento: 'Integración corporativa', paquete: 'Full Day corporativo', fecha: '2026-12-15', pago: 'Pago parcial', estado: 'Seguimiento', vendedor: 'Lucía Ramos', sede: 'Primavera', sala: 'Salón principal', personas: 60, total: 3600, abonado: 1800, saldo: 1800, notas: 'Anticipo del 50 % confirmado; solicitar OC.' },
        { cliente: 'Ana Lucía Gamarra', reserva: 'R-0265', contacto: '900111205', origen: 'Recomendación', evento: 'Cumpleaños de Luciana', paquete: 'Galaxia', fecha: '2026-12-13', pago: 'Pagado', estado: 'Ganado', vendedor: 'Jorge Salas', sede: 'La Molina', sala: 'Galaxia', personas: 22, total: 1320, abonado: 1320, saldo: 0, notas: 'Pago confirmado. Revisar lista de invitados.' },
        { cliente: 'Renato Chumpitaz Vera', reserva: 'L-0266', contacto: '900111206', origen: 'WhatsApp', evento: 'Salida familiar', paquete: 'Entrada general 2 h', fecha: '2026-11-29', pago: 'Pendiente', estado: 'Perdido', vendedor: 'Rosa Quispe', sede: 'Primavera', sala: 'Parque', personas: 8, total: 360, abonado: 0, saldo: 360, notas: 'No continuó por cambio de fecha.' },
      ],
      detalle: { titulo: 'cliente', sub: 'reserva', secciones: [
        { t: 'Contacto y seguimiento', icono: 'user', kv: [['Contacto', 'contacto'], ['Origen', 'origen'], ['Estado', 'estado'], ['Vendedor', 'vendedor'], ['Notas', 'notas']] },
        { t: 'Evento y salas', icono: 'cal', kv: [['Evento', 'evento'], ['Fecha', 'fecha'], ['Sede', 'sede'], ['Sala', 'sala'], ['Paquete', 'paquete'], ['Personas', 'personas']] },
        { t: 'Presupuesto y pagos', icono: 'money', kv: [['Total', 'total', 'dinero'], ['Abonado', 'abonado', 'dinero'], ['Saldo', 'saldo', 'dinero'], ['Estado de pago', 'pago']] },
      ], acciones: [{ t: 'Cerrar', cerrar: true }, { t: 'Editar lead', icono: 'edit' }, { t: 'Revisar pagos', icono: 'money', aviso: 'Revisión de pagos simulada; no se confirma ni cobra un importe real.' }] },
    }, {
      id: 'conversaciones', t: 'Conversaciones', vista: 'chat',
      kpis: [{ l: 'Conversaciones', v: '6' }, { l: 'Sin leer', v: '5', h: 'Mensajes en 3 conversaciones', tono: 'warn' }, { l: 'Primera respuesta media', v: '4 min', h: 'Datos de demostración' }],
      hilos: [
        { nombre: 'Mariela Quispe Rojas', canal: 'WhatsApp', ultimo: '¿Hay sala para el 20?', hora: '12:40', sinLeer: 2, estado: 'Pendiente', mensajes: [{ t: 'Hola, quisiera celebrar el cumpleaños de Mateo.', h: '12:38', yo: false }, { t: '¿Hay sala para el 20?', h: '12:40', yo: false }], ctx: [['Visitas acumuladas', '6 · ciclo 1'], ['Premios pendientes', '6 horas gratis'], ['Reserva vinculada', 'Lead L-0261 · sin reserva confirmada'], ['Consentimiento', 'Otorgado'], ['Responsable', 'Lucía Ramos']] },
        { nombre: 'Diego Salazar Huamán', canal: 'Messenger', ultimo: 'Seríamos 15 personas.', hora: '12:25', sinLeer: 1, estado: 'Contactado', mensajes: [{ t: 'Vi el anuncio de cumpleaños.', h: '12:18', yo: false }, { t: '¿Para cuántas personas deseas cotizar?', h: '12:21', yo: true }, { t: 'Seríamos 15 personas.', h: '12:25', yo: false }], ctx: [['Visitas acumuladas', '2 · ciclo 1'], ['Premios pendientes', 'Ninguno'], ['Reserva vinculada', 'Lead L-0262'], ['Consentimiento', 'Otorgado'], ['Responsable', 'Jorge Salas']] },
        { nombre: 'Rocío Cárdenas León', canal: 'Instagram', ultimo: 'Revisaré la cotización.', hora: '12:10', sinLeer: 0, estado: 'Cotizado', mensajes: [{ t: 'Busco un paquete para 25 personas.', h: '12:02', yo: false }, { t: 'Preparamos la propuesta de Nebulosa para tu revisión.', h: '12:06', yo: true }, { t: 'Revisaré la cotización.', h: '12:10', yo: false }], ctx: [['Visitas acumuladas', '7 · ciclo 1'], ['Premios pendientes', 'Ninguno · 6 horas ya canjeado'], ['Reserva vinculada', 'Lead L-0263'], ['Consentimiento', 'Otorgado'], ['Responsable', 'Rosa Quispe']] },
        { nombre: 'Paola Rivas', canal: 'WhatsApp', ultimo: 'Adjuntaremos la OC.', hora: '11:50', sinLeer: 2, estado: 'Seguimiento', mensajes: [{ t: 'El anticipo de la integración ya está confirmado.', h: '11:42', yo: true }, { t: 'Adjuntaremos la OC.', h: '11:50', yo: false }], ctx: [['Visitas acumuladas', 'No aplica · cliente B2B'], ['Premios pendientes', 'No aplica'], ['Reserva vinculada', 'R-0264 · anticipo 50 %'], ['Consentimiento', 'Otorgado'], ['Responsable', 'Lucía Ramos']] },
        { nombre: 'Ana Lucía Gamarra', canal: 'Instagram', ultimo: '¡Gracias, confirmado!', hora: '11:30', sinLeer: 0, estado: 'Completado', mensajes: [{ t: 'La reserva del 13 figura pagada.', h: '11:25', yo: true }, { t: '¡Gracias, confirmado!', h: '11:30', yo: false }], ctx: [['Visitas acumuladas', '3 · ciclo 1'], ['Premios pendientes', 'Ninguno'], ['Reserva vinculada', 'R-0265 · pagada'], ['Consentimiento', 'Otorgado'], ['Responsable', 'Jorge Salas']] },
        { nombre: 'Renato Chumpitaz Vera', canal: 'WhatsApp', ultimo: 'Por ahora no continuaremos.', hora: '10:45', sinLeer: 0, estado: 'Cerrado', mensajes: [{ t: 'Por ahora no continuaremos.', h: '10:40', yo: false }, { t: 'Gracias por avisar. Dejamos registrada tu decisión.', h: '10:45', yo: true }], ctx: [['Visitas acumuladas', '1 · ciclo 1'], ['Premios pendientes', 'Ninguno'], ['Reserva vinculada', 'Lead L-0266 · perdido'], ['Consentimiento', 'No otorgado para seguimiento'], ['Responsable', 'Rosa Quispe']] },
      ],
    }, {
      id: 'agentes', t: 'Agentes', vista: 'tarjetas', nota: 'Equipo ficticio de atención. Las respuestas del asistente se revisan antes de usarse.',
      tarjetas: [
        { t: 'Lucía Ramos', icono: 'user', badge: 'Activo', kv: [['Rol', 'Supervisora comercial'], ['Conversaciones abiertas', '2'], ['Tiempo de respuesta', '3 min'], ['Estado', 'Disponible · Primavera']] },
        { t: 'Jorge Salas', icono: 'user', badge: 'Activo', kv: [['Rol', 'Asesor de reservas'], ['Conversaciones abiertas', '1'], ['Tiempo de respuesta', '4 min'], ['Estado', 'Disponible · La Molina']] },
        { t: 'Rosa Quispe', icono: 'user', badge: 'Activo', kv: [['Rol', 'Asesora de atención'], ['Conversaciones abiertas', '1'], ['Tiempo de respuesta', '5 min'], ['Estado', 'Disponible · Primavera']] },
      ],
    }, {
      id: 'operacion', t: 'Operación', vista: 'tablero',
      kpis: [{ l: 'Conversaciones abiertas', v: '4' }, { l: 'Pendientes de primera respuesta', v: '1', tono: 'warn' }, { l: 'Propuestas por revisar', v: '2', tono: 'warn' }, { l: 'Mensajes enviados al exterior', v: '0', h: 'Modo demostración' }],
      bloques: [{ t: 'Conversaciones por canal', tipo: 'hbarras', datos: [['WhatsApp', 3], ['Instagram', 2], ['Messenger', 1]] }, { t: 'Cola actual', tipo: 'lista', items: [['Mariela Quispe', 'WhatsApp · Lucía Ramos · primera respuesta', 'Pendiente'], ['Diego Salazar', 'Messenger · Jorge Salas · propuesta', 'En revisión'], ['Rocío Cárdenas', 'Instagram · Rosa Quispe · propuesta', 'En revisión'], ['Paola Rivas', 'WhatsApp · Lucía Ramos · solicitar OC', 'Seguimiento']] }],
    }, {
      id: 'reglas', t: 'Reglas de atención', vista: 'tarjetas',
      tarjetas: [
        { t: 'Anticipo confirmado del 50 %', icono: 'money', badge: 'Activa', kv: [['Ingreso a reservas', 'Desde el 50 % de la cotización confirmado'], ['Fuente', 'Confirmación de cobros'], ['Anticipo', 'Se importa una sola vez']] },
        { t: 'Identidad y consentimiento', icono: 'shield', badge: 'Activa', items: [['Vincular al cliente correcto', 'Revisar identidad antes de preparar una propuesta'], ['Confirmar consentimiento', 'Sin consentimiento no se prepara un seguimiento']] },
        { t: 'Derivación al equipo', icono: 'user', badge: 'En prueba', kv: [['Motivos', 'Reclamos, identidad ambigua o datos por revisar'], ['Responsable propuesto', 'Supervisora comercial'], ['Alcance', 'Propuesta pendiente de aprobación']] },
        { t: 'Horario de atención', icono: 'cal', badge: 'En prueba', kv: [['Horario propuesto', '10:00 a 20:00 · hora de Lima'], ['Primera respuesta propuesta', 'Hasta 10 minutos'], ['Fuera de horario', 'Queda pendiente para el equipo']] },
      ],
    }, {
      id: 'conexiones', t: 'Conexiones', vista: 'tarjetas', nota: 'No se envían mensajes. No hay servicios externos conectados en este mockup.',
      tarjetas: [{ t: 'WhatsApp Business', icono: 'chat', badge: 'Desconectado', texto: 'Pendiente validar cuenta y número de pruebas. No se envían mensajes.' }, { t: 'Meta (Facebook/Instagram)', icono: 'link', badge: 'Modo demostración', texto: 'Las conversaciones de Instagram y Messenger son ficticias. No se envían mensajes.' }, { t: 'Correo', icono: 'send', badge: 'Desconectado', texto: 'Sin cuenta vinculada. No se envían correos ni notificaciones.' }],
    }, {
      id: 'piloto', t: 'Preparación del piloto', vista: 'tablero',
      kpis: [{ l: 'Revisiones completadas', v: '2 de 5', h: 'Solo escenario de demostración' }, { l: 'Revisiones pendientes', v: '3', tono: 'warn' }, { l: 'Canales reales habilitados', v: '0' }],
      bloques: [{ t: 'Checklist del piloto', icono: 'check', tipo: 'lista', span: true, items: [['Accesos y responsables', 'Equipo ficticio y roles identificados', 'Completado'], ['Agente y conversación', 'Ejemplos de revisión y toma de control humano', 'Completado'], ['Canal, archivos y cobros', 'Validar número, imágenes, PDF, audio y fuente de pagos', 'Pendiente'], ['Reserva y recuperación', 'Probar el umbral de 50 %, anticipo único y restauración', 'Pendiente'], ['Aprobación operativa', 'Definir responsable, horario y alcance del piloto real', 'Pendiente']] }, { t: 'Alcance de la revisión', tipo: 'nota', texto: 'Esta lista muestra datos de ejemplo. Completarla aquí no activa conexiones ni certifica un piloto real.' }],
    }, {
      id: 'guia', t: 'Cómo trabajar', vista: 'tarjetas',
      tarjetas: [{ t: '1. Identifica al cliente', icono: 'user', texto: 'Abre la conversación, verifica la identidad y vincula la ficha correcta. Revisa sus visitas, premios y consentimiento.' }, { t: '2. Revisa la respuesta', icono: 'chat', texto: 'Lee la propuesta antes de usarla. Toma el control o pausa al asistente cuando el caso requiera atención humana.' }, { t: '3. Prepara la solicitud', icono: 'cal', texto: 'Completa fecha, personas, sede, salas y paquete. Revisa la cotización con el cliente.' }, { t: '4. Confirma el anticipo', icono: 'money', texto: 'Verifica el pago en la fuente de cobros. Un mensaje o una imagen del comprobante no confirma un pago por sí solo.' }, { t: '5. Continúa en reservas', icono: 'doc', texto: 'Al alcanzar el 50 % confirmado, continúa en Leads y reservas. Conserva el anticipo vinculado y evita registrarlo otra vez.' }],
    }],
    formularios: {
      lead: { titulo: 'Nuevo lead', enviar: 'Guardar lead', secciones: [
        { t: 'Contacto', icono: 'user', campos: [{ l: 'Nombre / razón social', full: true }, { l: 'Celular', tipo: 'tel' }, { l: 'Correo', tipo: 'email', opcional: true }, { l: 'Origen', tipo: 'select', opciones: ['WhatsApp', 'Facebook Ads', 'Instagram', 'Página Web', 'Recomendación'] }, { l: 'Documento', opcional: true }] },
        { t: 'Evento, fecha y salas', icono: 'cal', campos: [{ l: 'Tipo de evento', tipo: 'select', opciones: ['Cumpleaños', 'Evento corporativo', 'Taquilla'] }, { l: 'Nombre del cumpleañero / evento' }, { l: 'Sede', tipo: 'select', opciones: SEDES.slice(1) }, { l: 'Salas / espacios', ph: 'Indica las salas solicitadas' }, { l: 'Cantidad de personas', tipo: 'number', v: 15 }, { l: 'Fecha tentativa', tipo: 'date', v: '2026-12-20' }, { l: 'Hora de inicio', tipo: 'time', v: '15:00' }, { l: 'Hora de fin', tipo: 'time', v: '18:00' }] },
        { t: 'Paquetes y presupuesto', icono: 'box', campos: [{ l: 'Paquete principal', tipo: 'select', opciones: ['Galaxia', 'Órbita', 'Nebulosa', 'Full Day corporativo', 'Entrada general 2 h'] }, { l: 'Cantidad del paquete', tipo: 'number', v: 15 }, { l: 'Productos y servicios adicionales', tipo: 'textarea', opcional: true, full: true }, { l: 'Presupuesto estimado (S/)', tipo: 'number', v: 900 }, { l: 'Descuento (S/)', tipo: 'number', v: 0 }, { l: 'Motivo del descuento', opcional: true }] },
        { t: 'Seguimiento', icono: 'doc', campos: [{ l: 'Estado del lead', tipo: 'select', opciones: ['Nuevo', 'Contactado', 'Cotizado', 'Seguimiento', 'Ganado', 'Perdido'] }, { l: 'Vendedor asignado', tipo: 'select', opciones: ['Lucía Ramos', 'Jorge Salas', 'Rosa Quispe'] }, { l: 'Próximo contacto', tipo: 'date', v: '2026-12-09' }, { l: 'Notas internas', tipo: 'textarea', opcional: true, full: true }] },
      ] },
    },
  };

  const seguridad = { t: 'Seguridad', icono: 'lock', campos: [{ l: 'Contraseña actual', tipo: 'password' }, { l: 'Nueva contraseña', tipo: 'password' }, { l: 'Confirmar nueva contraseña', tipo: 'password' }] };
  M.perfil = {
    titulo: 'Mi perfil', area: 'Cuenta', subtitulo: 'Actualiza tu información personal y laboral.',
    acciones: [{ t: 'Cambiar mi contraseña', icono: 'lock', abre: 'clave' }],
    tabs: [{ id: 'datos', t: 'Mis datos', vista: 'formulario', enviar: 'Guardar cambios', secciones: [
      { t: 'Datos personales', icono: 'user', campos: [{ l: 'Nombres', v: 'Lucía' }, { l: 'Apellidos', v: 'Ramos Salcedo' }, { l: 'Dirección domiciliaria', v: 'Jr. Los Cedros 320 · Ate', full: true }, { l: 'Celular', tipo: 'tel', v: '900111220' }] },
      { t: 'Datos laborales', icono: 'doc', campos: [{ l: 'Cargo', v: 'Supervisora comercial' }, { l: 'Sede asignada', v: 'Primavera', readonly: true }, { l: 'Correo corporativo', tipo: 'email', v: 'lramos@gruposp.pe', readonly: true, full: true }] },
      seguridad,
    ] }],
    formularios: { clave: { titulo: 'Cambiar mi contraseña', sub: 'Simulación de cambio de contraseña; no modifica credenciales reales.', enviar: 'Cambiar contraseña', secciones: [seguridad] } },
  };
})();

/* ==== lote d ==== */
/* Datos de ejemplo · lote D (solo frontend, sin backend). */
(() => {
  const M = window.MODULOS;
  const SEDES = ['Todas las sedes', 'La Molina', 'Primavera'];
  const soloSN = (o) => ({ ...o, soloMarca: 'supernova' });
  const c = (t, k, tipo, sub) => ({ t, k, ...(tipo ? { tipo } : {}), ...(sub ? { sub } : {}) });
  const ver = c('', '', 'ver');
  const excel = (archivo) => ({ t: 'Exportar Excel', tipo: 'excel', archivo });
  const crear = (t, abre) => ({ t, tipo: 'primary', abre });
  const select = (l, campo, opciones) => ({ tipo: 'select', l, campo, opciones });
  const filtroSede = () => select('Sede', 'sede', SEDES);
  const filtroMoneda = () => select('Moneda', 'moneda', ['Todas las monedas', 'PEN', 'USD']);
  const estados = (valores) => select('Estado', 'estado', ['Todos los estados', ...valores]);
  const buscar = (ph) => ({ tipo: 'buscar', ph });
  const campo = (l, tipo = 'text', v = '') => ({ l, tipo, v });
  const opciones = (l, valores) => ({ l, tipo: 'select', opciones: valores });
  const sede = () => opciones('Sede', SEDES.slice(1));
  const moneda = () => opciones('Moneda', ['PEN', 'USD']);
  const seccion = (t, icono, campos) => ({ t, icono, campos });
  const kv = (t, icono, pares) => ({ t, icono, kv: pares });
  const detalle = (titulo, sub, secciones, acciones = []) => ({ titulo, sub, secciones, acciones: [{ t: 'Cerrar', cerrar: true }, ...acciones] });
  const personas = ['Lucía Ramos', 'Jorge Salas', 'Rosa Quispe'];
  const revision = ['Pendiente de revisión', 'Aprobado', 'Rechazado'];

  const presupuestos = [
    ['PRE-001', 'Primavera', 'PEN', 3, 2, 48000, 16800, 6200, 'Pendiente de aprobación', 'Refuerzo de campaña navideña'],
    ['PRE-002', 'La Molina', 'PEN', 2, 1, 42000, 13500, 5500, 'Pendiente de aprobación', 'Reposición de insumos'],
    ['PRE-003', 'Primavera', 'PEN', 2, 1, 39000, 14200, 4800, 'Pendiente de aprobación', 'Mantenimiento preventivo'],
    ['PRE-004', 'Primavera', 'USD', 2, 1, 6000, 1800, 900, 'Pendiente de aprobación', 'Licencias de juegos'],
    ['PRE-005', 'La Molina', 'USD', 2, 1, 5000, 1200, 800, 'Pendiente de aprobación', 'Repuestos importados'],
    ['PRE-006', 'Primavera', 'USD', 2, 1, 4500, 1500, 700, 'Pendiente de aprobación', 'Renovación de soporte'],
    ['PRE-007', 'Primavera', 'PEN', 1, null, null, 0, 0, 'Borrador', 'Regularización de noviembre'],
    ['PRE-008', 'La Molina', 'PEN', 2, 2, 40000, 32800, 1200, 'Aprobado', 'Cierre de campaña de noviembre'],
    ['PRE-009', 'Primavera', 'PEN', 3, 2, 37000, 31100, 1900, 'Rechazado', 'Sustento de ampliación insuficiente'],
  ].map(([codigo, sede, moneda, version, vigente, plan, gasto, comprometido, estado, motivo], i) => ({
    codigo, sede, moneda, version: 'Versión ' + version, vigente: vigente ? 'Versión ' + vigente : 'Sin aprobación',
    periodo: i < 6 ? '2026-12-01' : '2026-11-01', plan, gasto, comprometido,
    disponible: plan === null ? null : plan - gasto - comprometido, estado, motivo,
    responsable: personas[i % 3], fecha: '2026-12-07',
  }));
  const detallePresupuesto = detalle('codigo', 'sede', [
    kv('Sede y versión', 'doc', [['Sede', 'sede'], ['Inicio del período', 'periodo'], ['Moneda', 'moneda'], ['Última versión', 'version'], ['Plan vigente', 'vigente'], ['Estado', 'estado']]),
    kv('Ejecución del plan aprobado', 'money', [['Plan', 'plan', 'dinero'], ['Gasto', 'gasto', 'dinero'], ['Comprometido', 'comprometido', 'dinero'], ['Disponible', 'disponible', 'dinero']]),
    kv('Preparación y revisión', 'user', [['Preparado por', 'responsable'], ['Actualización', 'fecha'], ['Motivo de esta versión', 'motivo']]),
  ], [excel('Ejecucion-del-presupuesto'), { t: 'Revisar versión', icono: 'eye', aviso: 'Se abre la revisión de la última versión con su motivo y sustento (simulado).' }]);
  const tablaPresupuestos = (id, t, filas, kpis) => ({
    id, t, vista: 'tabla', kpis,
    panelSub: 'La ejecución corresponde al plan aprobado; una versión pendiente o rechazada no lo reemplaza.',
    panel: t,
    filtros: [buscar('Código, sede o motivo'), filtroSede(), select('Período', 'periodo', ['Todos los períodos', '2026-11-01', '2026-12-01']), filtroMoneda(), estados(['Borrador', 'Pendiente de aprobación', 'Aprobado', 'Rechazado'])],
    columnas: [c('Presupuesto', 'codigo', 'principal', 'motivo'), c('Sede', 'sede'), c('Período desde', 'periodo', 'fecha'), c('Moneda', 'moneda'), c('Última versión', 'version'), c('Plan aprobado', 'plan', 'dinero'), c('Estado', 'estado', 'estado'), ver],
    filas, detalle: detallePresupuesto,
  });
  M.presupuestos = {
    titulo: 'Presupuestos y Metas', area: 'Finanzas', subtitulo: 'Planes por sede, versiones para Dirección y avance de ventas al 08 dic 2026.',
    acciones: [excel('Presupuestos-y-metas'), { t: 'Nueva meta', icono: 'star', abre: 'meta' }, crear('Crear presupuesto', 'presupuesto')],
    tabs: [
      tablaPresupuestos('mes', 'Presupuestos del mes', presupuestos, [
        { l: 'Presupuestos', v: '9', h: '6 de diciembre · 3 de noviembre' }, { l: 'Por aprobar', v: '6', tono: 'warn' },
        { l: 'Plan diciembre · PEN', v: 'S/ 129,000.00', h: 'Tres sedes · versiones vigentes' }, { l: 'Plan diciembre · USD', v: 'US$ 15,500.00' },
      ]),
      tablaPresupuestos('aprobar', 'Por aprobar', presupuestos.filter((f) => f.estado === 'Pendiente de aprobación'), [
        { l: 'Versiones por revisar', v: '6', tono: 'warn' }, { l: 'Sedes involucradas', v: '3' }, { l: 'Planes vigentes', v: '6', h: 'Continúan hasta aprobar las modificaciones' },
      ]),
      { id: 'metas', t: 'Metas de ventas', vista: 'tablero', kpis: [
        { l: 'Meta de diciembre', v: 'S/ 300,000.00', h: 'Ventas con IGV · PEN' }, { l: 'Venta acumulada', v: 'S/ 93,000.00', h: 'Del 01 al 08 dic' },
        { l: 'Avance conjunto', v: '31%' }, { l: 'Por alcanzar', v: 'S/ 207,000.00' },
      ], bloques: [
        { t: 'Avance de metas por sede (%)', tipo: 'hbarras', datos: [['Primavera · 63,000 / 160,000', 39.38], ['La Molina · 30,000 / 100,000', 30]], sub: 'Porcentaje junto a cada barra; longitud relativa a la sede con mayor avance.' },
        { t: 'Seguimiento comercial', icono: 'star', tipo: 'lista', items: [['Primavera', 'Lucía Ramos · campaña Navidad y convenios escolares', 'En curso', '39.38%'], ['La Molina', 'Jorge Salas · reservas de cumpleaños', 'En curso', '30%']] },
      ] },
    ],
    formularios: {
      presupuesto: { titulo: 'Crear presupuesto', enviar: 'Guardar borrador', sub: 'Importes con impuestos. La aprobación de Dirección crea el plan vigente.', secciones: [
        seccion('Sede y período', 'cal', [sede(), campo('Inicio del período', 'date', '2026-12-01'), moneda()]),
        seccion('Partidas y centro de costo', 'money', [opciones('Partida aprobada', ['Mantenimiento', 'Insumos de cafetería', 'Licencias de juegos', 'Servicios']), opciones('Centro de costo', ['Operaciones', 'Cafetería', 'Administración']), campo('Importe con impuestos', 'number', 1500), campo('Referencia de la partida')]),
        seccion('Motivo de esta versión', 'doc', [campo('Motivo', 'textarea'), opciones('Preparado por', personas)]),
      ] },
      meta: { titulo: 'Nueva meta', enviar: 'Guardar meta', secciones: [
        seccion('Alcance y fechas', 'cal', [campo('Nombre de la meta'), opciones('Alcance', ['Todas las sedes', ...SEDES.slice(1)]), campo('Desde', 'date', '2026-12-01'), campo('Hasta', 'date', '2026-12-31')]),
        seccion('Objetivo de ventas', 'star', [opciones('Base de ventas', ['Con IGV', 'Sin IGV']), campo('Meta en soles', 'number', 100000), opciones('Responsable', personas)]),
      ] },
    },
  };

  const semanas = [
    ['2026-11-23', '2026-11-29', 18000, 22000], ['2026-11-30', '2026-12-06', 24000, 21000],
    ['2026-12-07', '2026-12-13', 27000, 23000], ['2026-12-14', '2026-12-20', 31000, 26000],
    ['2026-12-21', '2026-12-27', 40000, 30000], ['2026-12-28', '2026-12-31', 20000, 28000],
  ];
  let saldoSemana = 35000;
  const flujoSemanal = semanas.map(([desde, hasta, cobros, pagos], i) => ({ semana: 'Semana ' + (i + 1), desde, hasta, cobros, pagos, saldo: (saldoSemana += cobros - pagos), moneda: 'PEN', estado: i < 2 ? 'Completado' : 'Pendiente' }));
  const proyecciones = [
    ['CAJ-001', 'Primavera', 'PEN', '2026-11-23', '2026-11-23', 35000, 45000, 'Aprobada'],
    ['CAJ-002', 'La Molina', 'PEN', '2026-12-01', '2026-12-01', 28000, 33200, 'Aprobada'],
    ['CAJ-003', 'Primavera', 'PEN', '2026-12-08', '2026-12-08', 22000, 18700, 'Pendiente de revisión'],
    ['CAJ-004', 'Primavera', 'USD', '2026-12-08', '2026-12-08', 6000, 4200, 'Pendiente de revisión'],
    ['CAJ-005', 'La Molina', 'USD', '2026-12-07', '2026-12-07', 4500, 1800, 'Rechazada'],
    ['CAJ-006', 'Primavera', 'USD', '2026-12-06', '2026-12-06', 5000, 5800, 'Aprobada'],
  ].map(([codigo, sede, moneda, desde, captura, inicial, final, estado], i) => ({ codigo, sede, moneda, desde, hasta: '2026-12-31', captura, inicial, final, estado, responsable: personas[i % 3], referencia: 'Saldo bancario y caja disponible al ' + captura, motivo: i === 4 ? 'Revisar pagos omitidos del escenario' : 'Planificación de obligaciones y cobros registrados' }));
  M.proyeccion_caja = {
    titulo: 'Proyección de caja', area: 'Finanzas', subtitulo: 'Capturas de cobros, pagos y saldo disponible para anticipar necesidades de tesorería.',
    acciones: [excel('Proyecciones-de-caja'), crear('Nueva proyección', 'proyeccion')],
    tabs: [
      { id: 'guardadas', t: 'Proyecciones guardadas', vista: 'tabla', kpis: [
        { l: 'Proyecciones', v: '6', h: '3 en PEN · 3 en USD' }, { l: 'Aprobadas', v: '3', tono: 'ok' }, { l: 'Por revisar', v: '2', tono: 'warn' }, { l: 'Rechazadas', v: '1', tono: 'danger' },
      ], filtros: [buscar('Código, sede o referencia'), filtroSede(), filtroMoneda(), estados(['Pendiente de revisión', 'Aprobada', 'Rechazada'])],
      columnas: [c('Proyección', 'codigo', 'principal', 'sede'), c('Desde', 'desde', 'fecha'), c('Hasta', 'hasta', 'fecha'), c('Moneda', 'moneda'), c('Captura', 'captura', 'fecha'), c('Saldo inicial', 'inicial', 'dinero'), c('Saldo final base', 'final', 'dinero'), c('Estado', 'estado', 'estado'), ver], filas: proyecciones,
      detalle: detalle('codigo', 'sede', [
        kv('Horizonte y captura', 'cal', [['Desde', 'desde'], ['Hasta', 'hasta'], ['Captura', 'captura'], ['Sede', 'sede'], ['Moneda', 'moneda']]),
        kv('Saldo disponible y escenario base', 'bank', [['Saldo inicial', 'inicial', 'dinero'], ['Saldo final base', 'final', 'dinero'], ['Referencia', 'referencia']]),
        kv('Revisión', 'shield', [['Responsable', 'responsable'], ['Estado', 'estado'], ['Motivo', 'motivo']]),
      ], [excel('Detalle-de-proyeccion'), { t: 'Revisar captura', icono: 'eye' }]) },
      { id: 'semanal', t: 'Detalle semanal', vista: 'tablero', kpis: [
        { l: 'Saldo inicial', v: 'S/ 35,000.00', h: 'CAJ-001 · Primavera · captura 23 nov' }, { l: 'Cobros del horizonte', v: 'S/ 160,000.00' }, { l: 'Pagos del horizonte', v: 'S/ 150,000.00' }, { l: 'Saldo final base', v: 'S/ 45,000.00' },
      ], bloques: [
        { t: 'Saldo base al cierre de cada semana', sub: 'Escenario guardado CAJ-001 · PEN · 23 nov al 31 dic', tipo: 'barras', dinero: true, span: true, datos: flujoSemanal.map((f) => [f.semana, f.saldo]) },
        { t: 'Detalle semanal de la captura', tipo: 'tabla', span: true, columnas: [c('Semana', 'semana'), c('Desde', 'desde', 'fecha'), c('Hasta', 'hasta', 'fecha'), c('Cobros pendientes', 'cobros', 'dinero'), c('Pagos pendientes', 'pagos', 'dinero'), c('Saldo base', 'saldo', 'dinero'), c('Período al 08 dic', 'estado', 'estado')], filas: flujoSemanal },
        { t: 'Lectura de la captura', tipo: 'nota', span: true, texto: 'Los cobros y pagos estaban pendientes al capturar el escenario el 23 de noviembre. Las semanas completadas indican tiempo transcurrido, no confirman cobros ni pagos. Saldo base = saldo anterior + cobros − pagos; las estimaciones adicionales se revisan por separado.' },
      ] },
    ], formularios: { proyeccion: { titulo: 'Nueva proyección', enviar: 'Enviar a revisión', secciones: [
      seccion('Horizonte', 'cal', [sede(), moneda(), campo('Desde', 'date', '2026-12-08'), campo('Proyectar hasta', 'date', '2026-12-31')]),
      seccion('Saldo disponible', 'bank', [campo('Saldo inicial', 'number', 22000), campo('Referencia del saldo', 'textarea'), campo('Nombre o motivo', 'textarea')]),
      seccion('Estimaciones', 'money', [{ ...campo('Concepto'), opcional: true }, opciones('Movimiento', ['Ingreso estimado', 'Gasto estimado']), campo('Fecha prevista', 'date', '2026-12-15'), campo('Importe', 'number', 0)]),
    ] } },
  };

  const contrapartes = ['Servicios Quilla SAC', 'Inversiones Rímac Norte SAC', 'Equipos Kuntur SAC', 'Gestión Inti Sur SAC', 'Soluciones Chaska SAC', 'Patrimonios Yaku SAC'];
  const tiposContrato = [
    ['contratos', 'Contratos', 'CT', ['Alquiler de local', 'Soporte de juegos', 'Limpieza especializada', 'Seguridad de sede', 'Licencias de arcade', 'Mantenimiento eléctrico']],
    ['prestamos', 'Préstamos', 'PR', ['Capital de trabajo', 'Financiamiento de equipos', 'Ampliación de cafetería', 'Renovación de juegos', 'Campaña navideña', 'Mejora de instalaciones']],
    ['fideicomisos', 'Fideicomisos', 'FI', ['Administración de ingresos', 'Garantía de equipamiento', 'Reserva de mantenimiento', 'Administración de alquileres', 'Garantía de expansión', 'Fondo de reposición']],
  ];
  const columnasCuotas = [c('Cuota', 'cuota'), c('Vencimiento', 'vence', 'fecha'), c('Concepto', 'concepto'), c('Programado', 'programado', 'dinero'), c('Pagado', 'pagado', 'dinero'), c('Estado', 'estado', 'estado')];
  M.contratos = {
    titulo: 'Contratos y obligaciones', area: 'Finanzas', subtitulo: 'Contratos, préstamos y fideicomisos con versiones documentales y cronogramas de cuotas.',
    acciones: [excel('Contratos-y-obligaciones'), crear('Nuevo contrato', 'contrato')],
    tabs: tiposContrato.map(([id, t, prefijo, titulos], grupo) => ({
      id, t, vista: 'tabla', kpis: [{ l: t + ' registrados', v: '6' }, { l: 'Aprobados', v: '2', tono: 'ok' }, { l: 'Por revisar', v: '2', tono: 'warn' }, { l: 'Rechazados', v: '2', tono: 'danger' }],
      filtros: [buscar('Código, contrato, contraparte o RUC'), filtroSede(), filtroMoneda(), estados(revision)],
      columnas: [c('Código', 'codigo', 'principal'), c('Contrato / contraparte', 'nombre', 'principal', 'contraparte'), c('Tipo', 'tipo'), c('Sede', 'sede'), c('Moneda', 'moneda'), c('Versión vigente', 'vigente'), c('Próximo vencimiento', 'proximo', 'fecha'), c('Revisión', 'estado', 'estado'), ver],
      filas: titulos.map((nombre, i) => {
        const moneda = i < 4 ? 'PEN' : 'USD';
        const importe = (grupo + 1) * (i + 2) * 500;
        const cuotas = ['2026-11-10', '2026-11-20', '2026-11-30', '2026-12-10', '2026-12-20', '2026-12-30'].map((vence, j) => ({ cuota: 'C-' + String(j + 1).padStart(2, '0'), vence, concepto: grupo === 1 ? 'Capital e interés' : grupo === 2 ? 'Aporte al patrimonio' : 'Servicio contratado', programado: importe, pagado: j < 2 ? importe : j === 2 ? importe / 2 : 0, moneda, estado: j < 2 ? 'Pagado' : j === 2 ? 'Vencida' : 'Pendiente' }));
        return { codigo: prefijo + '-2026-00' + (i + 1), nombre, contraparte: contrapartes[i], ruc: '2060456700' + i, tipo: t, sede: SEDES[1 + i % 2], moneda, vigente: 'Versión 1', ultima: i % 3 === 1 ? 'Versión 1' : 'Versión 2', proximo: '2026-12-10', estado: revision[i % 3], responsable: personas[i % 3], desde: '2026-11-01', hasta: '2026-12-31', programado: importe * 6, pagado: importe * 2.5, pendiente: importe * 3.5, documento: prefijo + '-00' + (i + 1) + '-firmado.pdf', motivo: i % 3 === 2 ? 'La adenda requiere corregir el sustento; sigue vigente la versión 1.' : 'Revisión documental del cronograma y condiciones.', extra: [{ t: 'Cronograma de la versión vigente', icono: 'cal', tipo: 'tabla', columnas: columnasCuotas, filas: cuotas }] };
      }),
      detalle: detalle('codigo', 'nombre', [
        kv('Datos del contrato', 'doc', [['Contraparte', 'contraparte'], ['RUC', 'ruc'], ['Tipo', 'tipo'], ['Sede', 'sede'], ['Desde', 'desde'], ['Hasta', 'hasta']]),
        kv('Documento y revisión', 'shield', [['Versión vigente', 'vigente'], ['Última versión', 'ultima'], ['Revisión', 'estado'], ['Documento', 'documento'], ['Responsable', 'responsable'], ['Motivo', 'motivo']]),
        kv('Obligaciones vigentes', 'money', [['Moneda', 'moneda'], ['Programado', 'programado', 'dinero'], ['Pagado', 'pagado', 'dinero'], ['Pendiente', 'pendiente', 'dinero']]),
      ], [excel('Cronograma-de-cuotas'), { t: 'Revisar documento', icono: 'eye' }, { t: 'Vincular pago bancario', icono: 'bank', aviso: 'Se abre la selección del egreso y su distribución entre cuotas (simulado).' }]),
    })),
    formularios: { contrato: { titulo: 'Nuevo contrato', enviar: 'Enviar a revisión', secciones: [
      seccion('Datos del contrato', 'doc', [campo('Código de contrato'), campo('Nombre del contrato'), campo('Proveedor o contraparte'), campo('RUC de contraparte'), opciones('Tipo', ['Contratos', 'Préstamos', 'Fideicomisos']), sede(), moneda(), campo('Capital del préstamo', 'number', 0)]),
      seccion('Cronograma de cuotas', 'cal', [campo('Vigente desde', 'date', '2026-12-08'), campo('Vigente hasta', 'date', '2026-12-31'), campo('Código de cuota'), campo('Vencimiento', 'date', '2026-12-15'), campo('Concepto'), opciones('Componente', ['Capital', 'Interés', 'Renta', 'Comisión', 'Servicio']), campo('Importe', 'number', 1500), campo('Prioridad de cascada · fideicomisos', 'number', 1)]),
      seccion('Documento y revisión', 'upload', [campo('Documento PDF · hasta 2 MB', 'file'), campo('Motivo del registro', 'textarea')]),
    ] } },
  };

  const asientos = [
    ['ASI-001', '2026-12-08', 'Venta de entradas', '1212 · Comprobantes por cobrar', 1180, 0, 'Ventas POS', 'Aprobado', 'Primavera'],
    ['ASI-001', '2026-12-08', 'Venta de entradas', '7041 · Servicios', 0, 1000, 'Ventas POS', 'Aprobado', 'Primavera'],
    ['ASI-001', '2026-12-08', 'Venta de entradas', '40111 · IGV por pagar', 0, 180, 'Ventas POS', 'Aprobado', 'Primavera'],
    ['ASI-002', '2026-12-07', 'Compra de repuestos', '6032 · Suministros', 500, 0, 'Compras', 'Pendiente de revisión', 'La Molina'],
    ['ASI-002', '2026-12-07', 'Compra de repuestos', '40111 · IGV crédito fiscal', 90, 0, 'Compras', 'Pendiente de revisión', 'La Molina'],
    ['ASI-002', '2026-12-07', 'Compra de repuestos', '4212 · Comprobantes por pagar', 0, 590, 'Compras', 'Pendiente de revisión', 'La Molina'],
    ['ASI-003', '2026-11-30', 'Depreciación de noviembre', '6814 · Depreciación', 450, 0, 'Activos', 'Borrador', 'Primavera'],
    ['ASI-003', '2026-11-30', 'Depreciación de noviembre', '3913 · Depreciación acumulada', 0, 450, 'Activos', 'Borrador', 'Primavera'],
  ].map(([numero, fecha, glosa, cuenta, debe, haber, origen, estado, sede], i) => ({ numero, fecha, glosa, cuenta, debe, haber, origen, estado, sede, moneda: 'PEN', responsable: personas[i < 3 ? 0 : i < 6 ? 1 : 2], referencia: i < 3 ? 'F001-00418' : i < 6 ? 'F003-00825' : 'DEP-2026-11', motivo: i < 6 ? 'Registro sustentado en comprobante' : 'Revisar vida útil antes de aprobar' }));
  M.contabilidad = {
    titulo: 'Contabilidad', area: 'Contabilidad y control', subtitulo: 'Asientos y sus líneas contables, con origen documental y revisión por sede.',
    acciones: [excel('Asientos-contables'), { t: 'Actualizar', icono: 'refresh' }, crear('Nuevo asiento', 'asiento')],
    tabs: [{ id: 'asientos', t: 'Asientos contables', vista: 'tabla', panel: 'Líneas de asientos', panelSub: '8 líneas de 3 asientos. Cada asiento cuadra en su moneda; los borradores no forman parte de saldos aprobados.',
      kpis: [{ l: 'Asientos', v: '3', h: '8 líneas contables' }, { l: 'Debe · PEN', v: 'S/ 2,220.00', h: 'Incluye todos los estados mostrados' }, { l: 'Haber · PEN', v: 'S/ 2,220.00' }, { l: 'Por revisar', v: '1', tono: 'warn' }],
      filtros: [buscar('Número, glosa, cuenta o comprobante'), filtroSede(), select('Origen', 'origen', ['Todos los orígenes', 'Ventas POS', 'Compras', 'Activos']), estados(['Aprobado', 'Pendiente de revisión', 'Borrador'])],
      columnas: [c('Número', 'numero', 'principal'), c('Fecha', 'fecha', 'fecha'), c('Glosa', 'glosa'), c('Cuenta', 'cuenta'), c('Debe', 'debe', 'dinero'), c('Haber', 'haber', 'dinero'), c('Origen', 'origen'), c('Estado', 'estado', 'estado'), ver], filas: asientos,
      detalle: detalle('numero', 'glosa', [
        kv('Identificación y origen', 'doc', [['Fecha', 'fecha'], ['Sede', 'sede'], ['Origen', 'origen'], ['Referencia', 'referencia'], ['Moneda', 'moneda']]),
        kv('Línea seleccionada', 'money', [['Cuenta', 'cuenta'], ['Debe', 'debe', 'dinero'], ['Haber', 'haber', 'dinero']]),
        kv('Control del asiento', 'shield', [['Estado', 'estado'], ['Preparado por', 'responsable'], ['Sustento', 'motivo']]),
      ], [excel('Detalle-del-asiento'), { t: 'Revisar asiento completo', icono: 'eye' }]),
    }], formularios: { asiento: { titulo: 'Nuevo asiento', sub: 'El debe y el haber deben cuadrar al céntimo en la misma moneda.', enviar: 'Enviar a revisión', secciones: [
      seccion('Identificación', 'doc', [sede(), campo('Fecha', 'date', '2026-12-08'), moneda(), campo('Referencia documental'), campo('Glosa', 'textarea')]),
      seccion('Partida doble', 'money', [campo('Cuenta al debe', 'text', '101 · Caja'), campo('Importe al debe', 'number', 1180), campo('Cuenta al haber', 'text', '1212 · Comprobantes por cobrar'), campo('Importe al haber', 'number', 1180)]),
      seccion('Respaldo y revisión', 'shield', [campo('Motivo y respaldo', 'textarea'), opciones('Preparado por', personas)]),
    ] } },
  };

  const obligaciones = [
    ['TRI-001', '2026-11-01', 'IGV', 'PDT 621', '2026-12-18', 8420, 'Pendiente', 'Primavera'],
    ['TRI-002', '2026-11-01', 'Renta', 'PDT 621', '2026-12-18', 3100, 'Declarado', 'La Molina'],
    ['TRI-003', '2026-11-01', 'ITF', 'Constancia bancaria', '2026-12-05', 36.5, 'Pagado', 'Primavera'],
    ['TRI-004', '2026-11-01', 'Detracciones', 'Constancia de depósito', '2026-12-04', 1800, 'Vencido', 'Primavera'],
    ['TRI-005', '2026-12-01', 'Detracciones', 'Constancia de depósito', '2026-12-15', 960, 'Pendiente', 'La Molina'],
    ['TRI-006', '2026-11-01', 'IGV', 'PDT 621', '2026-12-18', 6250, 'Declarado', 'Primavera'],
  ].map(([codigo, periodo, tributo, formulario, vence, importe, estado, sede], i) => ({ codigo, periodo, tributo, formulario, vence, importe, estado, sede, moneda: 'PEN', responsable: personas[i % 3], empresa: 'Operadora Quilla Recreación SAC', ruc: '20604567123', referencia: 'EXP-TRI-00' + (i + 1), observacion: 'Asignación interna por sede; fechas e importes ilustrativos del mockup.' }));
  M.tributario = {
    titulo: 'Tributario', area: 'Contabilidad y control', subtitulo: 'Control interno de obligaciones, declaraciones y constancias de pago.',
    acciones: [excel('Obligaciones-tributarias'), { t: 'Actualizar', icono: 'refresh' }, crear('Nueva obligación', 'obligacion')],
    tabs: [{ id: 'obligaciones', t: 'Obligaciones y declaraciones', vista: 'tabla',
      kpis: [{ l: 'Obligaciones', v: '6' }, { l: 'Por pagar · PEN', v: 'S/ 20,530.00', h: 'Pendientes, declaradas y vencidas' }, { l: 'Declaradas', v: '2' }, { l: 'Vencidas', v: '1', tono: 'danger' }],
      filtros: [buscar('Tributo, formulario o expediente'), filtroSede(), select('Tributo', 'tributo', ['Todos los tributos', 'IGV', 'Renta', 'ITF', 'Detracciones']), estados(['Pendiente', 'Declarado', 'Pagado', 'Vencido'])],
      columnas: [c('Obligación', 'codigo', 'principal'), c('Período desde', 'periodo', 'fecha'), c('Tributo', 'tributo'), c('Formulario / constancia', 'formulario'), c('Vencimiento', 'vence', 'fecha'), c('Importe', 'importe', 'dinero'), c('Estado', 'estado', 'estado'), ver], filas: obligaciones,
      detalle: detalle('codigo', 'tributo', [
        kv('Contribuyente y período', 'doc', [['Empresa', 'empresa'], ['RUC', 'ruc'], ['Sede de seguimiento', 'sede'], ['Período desde', 'periodo']]),
        kv('Obligación y pago', 'money', [['Tributo', 'tributo'], ['Formulario o constancia', 'formulario'], ['Vencimiento', 'vence'], ['Importe', 'importe', 'dinero'], ['Estado', 'estado']]),
        kv('Expediente', 'shield', [['Responsable', 'responsable'], ['Referencia', 'referencia'], ['Observación', 'observacion']]),
      ], [excel('Detalle-tributario'), { t: 'Adjuntar constancia', icono: 'upload', aviso: 'Se abre el registro de la constancia en el expediente (simulado).' }]),
    }], formularios: { obligacion: { titulo: 'Nueva obligación', enviar: 'Guardar obligación', secciones: [
      seccion('Contribuyente y período', 'doc', [campo('Razón social'), campo('RUC'), sede(), campo('Inicio del período', 'date', '2026-11-01')]),
      seccion('Obligación', 'money', [opciones('Tributo', ['IGV', 'Renta', 'ITF', 'Detracciones']), campo('Formulario o constancia'), campo('Vencimiento', 'date', '2026-12-18'), moneda(), campo('Importe', 'number', 0)]),
      seccion('Seguimiento', 'user', [opciones('Responsable', personas), opciones('Estado', ['Pendiente', 'Declarado', 'Pagado', 'Vencido']), campo('Referencia documental')]),
    ] } },
  };

  const activos = [
    ['ACT-001', 'Máquina arcade Galaxia', 'Primavera', 'Juegos', '2026-11-02', 18000, 300, '2026-12-12', 'Operativo'],
    ['ACT-002', 'Compresor de zona inflable', 'La Molina', 'Equipos', '2026-11-05', 9600, 160, '2026-12-08', 'En mantenimiento'],
    ['ACT-003', 'Congeladora de cafetería', 'Primavera', 'Cafetería', '2026-11-09', 4200, 70, '2026-12-18', 'Operativo'],
    ['ACT-004', 'Terminal POS de boletería', 'Primavera', 'Tecnología', '2026-11-12', 3600, 100, '2026-12-20', 'Operativo'],
    ['ACT-005', 'Proyector de sala de eventos', 'La Molina', 'Tecnología', '2026-11-15', 6000, 100, null, 'De baja'],
    ['ACT-006', 'Tablero de luces de juegos', 'Primavera', 'Equipos', '2026-12-02', 7200, 0, '2026-12-10', 'En mantenimiento'],
  ].map(([codigo, activo, sede, categoria, compra, valor, depreciacion, mantenimiento, estado], i) => ({ codigo, activo, sede, categoria, compra, valor, depreciacion, mantenimiento, estado, moneda: 'PEN', libros: valor - depreciacion, responsable: personas[i % 3], vida: i === 3 ? 36 : 60, ubicacion: i === 2 ? 'Cafetería' : i === 3 ? 'Boletería' : 'Zona de juegos', referencia: 'F002-00' + (821 + i), observacion: i === 4 ? 'Retirado por daño; valor antes del asiento de baja. No integra el saldo de activos en uso.' : 'Depreciación lineal referencial por mes completo.' }));
  M.activos = {
    titulo: 'Activos y mantenimiento', area: 'Contabilidad y control', subtitulo: 'Inventario de equipos, custodia, depreciación y próximas intervenciones.',
    acciones: [excel('Activos-y-mantenimiento'), { t: 'Actualizar', icono: 'refresh' }, crear('Nuevo activo', 'activo')],
    tabs: [{ id: 'activos', t: 'Activos', vista: 'tabla',
      kpis: [{ l: 'Activos registrados', v: '6', h: '3 operativos · 2 en mantenimiento · 1 de baja' }, { l: 'Costo en uso · PEN', v: 'S/ 42,600.00', h: 'Excluye el activo de baja' }, { l: 'Depreciación en uso', v: 'S/ 630.00' }, { l: 'En mantenimiento', v: '2', tono: 'warn' }],
      filtros: [buscar('Código, activo o responsable'), filtroSede(), select('Categoría', 'categoria', ['Todas las categorías', 'Juegos', 'Equipos', 'Cafetería', 'Tecnología']), estados(['Operativo', 'En mantenimiento', 'De baja'])],
      columnas: [c('Código / activo', 'codigo', 'principal', 'activo'), c('Sede', 'sede'), c('Categoría', 'categoria'), c('Compra', 'compra', 'fecha'), c('Valor', 'valor', 'dinero'), c('Depreciación acumulada', 'depreciacion', 'dinero'), c('Próximo mantenimiento', 'mantenimiento', 'fecha'), { ...c('Estado', 'estado', 'estado'), tonos: { Operativo: 'ok', 'En mantenimiento': 'warn', 'De baja': 'danger' } }, ver], filas: activos,
      detalle: detalle('codigo', 'activo', [
        kv('Activo y custodia', 'box', [['Sede', 'sede'], ['Categoría', 'categoria'], ['Ubicación', 'ubicacion'], ['Responsable', 'responsable'], ['Estado', 'estado']]),
        kv('Adquisición y depreciación', 'money', [['Compra', 'compra'], ['Comprobante', 'referencia'], ['Costo', 'valor', 'dinero'], ['Depreciación acumulada', 'depreciacion', 'dinero'], ['Costo menos depreciación', 'libros', 'dinero'], ['Vida útil en meses', 'vida']]),
        kv('Mantenimiento y control', 'gear', [['Próximo mantenimiento', 'mantenimiento'], ['Observación', 'observacion']]),
      ], [excel('Ficha-del-activo'), { t: 'Programar mantenimiento', icono: 'cal' }]),
    }], formularios: { activo: { titulo: 'Nuevo activo', enviar: 'Guardar activo', secciones: [
      seccion('Identificación y custodia', 'box', [campo('Código'), campo('Nombre del activo'), sede(), opciones('Categoría', ['Juegos', 'Equipos', 'Cafetería', 'Tecnología']), opciones('Responsable', personas), campo('Ubicación')]),
      seccion('Adquisición y vida útil', 'money', [campo('Fecha de compra', 'date', '2026-12-08'), campo('Inicio de uso', 'date', '2026-12-08'), moneda(), campo('Costo', 'number', 0), campo('Valor residual', 'number', 0), campo('Vida útil en meses', 'number', 60), campo('Referencia documental')]),
      seccion('Mantenimiento', 'gear', [opciones('Estado', ['Operativo', 'En mantenimiento', 'De baja']), campo('Próximo mantenimiento', 'date', '2026-12-20'), campo('Observaciones', 'textarea')]),
    ] } },
  };

  const empresas = ['Operadora Quilla Recreación SAC', 'Inversiones Kuntur Norte SAC', 'Servicios Inti del Pacífico SAC'];
  const operaciones = [
    ['INT-001', '2026-12-08', 0, 1, 'Reembolso de servicios compartidos', 4200, 'PEN', 'Pendiente de conciliación'],
    ['INT-002', '2026-12-07', 1, 2, 'Préstamo para capital de trabajo', 12000, 'PEN', 'Conciliada'],
    ['INT-003', '2026-12-06', 2, 0, 'Distribución de gastos de campaña', 3650, 'PEN', 'Pendiente de conciliación'],
    ['INT-004', '2026-12-04', 0, 2, 'Reembolso de licencias', 1800, 'USD', 'Conciliada'],
    ['INT-005', '2026-11-28', 1, 0, 'Servicio de administración', 2500, 'PEN', 'Conciliada'],
    ['INT-006', '2026-11-25', 2, 1, 'Anticipo para compra de equipos', 3200, 'USD', 'Pendiente de conciliación'],
  ].map(([codigo, fecha, a, b, concepto, importe, moneda, estado], i) => ({ codigo, fecha, origen: empresas[a], destino: empresas[b], concepto, importe, moneda, estado, sede: SEDES[i % 3 + 1], rucOrigen: ['20604567123', '20607890124', '20603456125'][a], rucDestino: ['20604567123', '20607890124', '20603456125'][b], referencia: 'DOC-INT-00' + (i + 1), contraparte: estado === 'Conciliada' ? 'CONF-2026-00' + (i + 1) : 'Confirmación pendiente', responsable: personas[i % 3], vence: '2026-12-20' }));
  M.interempresa = {
    titulo: 'Operaciones entre empresas', area: 'Contabilidad y control', subtitulo: 'Operaciones recíprocas, documentos de contraparte y conciliación de importes por moneda.',
    acciones: [excel('Operaciones-entre-empresas'), { t: 'Actualizar', icono: 'refresh' }, crear('Nueva operación', 'operacion')],
    tabs: [{ id: 'operaciones', t: 'Operaciones', vista: 'tabla',
      kpis: [{ l: 'Operaciones', v: '6' }, { l: 'Conciliadas', v: '3', tono: 'ok' }, { l: 'Por conciliar · PEN', v: 'S/ 7,850.00', h: '2 operaciones', tono: 'warn' }, { l: 'Por conciliar · USD', v: 'US$ 3,200.00', h: '1 operación', tono: 'warn' }],
      filtros: [buscar('Código, empresa, RUC o concepto'), filtroSede(), filtroMoneda(), estados(['Pendiente de conciliación', 'Conciliada'])],
      columnas: [c('Fecha', 'fecha', 'fecha'), c('Operación', 'codigo', 'principal'), c('Empresa origen', 'origen'), c('Empresa destino', 'destino'), c('Concepto', 'concepto'), c('Importe', 'importe', 'dinero'), c('Moneda', 'moneda'), c('Estado', 'estado', 'estado'), ver], filas: operaciones,
      detalle: detalle('codigo', 'concepto', [
        kv('Empresas participantes', 'link', [['Origen', 'origen'], ['RUC origen', 'rucOrigen'], ['Destino', 'destino'], ['RUC destino', 'rucDestino'], ['Sede', 'sede']]),
        kv('Datos de la operación', 'money', [['Fecha', 'fecha'], ['Vencimiento', 'vence'], ['Moneda', 'moneda'], ['Importe', 'importe', 'dinero'], ['Referencia local', 'referencia']]),
        kv('Conciliación', 'check', [['Estado', 'estado'], ['Referencia de contraparte', 'contraparte'], ['Responsable', 'responsable']]),
      ], [excel('Detalle-interempresa'), { t: 'Revisar conciliación', icono: 'eye' }]),
    }], formularios: { operacion: { titulo: 'Nueva operación', enviar: 'Guardar operación', secciones: [
      seccion('Empresas y referencia común', 'link', [campo('Código común de operación'), opciones('Empresa origen', empresas), campo('RUC origen'), opciones('Empresa destino', empresas), campo('RUC destino'), sede()]),
      seccion('Importe y vencimiento', 'money', [campo('Fecha', 'date', '2026-12-08'), campo('Concepto'), moneda(), campo('Importe', 'number', 0), campo('Vencimiento', 'date', '2026-12-20')]),
      seccion('Documentos para conciliar', 'doc', [campo('Referencia local'), { ...campo('Referencia de contraparte'), opcional: true }, opciones('Responsable', personas)]),
    ] } },
  };

  const documentos = [
    ['DOC-001', 'Contrato de mantenimiento de juegos', 'Contrato', 'Lucía Ramos', 'Primavera', '2026-12-20', 'Pendiente'],
    ['DOC-002', 'Revisar sustento de caja chica', 'Tarea', 'Jorge Salas', 'La Molina', '2026-12-10', 'En curso'],
    ['DOC-003', 'Constancia de pago de servicios', 'Comprobante', 'Rosa Quispe', 'Primavera', '2026-12-05', 'Completado'],
    ['DOC-004', 'Renovar certificado de equipos', 'Tarea', 'Lucía Ramos', 'Primavera', '2026-12-04', 'Vencido'],
    ['DOC-005', 'Expediente de revisión tributaria', 'Tributario', 'Jorge Salas', 'La Molina', '2026-12-18', 'En curso'],
    ['DOC-006', 'Acta de recepción de congeladora', 'Activo', 'Rosa Quispe', 'Primavera', '2026-11-30', 'Completado'],
    ['DOC-007', 'Revisar adenda de arrendamiento', 'Tarea', 'Lucía Ramos', 'Primavera', '2026-12-15', 'Pendiente'],
    ['DOC-008', 'Actualizar póliza de equipos', 'Documento', 'Jorge Salas', 'La Molina', '2026-12-07', 'Vencido'],
  ].map(([codigo, documento, tipo, responsable, sede, vence, estado], i) => ({ codigo, documento, tipo, responsable, sede, vence, estado, creado: '2026-11-25', version: 'Versión ' + (i % 2 + 1), archivo: tipo === 'Tarea' ? 'Sin adjunto' : codigo.toLowerCase() + '.pdf', vinculo: ['CT-2026-001', 'REN-001', 'PAG-003', 'ACT-001', 'TRI-002', 'ACT-003', 'CT-2026-001', 'ACT-002'][i], terminado: estado === 'Completado' ? vence : null, observacion: tipo === 'Tarea' ? 'Coordinar la revisión y registrar el resultado en el expediente.' : 'Respaldo documental de la operación y su versión vigente.' }));
  M.documentos = {
    titulo: 'Documentos y tareas', area: 'Contabilidad y control', subtitulo: 'Expedientes, responsables y vencimientos para el seguimiento interno de cada sede.',
    acciones: [excel('Documentos-y-tareas'), { t: 'Actualizar', icono: 'refresh' }, crear('Nuevo documento o tarea', 'documento')],
    tabs: [{ id: 'documentos', t: 'Documentos y tareas', vista: 'tabla',
      kpis: [{ l: 'Registros', v: '8', h: '5 documentos · 3 tareas' }, { l: 'Pendientes o en curso', v: '4' }, { l: 'Completados', v: '2', tono: 'ok' }, { l: 'Vencidos', v: '2', tono: 'danger' }],
      filtros: [buscar('Documento, código o registro vinculado'), filtroSede(), select('Tipo', 'tipo', ['Todos los tipos', 'Contrato', 'Tarea', 'Comprobante', 'Tributario', 'Activo', 'Documento']), select('Responsable', 'responsable', ['Todos los responsables', ...personas]), estados(['Pendiente', 'En curso', 'Completado', 'Vencido'])],
      columnas: [c('Documento o tarea', 'documento', 'principal', 'codigo'), c('Tipo', 'tipo'), c('Responsable', 'responsable', 'usuario'), c('Sede', 'sede'), c('Vencimiento', 'vence', 'fecha'), c('Estado', 'estado', 'estado'), ver], filas: documentos,
      detalle: detalle('codigo', 'documento', [
        kv('Expediente', 'doc', [['Tipo', 'tipo'], ['Sede', 'sede'], ['Versión', 'version'], ['Archivo', 'archivo'], ['Registro vinculado', 'vinculo']]),
        kv('Responsable y fechas', 'cal', [['Responsable', 'responsable'], ['Creación', 'creado'], ['Vencimiento', 'vence'], ['Completado el', 'terminado'], ['Estado', 'estado']]),
        kv('Seguimiento', 'chat', [['Observaciones', 'observacion']]),
      ], [excel('Ficha-documental'), { t: 'Ver respaldo', icono: 'eye', aviso: 'Vista del respaldo disponible en el expediente (simulada).' }, { t: 'Registrar avance', icono: 'edit' }]),
    }], formularios: { documento: { titulo: 'Nuevo documento o tarea', enviar: 'Guardar registro', secciones: [
      seccion('Documento o tarea', 'doc', [campo('Título'), opciones('Tipo', ['Documento', 'Contrato', 'Tarea', 'Comprobante', 'Tributario', 'Activo']), sede(), campo('Referencia del expediente'), { ...campo('Archivo PDF', 'file'), opcional: true }]),
      seccion('Asignación y vencimiento', 'user', [opciones('Responsable', personas), campo('Vencimiento', 'date', '2026-12-15'), opciones('Estado', ['Pendiente', 'En curso', 'Completado', 'Vencido'])]),
      seccion('Vínculos y observaciones', 'link', [campo('Registro vinculado'), campo('Observaciones', 'textarea')]),
    ] } },
  };
})();

/* ==== lote a ==== */
/* Datos de ejemplo · lote A (solo frontend, sin backend). */
(() => {
  const M = window.MODULOS;
  const SEDES = ['Todas las sedes', 'La Molina', 'Primavera'];
  const soloSN = (o) => ({ ...o, soloMarca: 'supernova' });

  const usuarios = ['Lucía Ramos', 'Jorge Salas', 'Rosa Quispe'];
  const sedeFiltro = { tipo: 'select', l: 'Sede', campo: 'sede', opciones: SEDES };
  const periodo = { tipo: 'fechas', desde: '2026-11-01', hasta: '2026-12-08' };
  const ver = { t: '', k: '', tipo: 'ver' };
  const cerrar = { t: 'Cerrar', cerrar: true };
  const sedeCampo = { l: 'Sede', tipo: 'select', opciones: SEDES.slice(1) };
  const fechaCampo = { l: 'Fecha', tipo: 'date', v: '2026-12-08' };
  const importe = (l, v = '') => ({ l, tipo: 'number', v, ph: '0.00' });
  const soles = (v) => 'S/ ' + v.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const estadoFiltro = (opciones) => ({ tipo: 'select', l: 'Estado', campo: 'estado', opciones: ['Todos los estados', ...opciones] });
  // El renderizador convierte cada opción a texto con String(o).
  // toString conserva el nombre visible y soloMarca permite ocultarlo en Infinity.
  const medioSN = (t) => soloSN({ t, toString() { return this.t; } });

  const personas = ['María Cárdenas', 'Diego Huamán', 'Carla Mendoza', 'Luis Gamarra', 'Patricia Vela', 'Andrea Torres'];
  const documentos = ['71234567', '70011223', '47788990', '40123456', '43322110', '45678912'];
  const productosPedido = [
    { producto: 'Entrada general 2 h', cantidad: 2, precio: 45, total: 90 },
    { producto: 'Medias antideslizantes', cantidad: 2, precio: 8, total: 16 },
    { producto: 'Agua mineral 625 ml', cantidad: 2, precio: 4, total: 8 },
    { producto: 'Pop corn mediano', cantidad: 1, precio: 12, total: 12 },
    { producto: 'Jugo de durazno', cantidad: 1, precio: 6, total: 6 },
    { producto: 'Peluche astronauta', cantidad: 1, precio: 28, total: 28 },
  ];
  const SEDES_WEB = ['Todas las sedes', 'La Molina', 'Primavera'];
  const sedeWebFiltro = { tipo: 'select', l: 'Sede', campo: 'sede', opciones: SEDES_WEB };
  const pedidos = (historial) => personas.map((cliente, i) => {
    const filas = productosPedido.map((p, j) => ({ ...p, cantidad: p.cantidad + (j === 0 ? i : 0), total: p.total + (j === 0 ? i * p.precio : 0) }));
    return {
      cliente, documento: documentos[i], correo: ['maria', 'diego', 'carla', 'luis', 'patricia', 'andrea'][i] + '@example.com',
      codigo: (historial ? 'REC-N' : 'REC-D') + (4101 + i), transaccion: 'WEB-' + (historial ? 'NOV-' : 'DIC-') + (8101 + i),
      comprobante: 'B001-' + (historial ? 2201 + i : 2401 + i), sede: SEDES_WEB[1 + i % 2],
      fecha: historial ? ['2026-12-07', '2026-12-06', '2026-12-05', '2026-12-02', '2026-11-30', '2026-11-28'][i] : '2026-12-08',
      hora: ['10:05', '10:22', '11:10', '11:35', '12:00', '12:15'][i],
      total: filas.reduce((s, p) => s + p.total, 0), metodo: ['Yape', 'Tarjeta de débito', 'Plin', 'Tarjeta de crédito', 'Transferencia', 'Yape'][i],
      estado: historial ? (i === 4 ? 'Anulada' : 'Entregado') : (i === 4 ? 'En revisión' : 'Pendiente'),
      responsable: historial ? usuarios[i % 3] : 'Por asignar',
      extra: [{ t: 'Productos del pedido', icono: 'box', tipo: 'tabla', columnas: [
        { t: 'Producto', k: 'producto', tipo: 'principal' }, { t: 'Cantidad', k: 'cantidad', r: true },
        { t: 'Precio unitario', k: 'precio', tipo: 'dinero' }, { t: 'Importe', k: 'total', tipo: 'dinero' },
      ], filas }],
    };
  });
  const columnasPedidos = [
    { t: 'Fecha', k: 'fecha', tipo: 'fecha', sub: 'hora' }, { t: 'Cliente web', k: 'cliente', tipo: 'principal', sub: 'correo' },
    { t: 'Código de recojo', k: 'codigo' }, { t: 'Transacción', k: 'transaccion' }, { t: 'Documento', k: 'documento' },
    { t: 'Sede', k: 'sede' }, { t: 'Total', k: 'total', tipo: 'dinero' }, { t: 'Estado', k: 'estado', tipo: 'estado' }, ver,
  ];
  const detallePedido = {
    titulo: 'codigo', sub: 'cliente', secciones: [
      { t: 'Cliente y recojo', icono: 'user', kv: [['Cliente web', 'cliente'], ['DNI', 'documento'], ['Correo', 'correo'], ['Sede', 'sede'], ['Responsable', 'responsable']] },
      { t: 'Compra y entrega', icono: 'truck', kv: [['Fecha', 'fecha'], ['Transacción', 'transaccion'], ['Comprobante', 'comprobante'], ['Medio de pago', 'metodo'], ['Total', 'total', 'dinero'], ['Estado', 'estado']] },
    ], acciones: [cerrar, { t: 'Ver comprobante', icono: 'doc' }],
  };
  M.despacho_web = {
    titulo: 'Despacho Web', area: 'Operación diaria', subtitulo: 'Valida el código de recojo y consulta las entregas de cada sede.',
    acciones: [{ t: 'Exportar Excel', tipo: 'excel', archivo: 'Despacho-web' }, { t: 'Entregar pedido', tipo: 'primary', icono: 'scan', abre: 'entrega' }],
    tabs: [
      { id: 'pendientes', t: 'Pendientes', vista: 'tabla', count: 6,
        kpis: [{ l: 'Por entregar', v: '6', h: '5 pendientes y 1 en revisión', tono: 'warn' }, { l: 'Valor por entregar', v: soles(1635) }, { l: 'Sedes con recojos', v: '2', h: 'La Molina y Primavera · 08 dic 2026' }],
        filtros: [{ tipo: 'buscar', ph: 'Código de recojo, cliente o transacción' }, sedeWebFiltro, estadoFiltro(['Pendiente', 'En revisión'])],
        columnas: columnasPedidos, filas: pedidos(false), detalle: detallePedido },
      { id: 'historial', t: 'Historial', vista: 'tabla',
        kpis: [{ l: 'Entregados', v: '5' }, { l: 'Importe entregado', v: soles(1295) }, { l: 'Anulados', v: '1', tono: 'danger' }],
        filtros: [{ tipo: 'buscar', ph: 'Cliente, documento, código o medio de pago' }, sedeWebFiltro, estadoFiltro(['Entregado', 'Anulada']), periodo],
        columnas: columnasPedidos, filas: pedidos(true), detalle: detallePedido },
    ],
    formularios: { entrega: { titulo: 'Entregar pedido', sub: 'Verifica la identidad y el contenido antes de confirmar.', enviar: 'Confirmar entrega',
      secciones: [
        { t: 'Código de recojo', icono: 'scan', campos: [{ l: 'Escanear o escribir código de recojo', ph: 'REC-D4101', full: true }, { l: 'Sede', tipo: 'select', opciones: SEDES_WEB.slice(1) }] },
        { t: 'Persona que recoge', icono: 'user', campos: [{ l: 'DNI', ph: '71234567' }, { l: 'Nombre completo', ph: 'María Cárdenas' }, { l: 'Observación', tipo: 'textarea', opcional: true, full: true }] },
      ] } },
  };

  /* Canjes / Terceros: acuerdos y clientes mayoristas -------------------- */
  // Las vistas a medida usan las utilidades del renderizador (window.MOD_UI).
  const UI = () => window.MOD_UI;
  const r2 = (n) => Math.round(n * 100) / 100;
  const dmy = (iso) => iso.split('-').reverse().join('/');
  const masDias = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const SEDES_MAY = ['La Molina', 'Primavera'];

  const clientesMay = [
    { cliente: 'CUPONATIC PERU S.A.C.', razon: 'CUPONATIC PERU S.A.C.', tipoDoc: 'RUC', documento: '20543025501', direccion: 'AV. DEL PINAR URB. CHACARILLA DEL ESTANQUE NRO. 152 DPTO. 806', correo: 'elizabeth.alfaro@cuponatic.com', telefono: '' },
    { cliente: 'KIDS PARTY', razon: 'INVERSIONES KIDS PARTY S.A.C.', tipoDoc: 'RUC', documento: '20605544321', direccion: 'AV. JAVIER PRADO ESTE NRO. 4200 URB. FUNDO MONTERRICO CHICO', correo: 'reservas@kidsparty.example.com', telefono: '987 654 321' },
    { cliente: 'COLEGIO SAN ANDRÉS', razon: 'ASOCIACIÓN EDUCATIVA SAN ANDRÉS', tipoDoc: 'RUC', documento: '20100234567', direccion: 'AV. LA MOLINA NRO. 1150 URB. SANTA PATRICIA', correo: 'administracion@sanandres.example.com', telefono: '01 434 5566' },
    { cliente: 'EVENTOS ANDINOS', razon: 'EVENTOS ANDINOS S.A.C.', tipoDoc: 'RUC', documento: '20601234567', direccion: 'JR. LAS ORQUÍDEAS NRO. 585 URB. JARDÍN', correo: '', telefono: '999 111 222' },
  ].map((c) => ({ ...c, docTxt: c.tipoDoc + ' ' + c.documento }));

  // Importes con IGV. Detracción 037 · 12% si el total supera S/ 700; las cuotas se calculan sobre el neto.
  const acuerdoMay = (n, ci, ref, sede, fecha, serie, lineas, cuotas, abonos = []) => {
    const c = clientesMay[ci];
    const total = r2(lineas.reduce((s, l) => s + l.importe - (l.descuento || 0), 0));
    const base = r2(total / 1.18), igv = r2(total - base);
    const detraccion = total > 700 ? r2(total * 0.12) : 0;
    const neto = r2(total - detraccion);
    const cobrado = r2(abonos.reduce((s, a) => s + a.monto, 0));
    let resto = cobrado;
    const cron = Array.from({ length: cuotas }, (_, i) => {
      const programado = i < cuotas - 1 ? r2(neto / cuotas) : r2(neto - r2(neto / cuotas) * (cuotas - 1));
      const pagado = r2(Math.min(resto, programado));
      resto = r2(resto - pagado);
      return { n: i + 1, venc: dmy(masDias(fecha, 30 * (i + 1))), programado, cobrado: pagado, trasladado: 0, estado: pagado >= programado ? 'Pagada' : pagado > 0 ? 'Parcial' : 'Pendiente' };
    });
    const saldo = r2(neto - cobrado);
    return {
      n, titulo: `#${n} · ${c.razon}`, ref, cli: c, razon: c.razon, ruc: c.documento, sede, fecha, fechaTxt: dmy(fecha), serie, fiscal: 'ACEPTADA',
      lineas, cuotas, total, base, igv, detraccion, neto, cobrado, saldo, cron, abonos,
      unidades: lineas.reduce((s, l) => s + l.cantidad, 0),
      estado: cobrado === 0 ? 'Sin pagos' : saldo <= 0 ? 'Pagado' : 'Pago parcial',
    };
  };
  const acuerdosMay = [
    acuerdoMay(1, 0, 'Juega 60 minutos LUNES A VIERNES', 'Primavera', '2026-10-20', 'FPP1-33', [
      { desc: 'Juega 60 minutos LUNES A VIERNES', cantidad: 150, importe: 5250 },
      { desc: 'Juega 60 minutos LUNES A VIERNES · Cortesía', cantidad: 6, importe: 0 },
    ], 1),
    acuerdoMay(2, 1, 'Pack cumpleaños 20 niños', 'La Molina', '2026-11-05', 'FLM1-12', [
      { desc: 'Pack cumpleaños 20 niños · 2 horas', cantidad: 4, importe: 3600 },
    ], 2, [{ fecha: '2026-12-05', medio: 'Transferencia BCP', operacion: 'OP-778120', monto: 1584 }]),
    acuerdoMay(3, 2, 'Full Day escolar · 80 alumnos', 'Primavera', '2026-11-28', 'FPP1-41', [
      { desc: 'Full Day escolar', cantidad: 80, importe: 2400 },
      { desc: 'Full Day escolar · Docentes (cortesía)', cantidad: 6, importe: 0 },
    ], 1, [{ fecha: '2026-12-05', medio: 'Transferencia BBVA', operacion: 'OP-551902', monto: 2112 }]),
    acuerdoMay(4, 3, 'Entradas corporativas fin de año', 'Primavera', '2026-12-02', 'FPP1-44', [
      { desc: 'Entrada Full Access 3 horas', cantidad: 120, importe: 4800 },
      { desc: 'Combo pop corn + gaseosa', cantidad: 120, importe: 2280 },
    ], 3),
  ];

  const tablaHTML = (cabeceras, filas) => `<div class="table-wrap"><table><thead><tr>${cabeceras.map(([t, r]) => `<th class="${r ? 'r' : ''}">${t}</th>`).join('')}</tr></thead><tbody>${filas.join('')}</tbody></table></div>`;
  const detalleAcuerdo = (a) => {
    const { money: m, esc: e, svg: s } = UI();
    const kv = (l, v) => `<dt>${e(l)}</dt><dd class="num">${m(v)}</dd>`;
    const aviso = (t) => e(t);
    return `
      <div class="callout"><div class="callout-t">${e(a.razon)} <span>· RUC ${e(a.ruc)}</span></div><p>${e(a.ref)}</p><p>Sede de emisión: <b>${e(a.sede)}</b></p></div>
      <div class="stats">
        <div class="stat"><span>Total del comprobante</span><b>${m(a.total)}</b></div>
        <div class="stat ok"><span>Abonos registrados</span><b>${m(a.cobrado)}</b></div>
        <div class="stat warn"><span>Saldo por cobrar</span><b>${m(a.saldo)}</b></div>
      </div>
      <section class="card flush">
        ${tablaHTML([['Producto o servicio'], ['Cantidad', 1], ['Importe con IGV', 1], ['Descuento', 1], ['Total', 1]], a.lineas.map((l) => `<tr><td>${e(l.desc)}</td><td class="r">${l.cantidad}</td><td class="r nw">${m(l.importe)}</td><td class="r nw">${m(l.descuento || 0)}</td><td class="r nw"><b>${m(l.importe - (l.descuento || 0))}</b></td></tr>`))}
        <details class="desglose"><summary>Desglose de importes e impuestos</summary><dl class="kv">
          ${kv('Subtotal con IGV', a.total)}${kv('Descuento comercial', 0)}${kv('Base imponible (sin IGV)', a.base)}${kv('IGV (18%)', a.igv)}${kv('Total del comprobante', a.total)}${kv('Detracción 037 · 12%', a.detraccion)}${kv('Neto a pagar al proveedor', a.neto)}
        </dl></details>
      </section>
      <div class="notas">
        <p class="note">Total de unidades: <b>${a.unidades}</b> · Neto a pagar al proveedor: <b>${m(a.neto)}</b></p>
        ${a.detraccion ? `<p class="note">Detracción 037 · 12%: <b>${m(a.detraccion)}</b>. Depósito al Banco de la Nación por verificar; no se incluye en estos abonos ni se registra como efectivo.</p>` : ''}
        <p class="note">Cuotas iniciales: <b>${a.cuotas}</b> · Cuotas actuales: <b>${a.cuotas}</b> · Cuotas con abono: <b>${a.cron.filter((c) => c.cobrado > 0).length}</b></p>
        <div class="note note-row"><span>Estado fiscal: <b>${e(a.fiscal)}</b> · ${e(a.serie)}</span><button type="button" class="btn sm" data-aviso="${aviso(`Estado fiscal de ${a.serie}: ${a.fiscal} (consulta simulada).`)}">${s('refresh')}Actualizar estado</button></div>
      </div>
      <section class="card">
        <div class="card-head"><span class="tile">${s('doc')}</span><div><h3>Archivos del comprobante</h3><p>${e(a.serie)} · ${e(a.fiscal)}</p></div></div>
        <div class="files">
          <button type="button" class="btn sm" data-aviso="${aviso(`Se descargó ${a.serie}.pdf (simulado).`)}">${s('download')}Descargar PDF</button>
          <button type="button" class="btn sm" data-aviso="${aviso(`Se envió ${a.serie} a la impresora (simulado).`)}">${s('print')}Imprimir comprobante</button>
          <button type="button" class="btn sm" data-aviso="${aviso(`Se descargó ${a.serie}.xml (simulado).`)}">${s('download')}XML</button>
          <button type="button" class="btn sm" data-aviso="${aviso(`Se descargó el CDR de ${a.serie} (simulado).`)}">${s('download')}CDR</button>
        </div>
      </section>
      <section class="card">
        <div class="card-head"><span class="tile">${s('cal')}</span><div><h3>Cronograma de cuotas</h3><p>Puedes adelantar cualquier cuota pendiente.</p></div></div>
        ${tablaHTML([['Cuota'], ['Vencimiento'], ['Programado', 1], ['Cobrado', 1], ['Saldo trasladado', 1], ['Estado'], ['Acciones', 1]], a.cron.map((c) => `<tr><td class="num">${c.n}</td><td class="nw num">${c.venc}</td><td class="r nw">${m(c.programado)}</td><td class="r nw">${m(c.cobrado)}</td><td class="r nw">${m(c.trasladado)}</td>
          <td><span class="badge ${c.estado === 'Pagada' ? 'ok' : c.estado === 'Parcial' ? 'primary' : 'warn'}">${c.estado}</span></td>
          <td class="r nw"><span class="row-acts"><button type="button" class="icon-btn" aria-label="Editar cuota ${c.n}" title="Editar cuota" data-aviso="${aviso(`Editar cuota ${c.n}: acción simulada en el mockup.`)}">${s('edit')}</button>${c.estado !== 'Pagada' ? `<button type="button" class="btn sm primary" data-aviso="${aviso(`Registrar abono de la cuota ${c.n}: acción simulada en el mockup.`)}">${s('plus')}Registrar abono</button>` : ''}</span></td></tr>`))}
      </section>
      <section class="card">
        <div class="card-head"><span class="tile">${s('money')}</span><div><h3>Historial de abonos</h3></div></div>
        ${a.abonos.length ? tablaHTML([['Fecha'], ['Medio'], ['Operación'], ['Monto', 1]], a.abonos.map((b) => `<tr><td class="nw num">${dmy(b.fecha)}</td><td>${e(b.medio)}</td><td>${e(b.operacion)}</td><td class="r nw">${m(b.monto)}</td></tr>`)) : '<p class="empty-s">Todavía no hay abonos.</p>'}
      </section>`;
  };

  const detalleClienteMay = (c) => {
    const { esc: e } = UI();
    const dato = (l, v) => `<div class="info-card"><span>${e(l)}</span>${v ? `<b>${e(v)}</b>` : '<b class="nr">No registrado</b>'}</div>`;
    return `
      <div class="callout"><div class="callout-t">${e(c.cliente)}</div><p>${e(c.docTxt)}</p></div>
      <div class="info-grid">${dato('Razón social / nombres', c.razon)}${dato('Dirección fiscal', c.direccion)}${dato('Correo', c.correo)}${dato('Teléfono', c.telefono)}</div>`;
  };

  /* Formulario: nuevo acuerdo mayorista (cálculo en vivo) */
  let lineaId = 0;
  const lineaHTML = (linea) => {
    const { svg: s, esc: e } = UI();
    const k = ++lineaId;
    return `<div class="linea">
      <div class="field"><label for="ln-d${k}">Descripción del producto o servicio</label><input id="ln-d${k}" data-l="desc" value="${e(linea?.desc || '')}" placeholder="Ej.: Juega 60 minutos LUNES A VIERNES" autocomplete="off"></div>
      <div class="field"><label for="ln-c${k}">Cantidad</label><input id="ln-c${k}" data-l="cant" type="number" min="1" step="1" value="${linea?.cantidad ?? 1}" inputmode="numeric"></div>
      <div class="field"><label for="ln-i${k}">Importe total con IGV (S/)</label><input id="ln-i${k}" data-l="imp" type="number" min="0" step="0.01" value="${linea ? r2(linea.importe - (linea.descuento || 0)) : ''}" placeholder="0.00" inputmode="decimal"></div>
      <button type="button" class="icon-btn danger" data-del aria-label="Quitar este producto o servicio" title="Quitar">${s('trash')}</button>
    </div>`;
  };
  const formAcuerdo = (acuerdo) => {
    const { svg: s, esc: e } = UI();
    const vence = acuerdo?.cron[0]?.venc.split('/').reverse().join('-') || '2027-01-09';
    return `
      <section class="card may-info"><h3 class="step"><span>1</span>Cliente y comprobante</h3><div class="fields">
        <div class="field"><label for="ac-cli">Cliente / socio</label><select id="ac-cli"><option value="">Selecciona un cliente</option>${clientesMay.map((c) => `<option${c.documento === acuerdo?.ruc ? ' selected' : ''}>${e(c.razon)}</option>`).join('')}</select></div>
        <div class="field"><label for="ac-comp">Comprobante</label><select id="ac-comp"><option>Factura</option><option${acuerdo?.serie.startsWith('B') ? ' selected' : ''}>Boleta</option></select></div>
        <div class="field full"><label for="ac-ref">Nombre o referencia del acuerdo</label><input id="ac-ref" value="${e(acuerdo?.ref || '')}" placeholder="Ej.: Juega 60 minutos LUNES A VIERNES" autocomplete="off"></div>
        <div class="field"><label for="ac-sede">Sede de emisión</label><select id="ac-sede"><option value="">Selecciona una sede</option>${SEDES_MAY.map((x) => `<option${x === acuerdo?.sede ? ' selected' : ''}>${e(x)}</option>`).join('')}</select></div>
      </div></section>
      <section class="card may-info"><h3 class="step"><span>2</span>Productos o servicios</h3>
        <p class="note info">${s('info')}<span>Ingresa el importe total de cada línea, incluido IGV. La cantidad describe las unidades vendidas; no vuelve a multiplicar ese importe. Puedes ingresar S/ 0.00 para un canje o cortesía.</span></p>
        <div class="lineas" data-lineas></div>
        <div class="lineas-foot"><button type="button" class="btn sm" data-add>${s('plus')}Añadir producto o servicio</button><span data-conteo></span></div>
      </section>
      <section class="card may-info"><h3 class="step"><span>3</span>Condiciones e impuestos</h3>
        <div class="fields"><div class="field"><label for="ac-desc">Descuento comercial</label><select id="ac-desc" data-desc><option value="0">Sin descuento</option><option value="5">5%</option><option value="10">10%</option><option value="15">15%</option></select></div></div>
        <dl class="resumen" data-resumen aria-live="polite"></dl>
      </section>
      <section class="card may-info"><h3 class="step"><span>4</span>Programación de pagos</h3>
        <div class="fields three">
          <div class="field"><label for="ac-forma">Forma de pago</label><select id="ac-forma" data-forma><option>Crédito en cuotas</option><option>Contado</option></select></div>
          <div class="field"><label for="ac-cuotas">Número de cuotas</label><input id="ac-cuotas" data-cuotas type="number" min="1" max="12" value="${acuerdo?.cuotas ?? 2}" inputmode="numeric"></div>
          <div class="field"><label for="ac-primera">Primera fecha de pago</label><input id="ac-primera" type="date" value="${vence}"></div>
        </div>
        <p class="help" data-cuota-txt></p>
      </section>
      <p class="note">Se emitirá un solo comprobante por el total antes de cobrar. Cada abono se vinculará a ese documento. Las cuotas se calculan sobre el neto a pagar al proveedor y vencen cada 30 días. La detracción se muestra por separado y no es un descuento comercial. Los productos de este acuerdo no descuentan inventario.</p>`;
  };
  const initAcuerdo = (box, acuerdo) => {
    const { money: m } = UI();
    const $ = (q) => box.querySelector(q);
    const lineas = $('[data-lineas]');
    const calc = () => {
      const ls = [...lineas.querySelectorAll('.linea')];
      const num = (l, k) => Number(l.querySelector(`[data-l="${k}"]`).value) || 0;
      const sub = r2(ls.reduce((t, l) => t + num(l, 'imp'), 0));
      const und = ls.reduce((t, l) => t + num(l, 'cant'), 0);
      ls.forEach((l) => { l.querySelector('[data-del]').disabled = ls.length === 1; });
      $('[data-conteo]').textContent = `${ls.length} productos o servicios · ${und} unidades en total`;
      const desc = r2(sub * Number($('[data-desc]').value) / 100);
      const total = r2(sub - desc), base = r2(total / 1.18), igv = r2(total - base);
      const det = total > 700 ? r2(total * 0.12) : 0, neto = r2(total - det);
      $('[data-resumen]').innerHTML = [
        ['Subtotal con IGV', sub], ['Descuento comercial', -desc], ['Base imponible (sin IGV)', base], ['IGV (18%)', igv],
        ['Total del comprobante', total, 'fuerte'], ['Detracción (depósito al Banco de la Nación)', det], ['Neto a pagar al proveedor', neto, 'fuerte'],
      ].map(([l, v, c]) => `<div class="${c || ''}"><dt>${l}</dt><dd>${m(v)}</dd></div>`).join('');
      const contado = $('[data-forma]').value === 'Contado';
      const n = Math.max(1, Math.round(Number($('[data-cuotas]').value) || 1));
      $('[data-cuotas]').disabled = contado;
      $('[data-cuota-txt]').textContent = contado ? `Un solo pago de ${m(neto)} en la fecha indicada.` : `${n} ${n === 1 ? 'cuota' : 'cuotas'} de ${m(r2(neto / n))} · vencen cada 30 días.`;
    };
    box.addEventListener('input', calc);
    box.addEventListener('change', calc);
    box.addEventListener('click', (ev) => {
      if (ev.target.closest('[data-add]')) {
        lineas.insertAdjacentHTML('beforeend', lineaHTML());
        lineas.lastElementChild.querySelector('input').focus();
        return calc();
      }
      const del = ev.target.closest('[data-del]');
      if (del && !del.disabled) { del.closest('.linea').remove(); calc(); }
    });
    const iniciales = acuerdo?.lineas ?? [undefined];
    lineas.innerHTML = iniciales.map(lineaHTML).join('');
    calc();
  };

  /* Formulario: nuevo o editar cliente mayorista */
  const formClienteMay = (c) => {
    const { svg: s, esc: e } = UI();
    const v = (k) => (c ? e(c[k] || '') : '');
    return `
      <section class="card may-info"><h3 class="step">Identificación y datos fiscales</h3><div class="fields">
        <div class="field"><label for="cm-tipo">Tipo de documento</label><select id="cm-tipo" data-tipo><option value="RUC">RUC - Empresa o persona con negocio</option><option value="DNI"${c?.tipoDoc === 'DNI' ? ' selected' : ''}>DNI - Persona natural</option><option value="CE"${c?.tipoDoc === 'CE' ? ' selected' : ''}>CE - Carné de extranjería</option></select></div>
        <div class="field"><label for="cm-doc">Número de documento</label><div class="input-btn"><input id="cm-doc" data-doc inputmode="numeric" maxlength="11" value="${v('documento')}" placeholder="11 dígitos" autocomplete="off"><button type="button" class="btn" data-ruc>${s('search')}Consultar RUC</button></div></div>
        <div class="field"><label for="cm-nom">Nombre comercial / cliente</label><input id="cm-nom" data-nom value="${v('cliente')}" autocomplete="off"></div>
        <div class="field"><label for="cm-raz">Razón social</label><input id="cm-raz" data-raz value="${v('razon')}" autocomplete="off"></div>
        <div class="field full"><label for="cm-dir">Dirección fiscal</label><input id="cm-dir" data-dir value="${v('direccion')}" autocomplete="off"></div>
      </div></section>
      <section class="card may-info"><h3 class="step">Contacto</h3><div class="fields">
        <div class="field"><label for="cm-mail">Correo <small>(opcional)</small></label><input id="cm-mail" type="email" value="${v('correo')}" placeholder="correo@empresa.com" autocomplete="off"></div>
        <div class="field"><label for="cm-tel">Teléfono <small>(opcional)</small></label><input id="cm-tel" type="tel" value="${v('telefono')}" placeholder="9 dígitos" autocomplete="off"></div>
      </div></section>`;
  };
  const initClienteMay = (box) => {
    const $ = (q) => box.querySelector(q);
    const sync = () => {
      const tipo = $('[data-tipo]').value;
      $('[data-ruc]').hidden = tipo !== 'RUC';
      $('[data-doc]').placeholder = tipo === 'RUC' ? '11 dígitos' : tipo === 'DNI' ? '8 dígitos' : 'Número de carné';
    };
    $('[data-tipo]').addEventListener('change', sync);
    box.addEventListener('click', (ev) => {
      if (!ev.target.closest('[data-ruc]')) return;
      const doc = $('[data-doc]').value.trim();
      if (!/^\d{11}$/.test(doc)) { UI().toast('Ingresa un RUC de 11 dígitos para consultar.'); return $('[data-doc]').focus(); }
      const c = clientesMay.find((x) => x.documento === doc) || { cliente: 'EMPRESA DE EJEMPLO', razon: 'EMPRESA DE EJEMPLO S.A.C.', direccion: 'AV. EJEMPLO NRO. 100' };
      $('[data-raz]').value = c.razon;
      $('[data-dir]').value = c.direccion;
      if (!$('[data-nom]').value) $('[data-nom]').value = c.cliente;
      UI().toast('Datos completados desde SUNAT (consulta simulada).');
    });
    sync();
  };

  M.terceros = {
    titulo: 'Canjes / Terceros', area: 'Operación diaria', subtitulo: 'Acuerdos con terceros, comprobantes y cobranza de clientes mayoristas.',
    tabs: [
      { id: 'acuerdos', t: 'Acuerdos mayoristas', icono: 'deal', vista: 'tabla', paginador: 'simple',
        panel: 'Acuerdos mayoristas', accionesEnCabecera: true,
        filtros: [{ tipo: 'select', etiqueta: 'Filtrar acuerdos por sede', l: 'Filtrar acuerdos por sede', campo: 'sede', opciones: ['Todas mis sedes', ...SEDES_MAY] }],
        acciones: [{ t: 'Nuevo acuerdo', tipo: 'primary', abre: 'acuerdo' }],
        columnas: [
          { t: 'Acuerdo / Cliente', k: 'titulo', tipo: 'principal', sub: 'ref', min: 280 }, { t: 'Sede', k: 'sede' }, { t: 'Fecha', k: 'fechaTxt', nw: true },
          { t: 'Cuotas', k: 'cuotas', r: true }, { t: 'Total', k: 'total', tipo: 'dinero' }, { t: 'Cobrado', k: 'cobrado', tipo: 'dinero' }, { t: 'Saldo', k: 'saldo', tipo: 'dinero' },
          { t: 'Estado', k: 'estado', tipo: 'estado', tonos: { 'Sin pagos': 'warn', 'Pago parcial': 'primary', Pagado: 'ok' } },
          { t: 'Acciones', k: '', tipo: 'acciones', botones: ['ver', 'editar', 'eliminar'], r: true },
        ],
        filas: acuerdosMay, editar: 'acuerdo', eliminarTipo: 'acuerdo', eliminarCampo: 'titulo',
        detalle: { titulo: (a) => `Acuerdo mayorista #${a.n}`, html: detalleAcuerdo } },
      { id: 'clientes', t: 'Clientes mayoristas', icono: 'users', vista: 'tabla', paginador: 'simple',
        panel: 'Clientes mayoristas', accionesEnCabecera: true,
        filtros: [{ tipo: 'buscar', ph: 'Buscar por RUC, DNI o razón social' }],
        acciones: [{ t: 'Nuevo cliente', tipo: 'primary', abre: 'cliente' }],
        columnas: [
          { t: 'Cliente', k: 'cliente', tipo: 'principal', min: 200 }, { t: 'Documento', k: 'docTxt', nw: true }, { t: 'Razón social / nombres', k: 'razon', min: 200 }, { t: 'Dirección', k: 'direccion', min: 260 },
          { t: 'Acciones', k: '', tipo: 'acciones', botones: ['ver', 'editar', 'eliminar'], r: true },
        ],
        filas: clientesMay, editar: 'cliente', eliminarTipo: 'cliente', eliminarCampo: 'razon',
        detalle: { titulo: () => 'Cliente mayorista', ancho: 'mid', html: detalleClienteMay } },
    ],
    formularios: {
      acuerdo: { titulo: (a) => a ? `Editar acuerdo mayorista #${a.n}` : 'Nuevo acuerdo mayorista', ancho: 'wide', enviar: 'Guardar acuerdo',
        aviso: (a) => a ? 'Cambios del acuerdo guardados (datos de ejemplo).' : 'Acuerdo guardado (datos de ejemplo).', html: formAcuerdo, init: initAcuerdo },
      cliente: { titulo: (c) => (c ? 'Editar cliente mayorista' : 'Nuevo cliente mayorista'), enviar: 'Guardar cliente',
        aviso: (c) => (c ? 'Cambios del cliente guardados (datos de ejemplo).' : 'Cliente guardado (datos de ejemplo).'), html: formClienteMay, init: initClienteMay },
    },
  };

  const flujo = [
    { fecha: '2026-12-08', hora: '12:41', origen: 'Venta POS', detalle: 'Entrada general · T-004812', comprobante: 'B001-2311', metodo: 'Efectivo', grupo: 'Efectivo', categoria: 'Taquilla', monto: 300, sede: 'Primavera', usuario: 'Lucía Ramos', estado: 'Pagado' },
    { fecha: '2026-12-08', hora: '12:18', origen: 'Venta POS', detalle: 'Paquete familiar · T-004811', comprobante: 'B002-0420', metodo: 'Yape', grupo: 'POS', categoria: 'Taquilla', monto: 200, sede: 'La Molina', usuario: 'Jorge Salas', estado: 'Pagado' },
    { fecha: '2026-12-08', hora: '11:52', origen: 'Venta POS', detalle: 'Consumo cafetería · T-004810', comprobante: 'B003-0712', metodo: 'Plin', grupo: 'POS', categoria: 'Cafetería', monto: 100, sede: 'Primavera', usuario: 'Rosa Quispe', estado: 'Pagado' },
    { fecha: '2026-12-07', hora: '19:05', origen: 'Reserva', detalle: 'Adelanto cumpleaños', comprobante: 'B001-2306', metodo: 'Tarjeta de crédito', grupo: 'POS', categoria: 'Eventos', monto: 400, sede: 'Primavera', usuario: 'Lucía Ramos', estado: 'Pagado' },
    { fecha: '2026-12-07', hora: '17:40', origen: 'Venta POS', detalle: 'Entradas grupales', comprobante: 'B002-0418', metodo: 'Tarjeta de débito', grupo: 'POS', categoria: 'Taquilla', monto: 300, sede: 'La Molina', usuario: 'Jorge Salas', estado: 'Pagado' },
    { fecha: '2026-12-06', hora: '15:10', origen: 'Acuerdo mayorista', detalle: 'Abono de visita escolar', comprobante: 'F003-0120', metodo: 'Transferencia', grupo: 'Transferencia', categoria: 'Eventos', monto: 600, sede: 'Primavera', usuario: 'Rosa Quispe', estado: 'Conciliada' },
    { fecha: '2026-11-30', hora: '13:02', origen: 'Anulación POS', detalle: 'Ticket anulado · sin efecto neto', comprobante: 'B001-2290', metodo: 'Efectivo', grupo: 'Efectivo', categoria: 'Taquilla', monto: 0, sede: 'Primavera', usuario: 'Lucía Ramos', estado: 'Anulada' },
    soloSN({ fecha: '2026-12-07', hora: '16:22', origen: 'Canje web', detalle: 'Entrada promocional', comprobante: 'CJ-0098', metodo: 'Joinnus', grupo: 'Joinnus', categoria: 'Taquilla', monto: 0, sede: 'La Molina', usuario: 'Jorge Salas', estado: 'Canjeado' }),
    soloSN({ fecha: '2026-12-06', hora: '14:10', origen: 'Canje de cupón', detalle: 'Paquete promocional', comprobante: 'CC-0042', metodo: 'Cuponatic', grupo: 'Cuponatic', categoria: 'Taquilla', monto: 0, sede: 'Primavera', usuario: 'Rosa Quispe', estado: 'Pendiente' }),
  ];
  const arqueos = [
    ['2026-12-08', 'Primavera', 'Lucía Ramos', 300, 0, 0, 0, 0, 0, 'Cuadra', 0],
    ['2026-12-08', 'La Molina', 'Jorge Salas', 0, 200, 0, 0, 0, 0, 'Cuadra', 0],
    ['2026-12-08', 'Primavera', 'Rosa Quispe', 0, 0, 100, 0, 0, 0, 'No cuadra', -10],
    ['2026-12-07', 'Primavera', 'Lucía Ramos', 0, 0, 0, 400, 0, 0, 'Cuadra', 0],
    ['2026-12-07', 'La Molina', 'Jorge Salas', 0, 0, 0, 0, 300, 0, 'Cuadra', 0],
    ['2026-12-06', 'Primavera', 'Rosa Quispe', 0, 0, 0, 0, 0, 600, 'Cuadra', 0],
  ].map(([fecha, sede, usuario, efectivo, yape, plin, credito, debito, otros, estado, diferencia], i) => ({
    codigo: 'ARQ-00' + (81 + i), fecha, sede, usuario, efectivo, yape, plin, credito, debito, otros,
    total: efectivo + yape + plin + credito + debito + otros, fondo: 100, estado, diferencia,
    nota: diferencia ? 'Voucher de Plin por S/ 10.00 pendiente de sustento.' : 'Importes cotejados con efectivo y vouchers.',
  }));
  M.caja = {
    titulo: 'Flujo de Caja', area: 'Finanzas', subtitulo: 'Consulta los cobros netos y revisa el arqueo de cada usuario.',
    acciones: [{ t: 'Exportar Excel', tipo: 'excel', archivo: 'Flujo-de-caja' }, { t: 'Imprimir cuadre', icono: 'print' }, { t: 'Guardar arqueo', tipo: 'primary', icono: 'check', abre: 'arqueo' }],
    tabs: [
      { id: 'flujo', t: 'Flujo de caja', vista: 'tabla',
        kpis: [{ l: 'Total neto', v: soles(1900), h: 'Sin fondo inicial · transferencia: S/ 600.00' }, { l: 'Efectivo', v: soles(300) }, { l: 'QR y tarjetas', v: soles(1000), h: 'Yape: S/ 200 · Plin: S/ 100 · Crédito: S/ 400 · Débito: S/ 300' }, soloSN({ l: 'Joinnus / Cuponatic', v: soles(0), h: '2 registros de canje · sin ingreso de caja' })],
        filtros: [{ tipo: 'buscar', ph: 'Comprobante, ticket o detalle' }, sedeFiltro,
          { tipo: 'select', l: 'Medio de pago', campo: 'metodo', opciones: ['Todos los medios', 'Efectivo', 'Yape', 'Plin', 'Tarjeta de crédito', 'Tarjeta de débito', 'Transferencia', medioSN('Joinnus'), medioSN('Cuponatic')] },
          { tipo: 'select', l: 'Grupo de pago', campo: 'grupo', opciones: ['Todos los grupos', 'Efectivo', 'POS', 'Transferencia', medioSN('Joinnus'), medioSN('Cuponatic')] },
          { tipo: 'select', l: 'Usuario', campo: 'usuario', opciones: ['Todos los usuarios', ...usuarios] },
          { tipo: 'select', l: 'Categoría', campo: 'categoria', opciones: ['Todas las categorías', 'Taquilla', 'Cafetería', 'Eventos'] }, estadoFiltro(['Pagado', 'Conciliada', 'Anulada', 'Canjeado', 'Pendiente']), periodo],
        columnas: [{ t: 'Fecha', k: 'fecha', tipo: 'fecha' }, { t: 'Hora', k: 'hora' }, { t: 'Origen / detalle', k: 'origen', tipo: 'principal', sub: 'detalle' }, { t: 'Comprobante', k: 'comprobante' }, { t: 'Método', k: 'metodo' }, { t: 'Categoría del producto', k: 'categoria' }, { t: 'Monto', k: 'monto', tipo: 'dinero', signo: true }, { t: 'Estado', k: 'estado', tipo: 'estado' }, ver], filas: flujo,
        detalle: { titulo: 'comprobante', sub: 'detalle', secciones: [
          { t: 'Movimiento', icono: 'doc', kv: [['Fecha', 'fecha'], ['Hora', 'hora'], ['Origen', 'origen'], ['Detalle', 'detalle'], ['Categoría', 'categoria']] },
          { t: 'Cobro y responsable', icono: 'money', kv: [['Método', 'metodo'], ['Monto neto', 'monto', 'dinero'], ['Sede', 'sede'], ['Usuario', 'usuario'], ['Estado', 'estado']] },
        ], acciones: [cerrar, { t: 'Ver comprobante', icono: 'doc' }] } },
      { id: 'arqueo', t: 'Arqueo por usuario', vista: 'tabla',
        kpis: [{ l: 'Total neto del período', v: soles(1900), h: 'Sin fondo inicial' }, { l: 'Arqueos guardados', v: '6' }, { l: 'Cuadrados', v: '5', tono: 'ok' }, { l: 'Con diferencias', v: '1', h: 'Faltante: S/ 10.00', tono: 'danger' }],
        filtros: [sedeFiltro, { tipo: 'select', l: 'Usuario', campo: 'usuario', opciones: ['Todos los usuarios', ...usuarios] }, estadoFiltro(['Cuadra', 'No cuadra']), periodo],
        columnas: [{ t: 'Día', k: 'fecha', tipo: 'fecha' }, { t: 'Sede', k: 'sede' }, { t: 'Usuario', k: 'usuario', tipo: 'usuario' }, ...[['Efectivo', 'efectivo'], ['QR Yape', 'yape'], ['QR Plin', 'plin'], ['Crédito', 'credito'], ['Débito', 'debito'], ['Otros', 'otros'], ['Total neto', 'total']].map(([t, k]) => ({ t, k, tipo: 'dinero' })), { t: 'Estado', k: 'estado', tipo: 'estado' }, ver], filas: arqueos,
        detalle: { titulo: 'codigo', sub: 'usuario', secciones: [
          { t: 'Cierre del usuario', icono: 'user', kv: [['Día', 'fecha'], ['Sede', 'sede'], ['Usuario', 'usuario'], ['Estado', 'estado']] },
          { t: 'Cobros del sistema', icono: 'money', kv: [['Efectivo', 'efectivo', 'dinero'], ['Yape', 'yape', 'dinero'], ['Plin', 'plin', 'dinero'], ['Crédito', 'credito', 'dinero'], ['Débito', 'debito', 'dinero'], ['Otros / transferencia', 'otros', 'dinero']] },
          { t: 'Resultado del arqueo', icono: 'check', kv: [['Fondo inicial', 'fondo', 'dinero'], ['Total neto sin fondo', 'total', 'dinero'], ['Diferencia declarada', 'diferencia', 'dinero'], ['Nota', 'nota']] },
        ], acciones: [cerrar, { t: 'Imprimir arqueo', icono: 'print' }] } },
    ],
    formularios: { arqueo: { titulo: 'Guardar arqueo', sub: 'El efectivo declarado incluye el fondo inicial; el total neto lo excluye.', enviar: 'Guardar arqueo', secciones: [
      { t: 'Fondo inicial', icono: 'money', campos: [fechaCampo, sedeCampo, { l: 'Usuario', tipo: 'select', opciones: usuarios }, importe('Fondo inicial de efectivo', 100)] },
      { t: 'Montos declarados por medio', icono: 'bank', campos: [importe('Efectivo contado, incluido el fondo', 400), importe('QR Yape', 0), importe('QR Plin', 0), importe('Tarjeta de crédito', 0), importe('Tarjeta de débito', 0), importe('Transferencia y otros', 0)] },
      { t: 'Nota', icono: 'doc', campos: [{ l: 'Observación general', tipo: 'textarea', full: true, opcional: true }, { l: 'Detalle de diferencias por medio', tipo: 'textarea', full: true, opcional: true, ph: 'Indica el medio, el importe y el motivo.' }] },
    ] } },
  };

  const chica = [
    ['2026-12-08', 'Gasto', 'Movilidad', 'Taxi para recojo de insumos', -35, 'Lucía Ramos', 'B001-0982', 'Primavera', 'Registrado'],
    ['2026-12-08', 'Gasto', 'Limpieza', 'Paños y desinfectante', -85, 'Jorge Salas', 'F001-0651', 'La Molina', 'Registrado'],
    ['2026-12-07', 'Reposición', 'Fondo de caja', 'Depósito de Tesorería', 1000, 'Rosa Quispe', 'OP-781420', 'Primavera', 'Conciliada'],
    ['2026-12-06', 'Gasto', 'Mantenimiento', 'Reparación de cerradura', -120, 'Rosa Quispe', 'B002-0137', 'Primavera', 'En revisión'],
    ['2026-12-05', 'Gasto', 'Útiles de oficina', 'Papel y lapiceros', -60, 'Lucía Ramos', 'F001-0418', 'Primavera', 'Registrado'],
    ['2026-12-03', 'Reposición', 'Fondo de caja', 'Entrega de efectivo de Tesorería', 500, 'Jorge Salas', 'ENT-0031', 'La Molina', 'Registrado'],
    ['2026-12-02', 'Gasto', 'Alimentación', 'Refrigerio de inventario', -100, 'Jorge Salas', 'B003-0270', 'La Molina', 'Registrado'],
    ['2026-11-30', 'Reposición', 'Fondo de caja', 'Fondo de apertura de diciembre', 800, 'Lucía Ramos', 'ENT-0028', 'Primavera', 'Registrado'],
  ].map(([fecha, tipo, categoria, descripcion, movimiento, responsable, comprobante, sede, estado], i) => ({ fecha, tipo, categoria, descripcion, movimiento, responsable, comprobante, sede, estado, codigo: 'CC-00' + (151 + i), moneda: 'PEN' }));
  M.caja_chica = {
    titulo: 'Caja Chica', area: 'Finanzas', subtitulo: 'Controla el fondo por sede y conserva el sustento de cada gasto.',
    acciones: [{ t: 'Exportar Excel', tipo: 'excel', archivo: 'Caja-chica' }, { t: 'Reponer fondo', icono: 'money', abre: 'reposicion' }, { t: 'Registrar gasto', tipo: 'primary', abre: 'gasto' }],
    tabs: [{ id: 'historial', t: 'Historial de movimientos', vista: 'tabla',
      kpis: [{ l: 'Saldo disponible', v: soles(1900), h: 'Todas las sedes · PEN' }, { l: 'Gastos del mes', v: soles(400), h: '5 gastos en diciembre' }, { l: 'Reposiciones del mes', v: soles(1500), h: 'Saldo al 30 nov: S/ 800.00' }],
      filtros: [{ tipo: 'buscar', ph: 'Descripción, responsable o comprobante' }, sedeFiltro, { tipo: 'seg', campo: 'tipo', opciones: ['Todos los movimientos', 'Reposición', 'Gasto'] }, { tipo: 'select', l: 'Categoría', campo: 'categoria', opciones: ['Todas las categorías', 'Fondo de caja', 'Movilidad', 'Limpieza', 'Mantenimiento', 'Útiles de oficina', 'Alimentación'] }, periodo],
      columnas: [{ t: 'Fecha de registro', k: 'fecha', tipo: 'fecha' }, { t: 'Tipo', k: 'tipo' }, { t: 'Categoría', k: 'categoria' }, { t: 'Descripción', k: 'descripcion', tipo: 'principal', sub: 'sede' }, { t: 'Movimiento', k: 'movimiento', tipo: 'dinero', signo: true }, { t: 'Responsable', k: 'responsable', tipo: 'usuario' }, { t: 'Comprobante', k: 'comprobante' }, { t: 'Estado', k: 'estado', tipo: 'estado' }, ver], filas: chica,
      detalle: { titulo: 'codigo', sub: 'descripcion', secciones: [
        { t: 'Datos del movimiento', icono: 'money', kv: [['Fecha de registro', 'fecha'], ['Tipo', 'tipo'], ['Categoría', 'categoria'], ['Descripción', 'descripcion'], ['Movimiento', 'movimiento', 'dinero']] },
        { t: 'Responsable y sustento', icono: 'doc', kv: [['Sede', 'sede'], ['Responsable', 'responsable'], ['Comprobante / referencia', 'comprobante'], ['Moneda', 'moneda'], ['Estado', 'estado']] },
      ], acciones: [cerrar, { t: 'Ver sustento', icono: 'eye' }] },
    }],
    formularios: {
      reposicion: { titulo: 'Reponer fondo', enviar: 'Registrar reposición', secciones: [
        { t: 'Datos de la reposición', icono: 'money', campos: [sedeCampo, { l: 'Moneda', tipo: 'select', opciones: ['PEN', 'USD'] }, importe('Monto de reposición'), { l: 'Fecha de entrega', tipo: 'date', v: '2026-12-08' }, { l: 'Motivo', tipo: 'textarea', full: true }] },
        { t: 'Entrega y comprobante', icono: 'doc', campos: [{ l: 'Referencia de entrega o depósito', ph: 'OP-781420' }, { l: 'Responsable', tipo: 'select', opciones: usuarios }, { l: 'Adjuntar comprobante', tipo: 'file', opcional: true, full: true, ayuda: 'PDF, JPG, PNG o WebP · máximo 5 MB' }] },
      ] },
      gasto: { titulo: 'Registrar gasto', enviar: 'Registrar gasto', secciones: [
        { t: 'Datos del gasto', icono: 'money', campos: [sedeCampo, { l: 'Moneda', tipo: 'select', opciones: ['PEN', 'USD'] }, importe('Monto del gasto'), { l: 'Categoría', tipo: 'select', opciones: ['Movilidad', 'Limpieza', 'Mantenimiento', 'Útiles de oficina', 'Alimentación'] }, { l: 'Motivo del gasto', tipo: 'textarea', full: true }] },
        { t: 'Responsable y comprobante', icono: 'doc', campos: [{ l: 'Responsable', tipo: 'select', opciones: usuarios }, { l: 'Número de comprobante', ph: 'B001-0982' }, { l: 'Adjuntar archivo', tipo: 'file', opcional: true, full: true, ayuda: 'PDF, JPG, PNG o WebP · máximo 5 MB' }] },
      ] },
    },
  };

  const cuentas = ['BCP · Soles', 'Interbank · Soles', 'BBVA · Dólares'];
  const bancos = [
    ['2026-12-08', 'Abono de cobros digitales', 'OP-781421', 'Ingreso', 1200, 11200, 'BCP · Soles', 'PEN', 'F01', 'Conciliada'],
    ['2026-12-07', 'Reposición de caja chica', 'OP-781420', 'Egreso', -1000, 10000, 'BCP · Soles', 'PEN', 'F07', 'Conciliada'],
    ['2026-12-06', 'Pago de proveedor de insumos', 'OP-781419', 'Egreso', -800, 11000, 'BCP · Soles', 'PEN', 'F03', 'Pendiente'],
    ['2026-12-05', 'Depósito de ventas', 'OP-781418', 'Ingreso', 1800, 11800, 'BCP · Soles', 'PEN', 'F01', 'Conciliada'],
    ['2026-12-08', 'Abono de acuerdo mayorista', 'IB-451208', 'Ingreso', 2360, 7360, 'Interbank · Soles', 'PEN', 'F02', 'En revisión'],
    ['2026-12-04', 'Comisión de mantenimiento', 'IB-451204', 'Egreso', -40, 5000, 'Interbank · Soles', 'PEN', 'F08', 'Pendiente'],
    ['2026-12-03', 'Abono de reserva en dólares', 'BB-912003', 'Ingreso', 500, 2500, 'BBVA · Dólares', 'USD', 'F02', 'Conciliada'],
    ['2026-11-28', 'Pago de servicio en dólares', 'BB-911028', 'Egreso', -200, 2000, 'BBVA · Dólares', 'USD', 'F04', 'Conciliada'],
  ].map(([fecha, descripcion, referencia, tipo, monto, saldo, cuenta, moneda, flujo, estado]) => ({ fecha, descripcion, referencia, tipo, monto, saldo, cuenta, moneda, flujo, estado, vinculo: estado === 'Conciliada' ? 'Vínculo confirmado' : estado === 'En revisión' ? 'Coincidencia por validar' : 'Sin vínculo' }));
  const cuentaFiltro = { tipo: 'select', l: 'Cuenta bancaria', campo: 'cuenta', opciones: ['Todas las cuentas', ...cuentas] };
  const docsBanco = [
    ['Extracto BCP diciembre', 'Estado de cuenta', '2026-12-08', cuentas[0], 'PDF', 'Registrado', 'extracto-bcp-diciembre.pdf'],
    ['Movimientos BCP diciembre', 'Importación', '2026-12-08', cuentas[0], 'XLSX', 'Aprobado', 'movimientos-bcp-diciembre.xlsx'],
    ['Sustento de reposición OP-781420', 'Voucher', '2026-12-07', cuentas[0], 'PDF', 'Conciliada', 'reposicion-op-781420.pdf'],
    ['Extracto Interbank diciembre', 'Estado de cuenta', '2026-12-08', cuentas[1], 'PDF', 'En revisión', 'extracto-interbank-diciembre.pdf'],
    ['Voucher IB-451208', 'Voucher', '2026-12-08', cuentas[1], 'PNG', 'Pendiente', 'voucher-ib-451208.png'],
    ['Extracto BBVA diciembre', 'Estado de cuenta', '2026-12-08', cuentas[2], 'PDF', 'Registrado', 'extracto-bbva-diciembre.pdf'],
  ].map(([documento, tipo, fecha, cuenta, formato, estado, archivo], i) => ({ documento, tipo, fecha, cuenta, formato, estado, archivo, responsable: usuarios[i % 3], periodo: 'Diciembre 2026' }));
  M.bancos = {
    titulo: 'Bancos y movimientos', area: 'Finanzas', subtitulo: 'Revisa estados de cuenta, vincula operaciones y conserva los documentos del mes.',
    acciones: [{ t: 'Descargar plantilla', icono: 'download', aviso: 'Plantilla Excel de movimientos preparada (simulado).' }, { t: 'Exportar Excel', tipo: 'excel', archivo: 'Movimientos-bancarios' }, { t: 'Importar movimientos', icono: 'upload', abre: 'importar' }, { t: 'Nueva cuenta', tipo: 'primary', abre: 'cuenta' }],
    tabs: [
      { id: 'movimientos', t: 'Movimientos', vista: 'tabla',
        kpis: [{ l: 'Saldo de cuentas en soles', v: soles(18560), h: 'BCP e Interbank · al 08 dic' }, { l: 'Ingresos del período PEN', v: soles(5360) }, { l: 'Egresos del período PEN', v: soles(1840) }, { l: 'Por vincular o revisar', v: '3', tono: 'warn', h: 'Saldo USD: US$ 2,500.00 · separado de PEN' }],
        filtros: [{ tipo: 'buscar', ph: 'Descripción, operación o referencia' }, cuentaFiltro, { tipo: 'seg', campo: 'tipo', opciones: ['Todos los tipos', 'Ingreso', 'Egreso'] }, estadoFiltro(['Conciliada', 'Pendiente', 'En revisión']), periodo],
        columnas: [{ t: 'Fecha', k: 'fecha', tipo: 'fecha' }, { t: 'Descripción de operación', k: 'descripcion', tipo: 'principal', sub: 'cuenta' }, { t: 'Operación / referencia', k: 'referencia' }, { t: 'Tipo', k: 'tipo' }, { t: 'Monto', k: 'monto', tipo: 'dinero', signo: true }, { t: 'Saldo banco', k: 'saldo', tipo: 'dinero' }, { t: 'Código de flujo', k: 'flujo' }, { t: 'Estado de vínculo', k: 'estado', tipo: 'estado' }, ver], filas: bancos,
        detalle: { titulo: 'referencia', sub: 'descripcion', secciones: [
          { t: 'Operación bancaria', icono: 'bank', kv: [['Fecha', 'fecha'], ['Cuenta', 'cuenta'], ['Referencia', 'referencia'], ['Descripción', 'descripcion'], ['Tipo', 'tipo']] },
          { t: 'Importes y clasificación', icono: 'money', kv: [['Monto', 'monto', 'dinero'], ['Saldo banco', 'saldo', 'dinero'], ['Moneda', 'moneda'], ['Código de flujo', 'flujo']] },
          { t: 'Vinculación', icono: 'link', kv: [['Estado', 'estado'], ['Detalle del vínculo', 'vinculo']] },
        ], acciones: [cerrar, { t: 'Revisar coincidencias', icono: 'link' }, { t: 'Ver documento', icono: 'doc' }] } },
      { id: 'cuentas', t: 'Cuentas', vista: 'tarjetas',
        kpis: [{ l: 'Cuentas registradas', v: '3' }, { l: 'Saldo PEN', v: soles(18560) }, { l: 'Saldo USD', v: 'US$ 2,500.00', h: 'Sin conversión de moneda' }],
        tarjetas: [
          { t: cuentas[0], icono: 'bank', badge: 'Activo', kv: [['Banco', 'BCP'], ['Tipo', 'Corriente'], ['Número', '191-2345678-0-12'], ['Moneda', 'PEN'], ['Saldo', soles(11200)], ['Titular', 'Parques Loma Clara SAC']] },
          { t: cuentas[1], icono: 'bank', badge: 'Activo', kv: [['Banco', 'Interbank'], ['Tipo', 'Corriente'], ['Número', '200-3214567890'], ['Moneda', 'PEN'], ['Saldo', soles(7360)], ['Titular', 'Parques Loma Clara SAC']] },
          { t: cuentas[2], icono: 'bank', badge: 'Activo', kv: [['Banco', 'BBVA'], ['Tipo', 'Ahorros'], ['Número', '0011-0234-0100123456'], ['Moneda', 'USD'], ['Saldo', 'US$ 2,500.00'], ['Titular', 'Parques Loma Clara SAC']] },
        ] },
      { id: 'documentos', t: 'Documentos del mes', vista: 'tabla',
        kpis: [{ l: 'Documentos de diciembre', v: '6' }, { l: 'Estados de cuenta', v: '3' }, { l: 'Por revisar', v: '2', tono: 'warn' }],
        filtros: [{ tipo: 'buscar', ph: 'Documento o nombre de archivo' }, cuentaFiltro, { tipo: 'select', l: 'Tipo de documento', campo: 'tipo', opciones: ['Todos los tipos', 'Estado de cuenta', 'Importación', 'Voucher'] }, estadoFiltro(['Registrado', 'Aprobado', 'Conciliada', 'En revisión', 'Pendiente'])],
        columnas: [{ t: 'Documento', k: 'documento', tipo: 'principal', sub: 'archivo' }, { t: 'Cuenta', k: 'cuenta' }, { t: 'Tipo', k: 'tipo' }, { t: 'Fecha', k: 'fecha', tipo: 'fecha' }, { t: 'Formato', k: 'formato' }, { t: 'Estado', k: 'estado', tipo: 'estado' }, ver], filas: docsBanco,
        detalle: { titulo: 'documento', sub: 'archivo', secciones: [
          { t: 'Documento del mes', icono: 'doc', kv: [['Archivo', 'archivo'], ['Tipo', 'tipo'], ['Formato', 'formato'], ['Fecha de registro', 'fecha'], ['Período', 'periodo']] },
          { t: 'Cuenta y revisión', icono: 'bank', kv: [['Cuenta', 'cuenta'], ['Responsable', 'responsable'], ['Estado', 'estado']] },
        ], acciones: [cerrar, { t: 'Ver documento', icono: 'eye' }, { t: 'Descargar documento', icono: 'download' }] } },
    ],
    formularios: {
      cuenta: { titulo: 'Nueva cuenta', enviar: 'Guardar cuenta', secciones: [
        { t: 'Datos de la cuenta', icono: 'bank', campos: [{ l: 'Banco', tipo: 'select', opciones: ['BCP', 'Interbank', 'BBVA', 'Scotiabank'] }, { l: 'Tipo de cuenta', tipo: 'select', opciones: ['Corriente', 'Ahorros'] }, { l: 'Número de cuenta' }, { l: 'Moneda', tipo: 'select', opciones: ['PEN', 'USD'] }, { l: 'Razón social del titular', full: true, v: 'Parques Loma Clara SAC' }] },
        { t: 'Saldo inicial', icono: 'money', campos: [importe('Saldo al cierre', 0), { l: 'Fecha de corte', tipo: 'date', v: '2026-11-30', ayuda: 'Usa el saldo del banco al cierre de esta fecha.' }] },
      ] },
      importar: { titulo: 'Importar movimientos', sub: 'Carga el estado de cuenta con la plantilla Excel.', enviar: 'Revisar importación', secciones: [
        { t: 'Cuenta y archivo', icono: 'upload', campos: [{ l: 'Cuenta bancaria', tipo: 'select', opciones: cuentas }, { l: 'Archivo Excel', tipo: 'file', ayuda: 'Archivo .xlsx de hasta 15 MB.' }] },
        { t: 'Período y observación', icono: 'cal', campos: [{ l: 'Desde', tipo: 'date', v: '2026-12-01' }, { l: 'Hasta', tipo: 'date', v: '2026-12-08' }, { l: 'Observación', tipo: 'textarea', opcional: true, full: true }] },
      ] },
    },
  };
})();

/* ==== lote b ==== */
/* Datos de ejemplo · lote B (solo frontend, sin backend). */
(() => {
  const M = window.MODULOS;
  const SEDES = ['Todas las sedes', 'La Molina', 'Primavera'];
  const soloSN = (o) => ({ ...o, soloMarca: 'supernova' });
  const sede = { tipo: 'select', l: 'Sede', campo: 'sede', opciones: SEDES };
  const ver = { t: '', k: '', tipo: 'ver' };
  const cerrar = { t: 'Cerrar', cerrar: true };
  const soles = (n) => 'S/ ' + n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const suma = (filas, k) => filas.reduce((n, f) => n + f[k], 0);
  const redondear = (n) => Math.round(n * 100) / 100;

  /* Gastos / Rendiciones ------------------------------------------------ */
  const gastos = [
    { fecha: '2026-12-08', descripcion: 'Movilidad para compra de repuestos', comercio: 'Movilidad Los Cedros SAC', clasificacion: 'SP', monto: 48, comprobante: 'F001-0081', estado: 'Borrador', origen: 'Efectivo propio', sede: 'Primavera', responsable: 'Lucía Ramos', rendicion: 'REN-0121', sustento: 'movilidad-0081.pdf' },
    { fecha: '2026-12-07', descripcion: 'Útiles para taller infantil', comercio: 'Papelería Inti Sur SAC', clasificacion: 'SP', monto: 126, comprobante: 'F002-0134', estado: 'En revisión', origen: 'Tarjeta personal', sede: 'La Molina', responsable: 'Jorge Salas', rendicion: 'REN-0120', sustento: 'utiles-0134.pdf' },
    { fecha: '2026-12-06', descripcion: 'Almuerzo de supervisión', comercio: 'Sabores de Lurín SAC', clasificacion: 'Reparable', monto: 85, comprobante: 'B001-0215', estado: 'Observado', origen: 'Tarjeta personal', sede: 'Primavera', responsable: 'Rosa Quispe', rendicion: 'REN-0119', sustento: 'almuerzo-0215.jpg' },
    { fecha: '2026-12-05', descripcion: 'Impresión de señalética', comercio: 'Gráfica Pukara SAC', clasificacion: 'SP', monto: 240, comprobante: 'F001-0098', estado: 'Aprobado', origen: 'Cuenta propia', sede: 'Primavera', responsable: 'Diego Huamán', rendicion: 'REN-0118', sustento: 'senaletica-0098.pdf' },
    { fecha: '2026-11-28', descripcion: 'Compra personal en cafetería', comercio: 'Café Sumaq SAC', clasificacion: 'Personal', monto: 22, comprobante: 'B002-0312', estado: 'Rechazado', origen: 'Efectivo propio', sede: 'La Molina', responsable: 'Carla Mendoza', rendicion: 'REN-0117', sustento: 'consumo-0312.jpg' },
    { fecha: '2026-11-25', descripcion: 'Movilidad sin comprobante fiscal', comercio: 'José Condori', clasificacion: 'No SP', monto: 35, comprobante: 'Declaración DJ-0042', estado: 'Aprobado', origen: 'Efectivo propio', sede: 'Primavera', responsable: 'Luis Gamarra', rendicion: 'REN-0116', sustento: 'declaracion-0042.pdf' },
  ];
  const rendiciones = [
    { codigo: 'REN-0121', nombre: 'Repuestos de diciembre', responsable: 'Lucía Ramos', tipo: 'Efectivo u otro medio propio', estado: 'Borrador', sede: 'Primavera', fecha: '2026-12-08', decision: 'Pendiente de envío', nota: 'Completar la rendición antes de enviarla al jefe.' },
    { codigo: 'REN-0120', nombre: 'Taller infantil', responsable: 'Jorge Salas', tipo: 'Tarjeta personal', estado: 'En revisión', sede: 'La Molina', fecha: '2026-12-07', decision: 'En revisión', nota: 'Enviada a Patricia Vela para revisión del comprobante.' },
    { codigo: 'REN-0119', nombre: 'Visita de supervisión', responsable: 'Rosa Quispe', tipo: 'Tarjeta personal', estado: 'Observada', sede: 'Primavera', fecha: '2026-12-06', decision: 'Observado', nota: 'Adjuntar el motivo del almuerzo y la relación de asistentes.' },
    { codigo: 'REN-0118', nombre: 'Señalética de seguridad', responsable: 'Diego Huamán', tipo: 'Transferencia / cuenta propia', estado: 'Aprobada', sede: 'Primavera', fecha: '2026-12-05', decision: 'Aprobado', nota: 'Patricia Vela aprobó el gasto; pendiente de reembolso.' },
    { codigo: 'REN-0117', nombre: 'Consumos de noviembre', responsable: 'Carla Mendoza', tipo: 'Efectivo u otro medio propio', estado: 'Cerrada', sede: 'La Molina', fecha: '2026-11-28', decision: 'Rechazado', nota: 'Consumo personal excluido del reembolso. Rendición cerrada.' },
    { codigo: 'REN-0116', nombre: 'Traslado de materiales', responsable: 'Luis Gamarra', tipo: 'Efectivo u otro medio propio', estado: 'Cerrada', sede: 'Primavera', fecha: '2026-11-25', decision: 'Aprobado', nota: 'Declaración revisada y reembolso completado.' },
  ].map((r) => {
    const incluidos = gastos.filter((g) => g.rendicion === r.codigo);
    return { ...r, declarado: suma(incluidos, 'monto'), items: incluidos.length, moneda: 'PEN', extra: [
      { t: 'Gastos de la rendición', icono: 'money', tipo: 'lista', items: incluidos.map((g) => [g.descripcion, g.comercio + ' · ' + g.comprobante, g.estado, soles(g.monto)]) },
      { t: 'Seguimiento de decisiones', icono: 'check', tipo: 'lista', items: [[r.fecha + ' · ' + r.responsable, 'Registro de la rendición', 'Registrado'], [r.fecha + ' · Revisión', r.nota, r.decision]] },
    ] };
  });
  M.rendiciones = {
    titulo: 'Gastos / Rendiciones', area: 'Finanzas', subtitulo: 'Gastos propios, comprobantes y decisiones para el reembolso.',
    acciones: [{ t: 'Exportar Excel', tipo: 'excel', archivo: 'Gastos-y-rendiciones' }, { t: 'Registrar gasto', icono: 'money', abre: 'gasto' }, { t: 'Nueva rendición', tipo: 'primary', abre: 'rendicion' }],
    tabs: [{
      id: 'rendiciones', t: 'Rendiciones', vista: 'tabla',
      kpis: [{ l: 'Declarado', v: soles(suma(rendiciones, 'declarado')), h: '6 rendiciones · noviembre y diciembre' }, { l: 'En revisión', v: '1', tono: 'warn' }, { l: 'Observadas', v: '1', tono: 'warn' }, { l: 'Aprobado por reembolsar', v: soles(240) }],
      filtros: [{ tipo: 'buscar', ph: 'Código, nombre o responsable' }, sede, { tipo: 'select', l: 'Estado', campo: 'estado', opciones: ['Todos los estados', 'Borrador', 'En revisión', 'Aprobada', 'Observada', 'Cerrada'] }],
      columnas: [{ t: 'Código', k: 'codigo', tipo: 'principal' }, { t: 'Nombre', k: 'nombre', sub: 'sede' }, { t: 'Responsable', k: 'responsable', tipo: 'usuario' }, { t: 'Tipo', k: 'tipo' }, { t: 'Estado', k: 'estado', tipo: 'estado' }, { t: 'Declarado', k: 'declarado', tipo: 'dinero' }, { t: 'Ítems', k: 'items', r: true }, ver],
      filas: rendiciones,
      detalle: { titulo: 'codigo', sub: 'nombre', secciones: [
        { t: 'Rendición', icono: 'doc', kv: [['Responsable', 'responsable'], ['Sede', 'sede'], ['Fecha', 'fecha'], ['Estado', 'estado']] },
        { t: 'Origen e importes', icono: 'money', kv: [['Tipo', 'tipo'], ['Moneda', 'moneda'], ['Declarado', 'declarado', 'dinero'], ['Ítems', 'items']] },
      ], acciones: [cerrar, { t: 'Revisar decisión', icono: 'check', aviso: 'Se muestra la revisión de la rendición (simulado).' }, { t: 'Ver sustentos', icono: 'doc' }] },
    }, {
      id: 'gastos', t: 'Mis gastos', vista: 'tabla',
      kpis: [{ l: 'Gastos registrados', v: '6' }, { l: 'Monto declarado', v: soles(suma(gastos, 'monto')) }, { l: 'Clasificación SP', v: soles(414), h: '3 gastos de la empresa' }, { l: 'Por subsanar', v: '1', tono: 'warn' }],
      filtros: [{ tipo: 'buscar', ph: 'Descripción, comercio o comprobante' }, sede, { tipo: 'select', l: 'Clasificación', campo: 'clasificacion', opciones: ['Todas las clasificaciones', 'SP', 'No SP', 'Reparable', 'Personal'] }, { tipo: 'fechas', desde: '2026-11-01', hasta: '2026-12-08' }],
      columnas: [{ t: 'Fecha', k: 'fecha', tipo: 'fecha' }, { t: 'Descripción', k: 'descripcion', tipo: 'principal', sub: 'rendicion' }, { t: 'Comercio', k: 'comercio' }, { t: 'Clasificación', k: 'clasificacion' }, { t: 'Monto', k: 'monto', tipo: 'dinero' }, { t: 'Comprobante', k: 'comprobante' }, { t: 'Estado', k: 'estado', tipo: 'estado' }, ver], filas: gastos,
      detalle: { titulo: 'descripcion', sub: 'rendicion', secciones: [
        { t: 'Gasto', icono: 'money', kv: [['Fecha', 'fecha'], ['Comercio', 'comercio'], ['Monto', 'monto', 'dinero'], ['Clasificación', 'clasificacion']] },
        { t: 'Sustento y trazabilidad', icono: 'doc', kv: [['Responsable', 'responsable'], ['Sede', 'sede'], ['Origen del dinero', 'origen'], ['Comprobante', 'comprobante'], ['Archivo', 'sustento'], ['Estado', 'estado']] },
      ], acciones: [cerrar, { t: 'Ver comprobante', icono: 'eye' }, { t: 'Editar gasto', icono: 'edit', aviso: 'Se abre la corrección del gasto cuando su estado lo permite (simulado).' }] },
    }],
    formularios: {
      rendicion: { titulo: 'Nueva rendición', sub: 'Agrupa los gastos pagados con dinero propio.', enviar: 'Crear rendición', secciones: [
        { t: 'Datos de la rendición', icono: 'doc', campos: [{ l: 'Nombre', ph: 'Ej.: Movilidad para supervisión', full: true }, { l: 'Responsable', v: 'Lucía Ramos' }, { l: 'Sede', tipo: 'select', opciones: SEDES.slice(1) }, { l: 'Tipo', tipo: 'select', opciones: ['Tarjeta personal', 'Transferencia / cuenta propia', 'Efectivo u otro medio propio'] }, { l: 'Moneda', tipo: 'select', opciones: ['PEN', 'USD'] }] },
        { t: 'Período y notas', icono: 'cal', campos: [{ l: 'Desde', tipo: 'date', v: '2026-12-01' }, { l: 'Hasta', tipo: 'date', v: '2026-12-08' }, { l: 'Notas', tipo: 'textarea', opcional: true, full: true }] },
      ] },
      gasto: { titulo: 'Registrar gasto', enviar: 'Guardar gasto', secciones: [
        { t: 'Gasto', icono: 'money', campos: [{ l: 'Descripción', full: true }, { l: 'Fecha', tipo: 'date', v: '2026-12-08' }, { l: 'Comercio / proveedor' }, { l: 'Monto', tipo: 'number', ph: '0.00' }, { l: 'Moneda', tipo: 'select', opciones: ['PEN', 'USD'] }, { l: 'Rendición', tipo: 'select', opciones: rendiciones.map((r) => r.codigo + ' · ' + r.nombre) }] },
        { t: 'Clasificación y origen del dinero', icono: 'bank', campos: [{ l: 'Clasificación', tipo: 'select', opciones: ['SP', 'No SP', 'Reparable', 'Personal'] }, { l: 'Origen del dinero', tipo: 'select', opciones: ['Tarjeta personal', 'Cuenta propia', 'Efectivo propio'] }, { l: 'Sede', tipo: 'select', opciones: SEDES.slice(1) }, { l: 'Motivo', tipo: 'textarea', full: true }] },
        { t: 'Sustentos', icono: 'upload', campos: [{ l: 'Número de comprobante', ph: 'F001-000123' }, { l: 'Comprobante (foto o PDF)', tipo: 'file' }, { l: 'Notas del sustento', tipo: 'textarea', opcional: true, full: true }] },
      ] },
    },
  };

  /* Proveedores -------------------------------------------------------- */
  const proveedores = [
    { ruc: '20608123451', razon: 'Abastos Killa Sur SAC', categoria: 'Alimentos y Bebidas', contacto: 'María Quispe', correo: 'ventas@killasur.example', telefono: '955 410 201', condicion: 'Con crédito', credito: '30 días', estado: 'Activo', direccion: 'Av. Los Cedros 148, Ate', banco: 'BCP', cuenta: '…4201' },
    { ruc: '20608123452', razon: 'Limpieza Wayra SAC', categoria: 'Limpieza y Mantenimiento', contacto: 'Pedro Huamán', correo: 'pedidos@wayra.example', telefono: '955 410 202', condicion: 'Al contado', credito: 'Al contado', estado: 'Activo', direccion: 'Jr. Las Orquídeas 215, Los Olivos', banco: 'Interbank', cuenta: '…4202' },
    { ruc: '20608123453', razon: 'Redes Qori Lima SAC', categoria: 'Servicios (Luz/Agua/Net)', contacto: 'Elena Ramos', correo: 'soporte@qorilima.example', telefono: '', condicion: 'Con crédito', credito: '15 días', estado: 'Activo', direccion: 'Calle Los Sauces 82, San Miguel', banco: 'BBVA', cuenta: '…4203' },
    { ruc: '20608123454', razon: 'Juguetes Illari SAC', categoria: 'Merchandising/Juguetes', contacto: 'César Paredes', correo: '', telefono: '955 410 204', condicion: 'Al contado', credito: 'Al contado', estado: 'Desactivado', direccion: 'Av. Las Palmeras 520, Comas', banco: 'BCP', cuenta: '…4204' },
    { ruc: '20608123455', razon: 'Equipos Sumaq SAC', categoria: 'Equipos y Maquinaria', contacto: 'Ana Condori', correo: 'ventas@sumaqequipos.example', telefono: '955 410 205', condicion: 'Con crédito', credito: '45 días', estado: 'Activo', direccion: 'Jr. Los Robles 311, Breña', banco: 'Interbank', cuenta: '…4205' },
    { ruc: '10471234568', razon: 'Renato Salazar Cárdenas', categoria: 'Varios / Freelance', contacto: 'Renato Salazar', correo: 'renato@salazar.example', telefono: '955 410 206', condicion: 'Al contado', credito: 'Al contado', estado: 'Desactivado', direccion: 'Calle Las Lomas 46, Pueblo Libre', banco: 'BBVA', cuenta: '…4206' },
  ].map((p) => ({ ...p, documento: 'RUC', grupo: p.estado === 'Activo' ? 'Activos' : 'Desactivados', datosContacto: !p.correo ? 'Sin correo' : !p.telefono ? 'Sin teléfono' : 'Con correo y teléfono', portal: p.estado === 'Activo' ? 'Habilitado' : 'Deshabilitado', moneda: 'PEN' }));
  const categorias = [...new Set(proveedores.map((p) => p.categoria))];
  M.proveedores = {
    titulo: 'Proveedores', area: 'Compras', subtitulo: 'Datos fiscales, condiciones comerciales y acceso al Portal B2B.',
    acciones: [{ t: 'Exportar Excel', tipo: 'excel', archivo: 'Proveedores' }, { t: 'Nuevo proveedor', tipo: 'primary', abre: 'proveedor' }],
    tabs: [{ id: 'directorio', t: 'Proveedores', vista: 'tabla',
      kpis: [{ l: 'Proveedores activos', v: '4' }, { l: 'Con crédito', v: '3', h: 'Plazos de 15, 30 y 45 días' }, { l: 'Contacto incompleto', v: '2', tono: 'warn' }, { l: 'Desactivados', v: '2' }],
      filtros: [{ tipo: 'buscar', ph: 'Razón social, documento, correo o teléfono' }, { tipo: 'select', l: 'Categoría', campo: 'categoria', opciones: ['Todas las categorías', ...categorias] }, { tipo: 'select', l: 'Condición de pago', campo: 'condicion', opciones: ['Todas las condiciones', 'Al contado', 'Con crédito'] }, { tipo: 'select', l: 'Documento', campo: 'documento', opciones: ['Todos los documentos', 'RUC', 'DNI', 'Otro o sin documento'] }, { tipo: 'select', l: 'Datos de contacto', campo: 'datosContacto', opciones: ['Todos los contactos', 'Con correo y teléfono', 'Sin correo', 'Sin teléfono'] }, { tipo: 'seg', campo: 'grupo', opciones: ['Todos', 'Activos', 'Desactivados'] }],
      columnas: [{ t: 'RUC', k: 'ruc' }, { t: 'Razón social', k: 'razon', tipo: 'principal', sub: 'direccion' }, { t: 'Categoría', k: 'categoria' }, { t: 'Contacto', k: 'contacto', sub: 'correo' }, { t: 'Crédito', k: 'credito' }, { t: 'Estado', k: 'estado', tipo: 'estado', tonos: { Desactivado: 'danger' } }, ver], filas: proveedores,
      detalle: { titulo: 'razon', sub: 'ruc', secciones: [
        { t: 'Datos fiscales y contacto', icono: 'doc', kv: [['Tipo de documento', 'documento'], ['RUC', 'ruc'], ['Razón social', 'razon'], ['Dirección fiscal', 'direccion'], ['Contacto', 'contacto'], ['Correo', 'correo'], ['Teléfono', 'telefono']] },
        { t: 'Condiciones comerciales', icono: 'money', kv: [['Categoría', 'categoria'], ['Condición', 'condicion'], ['Plazo', 'credito'], ['Banco', 'banco'], ['Cuenta de ejemplo', 'cuenta'], ['Moneda', 'moneda']] },
        { t: 'Portal B2B', icono: 'link', kv: [['Acceso al portal', 'portal'], ['Estado del proveedor', 'estado'], ['Correo de contacto', 'correo']] },
      ], acciones: [cerrar, { t: 'Editar proveedor', icono: 'edit' }, { t: 'Ver acceso al Portal B2B', icono: 'link', aviso: 'Se muestra el acceso y su estado en el Portal B2B (simulado).' }] },
    }],
    formularios: { proveedor: { titulo: 'Nuevo proveedor', enviar: 'Guardar proveedor', secciones: [
      { t: 'Datos fiscales', icono: 'doc', campos: [{ l: 'RUC / DNI', ph: '11 u 8 dígitos' }, { l: 'Razón social / nombre completo' }, { l: 'Representante legal', opcional: true }] },
      { t: 'Condiciones comerciales', icono: 'money', campos: [{ l: 'Categoría', tipo: 'select', opciones: categorias }, { l: 'Forma de pago', tipo: 'select', opciones: ['Al contado', 'Crédito'] }, { l: 'Plazo de crédito (días)', tipo: 'number', ph: '30', ayuda: 'Completar cuando la forma de pago sea crédito.' }] },
      { t: 'Direcciones y contacto', icono: 'user', campos: [{ l: 'Dirección fiscal', full: true }, { l: 'Dirección de despacho', opcional: true, full: true }, { l: 'Persona de contacto' }, { l: 'Teléfono', tipo: 'tel' }, { l: 'Correo', tipo: 'email' }] },
      { t: 'Cuentas bancarias', icono: 'bank', campos: [{ l: 'Banco', tipo: 'select', opciones: ['BCP', 'BBVA', 'Interbank', 'Scotiabank'] }, { l: 'Moneda', tipo: 'select', opciones: ['PEN', 'USD'] }, { l: 'Número de cuenta' }, { l: 'CCI', ph: '20 dígitos' }, { l: 'Titular de la cuenta', full: true }] },
    ] } },
  };

  /* Órdenes de compra -------------------------------------------------- */
  const productos = ['Vasos biodegradables (paquete)', 'Servilletas (paquete)', 'Bolsas para residuos (rollo)', 'Guantes de limpieza (par)', 'Cinta de señalización (rollo)', 'Paños de microfibra (paquete)'];
  const ordenes = [
    { codigo: 'OC-2026-0148', sede: 'Primavera', proveedor: 'Abastos Killa Sur SAC', emision: '2026-12-08', entrega: '2026-12-12', moneda: 'PEN', estado: 'Emitida', creador: 'Lucía Ramos', condicion: '30 días', factor: 1 },
    { codigo: 'OC-2026-0147', sede: 'La Molina', proveedor: 'Limpieza Wayra SAC', emision: '2026-12-07', entrega: '2026-12-10', moneda: 'PEN', estado: 'Parcialmente entregada', creador: 'Jorge Salas', condicion: 'Al contado', factor: 2 },
    { codigo: 'OC-2026-0146', sede: 'Primavera', proveedor: 'Limpieza Wayra SAC', emision: '2026-12-06', entrega: '2026-12-09', moneda: 'USD', estado: 'Emitida', creador: 'Rosa Quispe', condicion: 'Al contado', factor: 1 },
    { codigo: 'OC-2026-0145', sede: 'Primavera', proveedor: 'Limpieza Wayra SAC', emision: '2026-12-05', entrega: '2026-12-11', moneda: 'PEN', estado: 'Parcialmente entregada', creador: 'Diego Huamán', condicion: 'Al contado', factor: 3 },
    { codigo: 'OC-2026-0144', sede: 'La Molina', proveedor: 'Abastos Killa Sur SAC', emision: '2026-12-04', entrega: '2026-12-10', moneda: 'PEN', estado: 'Emitida', creador: 'Carla Mendoza', condicion: '30 días', factor: 2 },
    { codigo: 'OC-2026-0143', sede: 'Primavera', proveedor: 'Abastos Killa Sur SAC', emision: '2026-12-03', entrega: '2026-12-09', moneda: 'PEN', estado: 'Emitida', creador: 'Luis Gamarra', condicion: '30 días', factor: 1 },
    { codigo: 'OC-2026-0142', sede: 'Primavera', proveedor: 'Limpieza Wayra SAC', emision: '2026-11-27', entrega: '2026-12-01', moneda: 'PEN', estado: 'Entregada', creador: 'Lucía Ramos', condicion: 'Al contado', factor: 2 },
    { codigo: 'OC-2026-0141', sede: 'La Molina', proveedor: 'Abastos Killa Sur SAC', emision: '2026-11-25', entrega: '2026-11-30', moneda: 'PEN', estado: 'Anulada', creador: 'Jorge Salas', condicion: '30 días', factor: 1 },
  ].map((o) => {
    const lineas = productos.map((producto, i) => ({ producto, cantidad: (i + 1) * o.factor, precio: (i + 1) * 5, subtotal: (i + 1) ** 2 * 5 * o.factor, moneda: o.moneda }));
    const subtotal = suma(lineas, 'subtotal');
    const pedidas = suma(lineas, 'cantidad');
    const recibidas = o.estado === 'Entregada' ? pedidas : o.estado === 'Parcialmente entregada' ? o.factor * 6 : 0;
    return { ...o, subtotal, impuesto: redondear(subtotal * 0.18), total: redondear(subtotal * 1.18), pedidas, recibidas, pendientes: o.estado === 'Anulada' ? 0 : pedidas - recibidas, observacion: o.estado === 'Anulada' ? 'Solicitud duplicada; no recibir mercadería.' : 'Abastecimiento de consumibles para la operación de la sede.', extra: [
      { t: 'Líneas de producto', icono: 'box', tipo: 'tabla', columnas: [{ t: 'Producto', k: 'producto' }, { t: 'Cantidad', k: 'cantidad', r: true }, { t: 'Precio unit.', k: 'precio', tipo: 'dinero' }, { t: 'Subtotal', k: 'subtotal', tipo: 'dinero' }], filas: lineas },
    ] };
  });
  const detalleOC = { titulo: 'codigo', sub: 'proveedor', secciones: [
    { t: 'Proveedor y destino', icono: 'truck', kv: [['Proveedor', 'proveedor'], ['Sede destino', 'sede'], ['Emisión', 'emision'], ['Entrega esperada', 'entrega'], ['Creador', 'creador']] },
    { t: 'Condiciones e importes', icono: 'money', kv: [['Moneda', 'moneda'], ['Condición de pago', 'condicion'], ['Subtotal', 'subtotal', 'dinero'], ['IGV (18%)', 'impuesto', 'dinero'], ['Total', 'total', 'dinero']] },
    { t: 'Recepción y observaciones', icono: 'box', kv: [['Estado', 'estado'], ['Unidades pedidas', 'pedidas'], ['Unidades recibidas', 'recibidas'], ['Unidades pendientes', 'pendientes'], ['Observaciones', 'observacion']] },
  ], acciones: [cerrar, { t: 'Ver documento OC', icono: 'pdf' }, { t: 'Revisar recepción', icono: 'box' }] };
  M.ordenes_compra = {
    titulo: 'Ordenes de Compra', area: 'Compras', subtitulo: 'Emisión, seguimiento de proveedores y recepción de mercadería.',
    acciones: [{ t: 'Exportar Excel', tipo: 'excel', archivo: 'Ordenes-de-compra' }, { t: 'Emitir nueva OC', tipo: 'primary', abre: 'orden' }],
    tabs: [{ id: 'historico', t: 'Histórico', vista: 'tabla',
      kpis: [{ l: 'Órdenes registradas', v: '8', h: '7 en PEN · 1 en USD' }, { l: 'Por recibir', v: '6', tono: 'warn' }, { l: 'Entregadas', v: '1', tono: 'ok' }, { l: 'Anuladas', v: '1' }],
      filtros: [{ tipo: 'buscar', ph: 'Código OC, proveedor o creador' }, sede, { tipo: 'select', l: 'Estado', campo: 'estado', opciones: ['Todos los estados', 'Emitida', 'Parcialmente entregada', 'Entregada', 'Anulada'] }, { tipo: 'select', l: 'Moneda', campo: 'moneda', opciones: ['Todas las monedas', 'PEN', 'USD'] }],
      columnas: [{ t: 'Código OC', k: 'codigo', tipo: 'principal' }, { t: 'Sede destino', k: 'sede' }, { t: 'Proveedor', k: 'proveedor' }, { t: 'Emisión', k: 'emision', tipo: 'fecha' }, { t: 'Moneda', k: 'moneda' }, { t: 'Total', k: 'total', tipo: 'dinero' }, { t: 'Estado', k: 'estado', tipo: 'estado' }, { t: 'Creador', k: 'creador', tipo: 'usuario' }, ver], filas: ordenes, detalle: detalleOC,
    }, { id: 'recepcion', t: 'Recepción', vista: 'tabla',
      kpis: [{ l: 'Órdenes por recibir', v: '6' }, { l: 'Recepciones parciales', v: '2', tono: 'warn' }, { l: 'Unidades pendientes', v: String(suma(ordenes.filter((o) => o.pendientes > 0), 'pendientes')) }, { l: 'Entrega más próxima', v: '09 dic', h: 'Primavera · 2 órdenes' }],
      filtros: [{ tipo: 'buscar', ph: 'Orden o proveedor' }, sede, { tipo: 'seg', campo: 'estado', opciones: ['Todas', 'Emitida', 'Parcialmente entregada'] }],
      columnas: [{ t: 'Código OC', k: 'codigo', tipo: 'principal', sub: 'proveedor' }, { t: 'Sede destino', k: 'sede' }, { t: 'Entrega esperada', k: 'entrega', tipo: 'fecha' }, { t: 'Pedidas', k: 'pedidas', r: true }, { t: 'Recibidas', k: 'recibidas', r: true }, { t: 'Pendientes', k: 'pendientes', r: true }, { t: 'Estado', k: 'estado', tipo: 'estado' }, ver], filas: ordenes.filter((o) => o.pendientes > 0), detalle: detalleOC,
    }],
    formularios: { orden: { titulo: 'Emitir nueva OC', enviar: 'Emitir orden de compra', secciones: [
      { t: 'Proveedor y destino', icono: 'truck', campos: [{ l: 'Proveedor', tipo: 'select', opciones: proveedores.filter((p) => p.estado === 'Activo').map((p) => p.razon) }, { l: 'Sede destino', tipo: 'select', opciones: SEDES.slice(1) }, { l: 'Código de orden', v: 'OC-2026-0149', readonly: true }] },
      { t: 'Fechas y condiciones', icono: 'cal', campos: [{ l: 'Fecha de emisión', tipo: 'date', v: '2026-12-08' }, { l: 'Entrega esperada', tipo: 'date', v: '2026-12-12' }, { l: 'Moneda', tipo: 'select', opciones: ['PEN', 'USD'] }, { l: 'Condición de pago', tipo: 'select', opciones: ['Al contado', '15 días', '30 días', '45 días', '60 días'] }] },
      { t: 'Líneas e impuestos', icono: 'box', campos: [{ l: 'Producto', tipo: 'select', opciones: productos }, { l: 'Cantidad', tipo: 'number', v: 1 }, { l: 'Precio unitario', tipo: 'number', v: 5 }, { l: 'Subtotal de ejemplo', tipo: 'number', v: 5, readonly: true }, { l: 'Impuesto / retención', tipo: 'select', opciones: ['IGV (18%)', 'IGV (10.5%)', 'Exonerado / Inafecto (0%)', 'Retención RxH (8%)'] }, { l: 'Monto del impuesto de ejemplo', tipo: 'number', v: 0.9, readonly: true }, { l: 'Total de ejemplo', tipo: 'number', v: 5.9, readonly: true, ayuda: 'Importes de muestra; no se recalculan en este mockup.' }] },
      { t: 'Observaciones', icono: 'chat', campos: [{ l: 'Concepto de la compra', tipo: 'textarea', full: true }, { l: 'Indicaciones de entrega', tipo: 'textarea', opcional: true, full: true }] },
    ] } },
  };

  /* Cuentas por cobrar ------------------------------------------------- */
  const cartera = [
    { cliente: 'Eventos Yana Lima SAC', documento: 'F001-0421', ruc: '20609234561', sede: 'Primavera', origen: 'CRM · Eventos', emision: '2026-11-10', vencimiento: '2026-11-25', total: 4800, cobrado: 1800, estado: 'Vencida', contacto: 'María Paredes', compromiso: '2026-12-10', prometido: 1500, gestion: 'Confirmó un abono parcial para el jueves.', estadoCompromiso: 'Pendiente' },
    { cliente: 'Colegio Lomas del Sol SAC', documento: 'F001-0422', ruc: '20609234562', sede: 'La Molina', origen: 'Comprobante externo', emision: '2026-11-28', vencimiento: '2026-12-08', total: 3600, cobrado: 600, estado: 'Vence hoy', contacto: 'Jorge Lévano', compromiso: '2026-12-08', prometido: 3000, gestion: 'Tesorería del cliente confirmó pago para hoy.', estadoCompromiso: 'Pendiente' },
    { cliente: 'Servicios Inti Norte SAC', documento: 'F001-0423', ruc: '20609234563', sede: 'Primavera', origen: 'Comprobante externo', emision: '2026-12-01', vencimiento: '2026-12-12', total: 2400, cobrado: 400, estado: 'Por vencer', contacto: 'Ana Valdivia', compromiso: '2026-12-12', prometido: 2000, gestion: 'Se registró la fecha de pago acordada.', estadoCompromiso: 'Pendiente' },
    { cliente: 'Convenios Muyu SAC', documento: 'AC-2026-008', ruc: '20609234564', sede: 'Primavera', origen: 'Canje / Terceros', emision: '2026-11-20', vencimiento: '2026-11-30', total: 1250, cobrado: 1250, estado: 'Saldada', contacto: 'Pedro Salas', compromiso: '2026-11-30', prometido: 1250, gestion: 'Abono recibido y aplicado al acuerdo.', estadoCompromiso: 'Cumplido' },
    { cliente: 'Cultura Kantu SAC', documento: 'F001-0425', ruc: '20609234565', sede: 'La Molina', origen: 'CRM · Eventos', emision: '2026-12-03', vencimiento: '', total: 1800, cobrado: 300, estado: 'Sin vencimiento', contacto: 'Elena Quispe', compromiso: '2026-12-14', prometido: 500, gestion: 'Promesa parcial; falta acordar el vencimiento del saldo.', estadoCompromiso: 'Pendiente' },
    { cliente: 'Talleres Qori Sur SAC', documento: 'F001-0426', ruc: '20609234566', sede: 'Primavera', origen: 'Comprobante externo', emision: '2026-11-05', vencimiento: '2026-11-20', total: 2200, cobrado: 200, estado: 'Vencida', contacto: 'Rosa Gamarra', compromiso: '2026-12-05', prometido: 1000, gestion: 'No se recibió el abono prometido. Reprogramación pendiente.', estadoCompromiso: 'Incumplido' },
  ].map((f, i) => ({ ...f, moneda: 'PEN', saldo: f.total - f.cobrado, responsable: 'Patricia Vela', extra: [
    { t: 'Movimientos de cobro', icono: 'money', tipo: 'lista', items: [[f.emision + ' · Transferencia', 'Operación COB-' + (801 + i) + ' · Aplicada al documento ' + f.documento, 'Registrado', soles(f.cobrado)]] },
    { t: 'Gestión de cobranza', icono: 'chat', tipo: 'lista', items: [[f.contacto + ' · ' + f.compromiso, f.gestion, f.estadoCompromiso, soles(f.prometido)]] },
  ] }));
  const detalleCartera = { titulo: 'documento', sub: 'cliente', secciones: [
    { t: 'Cliente y documento', icono: 'user', kv: [['Cliente', 'cliente'], ['RUC', 'ruc'], ['Contacto', 'contacto'], ['Sede', 'sede'], ['Origen', 'origen'], ['Emisión', 'emision']] },
    { t: 'Importes y vencimiento', icono: 'money', kv: [['Total', 'total', 'dinero'], ['Cobrado', 'cobrado', 'dinero'], ['Saldo', 'saldo', 'dinero'], ['Vencimiento', 'vencimiento'], ['Estado', 'estado']] },
    { t: 'Siguiente gestión', icono: 'cal', kv: [['Responsable', 'responsable'], ['Fecha del compromiso', 'compromiso'], ['Importe prometido', 'prometido', 'dinero'], ['Estado del compromiso', 'estadoCompromiso'], ['Detalle', 'gestion']] },
  ], acciones: [cerrar, { t: 'Registrar cobro', icono: 'money' }, { t: 'Guardar gestión', icono: 'chat', aviso: 'Gestión guardada como ejemplo; una promesa de pago no reduce el saldo.' }] };
  M.cobranzas = {
    titulo: 'Cuentas por cobrar', area: 'Finanzas', subtitulo: 'Cartera de clientes y próximos compromisos al 08 de diciembre de 2026.',
    acciones: [{ t: 'Exportar Excel', tipo: 'excel', archivo: 'Cuentas-por-cobrar' }, { t: 'Registrar comprobante externo', tipo: 'primary', abre: 'comprobante' }],
    tabs: [{ id: 'cartera', t: 'Cartera y vencimientos', vista: 'tabla',
      kpis: [{ l: 'Saldo pendiente', v: soles(suma(cartera, 'saldo')), h: 'Cartera de ejemplo en PEN' }, { l: 'Vencido', v: soles(5000), h: '2 documentos', tono: 'danger' }, { l: 'Vence en 7 días', v: soles(5000), h: 'Incluye lo que vence hoy', tono: 'warn' }, { l: 'Más de 90 días', v: soles(0), h: 'Sin documentos en este tramo' }],
      filtros: [{ tipo: 'buscar', ph: 'Cliente, RUC o comprobante' }, sede, { tipo: 'select', l: 'Estado', campo: 'estado', opciones: ['Todos los estados', 'Vencida', 'Por vencer', 'Vence hoy', 'Saldada', 'Sin vencimiento'] }, { tipo: 'select', l: 'Origen', campo: 'origen', opciones: ['Todos los orígenes', 'CRM · Eventos', 'Canje / Terceros', 'Comprobante externo'] }, { tipo: 'select', l: 'Moneda', campo: 'moneda', opciones: ['Todas las monedas', 'PEN', 'USD'] }],
      columnas: [{ t: 'Cliente / documento', k: 'cliente', tipo: 'principal', sub: 'documento' }, { t: 'Sede / origen', k: 'sede', sub: 'origen' }, { t: 'Emisión', k: 'emision', tipo: 'fecha' }, { t: 'Vencimiento', k: 'vencimiento', tipo: 'fecha' }, { t: 'Total', k: 'total', tipo: 'dinero' }, { t: 'Cobrado', k: 'cobrado', tipo: 'dinero' }, { t: 'Saldo', k: 'saldo', tipo: 'dinero' }, { t: 'Estado', k: 'estado', tipo: 'estado' }, ver], filas: cartera, detalle: detalleCartera,
    }, { id: 'compromisos', t: 'Compromisos de pago', vista: 'tabla',
      kpis: [{ l: 'Compromisos pendientes', v: '4' }, { l: 'Prometido pendiente', v: soles(7000), h: 'No reduce el saldo de cartera' }, { l: 'Para hoy', v: soles(3000), tono: 'warn' }, { l: 'Incumplidos', v: '1', tono: 'danger' }],
      filtros: [{ tipo: 'buscar', ph: 'Cliente, contacto o documento' }, sede, { tipo: 'seg', campo: 'estadoCompromiso', opciones: ['Todos', 'Pendiente', 'Cumplido', 'Incumplido'] }],
      columnas: [{ t: 'Cliente', k: 'cliente', tipo: 'principal', sub: 'documento' }, { t: 'Fecha acordada', k: 'compromiso', tipo: 'fecha' }, { t: 'Importe prometido', k: 'prometido', tipo: 'dinero' }, { t: 'Saldo actual', k: 'saldo', tipo: 'dinero' }, { t: 'Contacto', k: 'contacto' }, { t: 'Responsable', k: 'responsable', tipo: 'usuario' }, { t: 'Estado', k: 'estadoCompromiso', tipo: 'estado', tonos: { Cumplido: 'ok', Incumplido: 'danger' } }, ver], filas: cartera, detalle: detalleCartera,
    }],
    formularios: { comprobante: { titulo: 'Registrar comprobante externo', sub: 'Registra un comprobante ya emitido fuera del sistema y pendiente de cobro.', enviar: 'Registrar comprobante', secciones: [
      { t: 'Cliente', icono: 'user', campos: [{ l: 'Cliente / razón social' }, { l: 'Documento del cliente', ph: 'RUC o DNI' }, { l: 'Sede', tipo: 'select', opciones: SEDES.slice(1) }] },
      { t: 'Comprobante e importes', icono: 'doc', campos: [{ l: 'Serie y número', ph: 'F001-000123' }, { l: 'Moneda', tipo: 'select', opciones: ['PEN', 'USD'] }, { l: 'Importe total con impuestos', tipo: 'number', ph: '0.00' }, { l: 'Fecha de emisión', tipo: 'date', v: '2026-12-08' }] },
      { t: 'Vencimiento y sustento', icono: 'cal', campos: [{ l: 'Vencimiento acordado', tipo: 'date', v: '2026-12-15' }, { l: 'Comprobante PDF', tipo: 'file', ayuda: 'Sustento de ejemplo, hasta 2 MB.' }, { l: 'Motivo / referencia de la operación', tipo: 'textarea', full: true }] },
    ] } },
  };

})();
