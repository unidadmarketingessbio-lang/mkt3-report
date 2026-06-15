html, body { margin: 0; padding: 0; }
#app, body { font-family: var(--body); }

/* ===== LOGIN ===== */
.login-wrap { min-height: 100vh; display: grid; place-items: center; background: linear-gradient(135deg, var(--navy), var(--azul) 60%, var(--celeste)); padding: 20px; }
.login-card { background: #fff; border-radius: 20px; padding: 38px 34px; width: 100%; max-width: 400px; box-shadow: 0 30px 80px rgba(0,0,0,.3); }
.login-brand { display: flex; align-items: center; gap: 12px; margin-bottom: 6px; }
.login-mark { width: 46px; height: 46px; border-radius: 13px; background: linear-gradient(135deg, var(--verde), var(--celeste)); display: grid; place-items: center; }
.login-mark svg { width: 26px; height: 26px; }
.login-card h1 { font-family: var(--display); font-size: 20px; font-weight: 700; color: var(--navy); }
.login-card .sub { font-size: 12.5px; color: var(--celeste); }
.login-card h2 { font-family: var(--display); font-size: 17px; margin: 26px 0 4px; }
.login-card .hint { font-size: 13px; color: var(--gris-texto); margin-bottom: 20px; }
.login-card .fld { margin-bottom: 14px; }
.login-card label { display: block; font-size: 12px; font-weight: 600; color: var(--gris-texto); margin-bottom: 5px; }
.login-card input { width: 100%; padding: 11px 13px; border: 1px solid var(--linea); border-radius: 10px; outline: none; font-size: 14px; background: var(--fondo); transition: all .15s; }
.login-card input:focus { border-color: var(--celeste); background: #fff; box-shadow: 0 0 0 3px rgba(0,146,221,.12); }
.login-btn { width: 100%; padding: 12px; border-radius: 10px; background: var(--azul); color: #fff; font-weight: 600; font-size: 14px; border: none; cursor: pointer; transition: all .15s; margin-top: 6px; }
.login-btn:hover:not(:disabled) { background: var(--navy); }
.login-btn:disabled { opacity: .6; cursor: default; }
.login-msg { font-size: 13px; padding: 10px 12px; border-radius: 9px; margin-top: 14px; }
.login-msg.err { background: rgba(181,35,114,.1); color: var(--magenta); }
.login-msg.ok { background: rgba(50,212,203,.16); color: #149e94; }
.login-foot { margin-top: 22px; font-size: 11.5px; color: var(--gris-texto); text-align: center; line-height: 1.5; }
.logout-btn { display: flex; align-items: center; gap: 9px; width: 100%; padding: 10px 12px; border-radius: 10px; color: rgba(255,255,255,.78); font-size: 13px; font-weight: 500; background: rgba(255,255,255,.06); border: none; cursor: pointer; transition: all .15s; }
.logout-btn:hover { background: rgba(255,255,255,.14); color: #fff; }
.logout-btn svg { width: 17px; height: 17px; }
.user-chip { font-size: 11px; opacity: .7; padding: 0 12px 10px; word-break: break-all; }

  :root {
    --azul: #0035AD;
    --celeste: #0092DD;
    --verde: #32D4CB;
    --magenta: #B52372;
    --naranjo: #FF9012;
    --navy: #000F6E;

    --tinta: #0b1437;
    --gris-texto: #5a6485;
    --linea: #e3e8f4;
    --panel: #ffffff;
    --fondo: #f4f7fc;
    --fondo-2: #eef3fb;

    --r: 14px;
    --r-sm: 9px;
    --sombra: 0 1px 2px rgba(11,20,55,.04), 0 8px 24px rgba(11,20,55,.06);
    --sombra-fuerte: 0 12px 40px rgba(0,53,173,.18);

    --display: 'Poppins', system-ui, sans-serif;
    --body: 'Inter', system-ui, sans-serif;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  #app {
    font-family: var(--body);
    color: var(--tinta);
    background: var(--fondo);
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  button { font-family: inherit; cursor: pointer; border: none; background: none; }
  input, select, textarea { font-family: inherit; font-size: 14px; }

  /* ===== LAYOUT ===== */
  .shell { display: flex; min-height: 100vh; }

  .sidebar {
    width: 248px;
    flex-shrink: 0;
    background: linear-gradient(180deg, var(--navy) 0%, var(--azul) 100%);
    color: #fff;
    padding: 22px 16px;
    position: sticky;
    top: 0;
    height: 100vh;
    display: flex;
    flex-direction: column;
    z-index: 30;
  }
  .brand {
    display: flex; align-items: center; gap: 11px;
    padding: 4px 8px 22px;
  }
  .brand-mark {
    width: 38px; height: 38px; border-radius: 11px;
    background: linear-gradient(135deg, var(--verde), var(--celeste));
    display: grid; place-items: center; flex-shrink: 0;
    position: relative; overflow: hidden;
  }
  .brand-mark svg { width: 22px; height: 22px; }
  .brand-txt h1 { font-family: var(--display); font-size: 15px; font-weight: 700; letter-spacing: -.2px; line-height: 1.1; }
  .brand-txt span { font-size: 10.5px; opacity: .7; letter-spacing: .3px; }

  .nav-group-label { font-size: 10px; text-transform: uppercase; letter-spacing: 1.3px; opacity: .5; padding: 16px 12px 7px; font-weight: 600; }
  .nav-item {
    display: flex; align-items: center; gap: 11px;
    width: 100%; padding: 10px 12px; border-radius: 10px;
    color: rgba(255,255,255,.78); font-size: 13.5px; font-weight: 500;
    text-align: left; transition: all .15s; margin-bottom: 2px;
  }
  .nav-item svg { width: 18px; height: 18px; flex-shrink: 0; opacity: .85; }
  .nav-item:hover { background: rgba(255,255,255,.08); color: #fff; }
  .nav-item.active { background: rgba(255,255,255,.16); color: #fff; font-weight: 600; }
  .nav-item .badge {
    margin-left: auto; background: var(--magenta); color: #fff;
    font-size: 10.5px; font-weight: 700; padding: 1px 7px; border-radius: 20px;
  }
  .nav-item .badge.warn { background: var(--naranjo); }
  .sidebar-foot { margin-top: auto; font-size: 10.5px; opacity: .55; padding: 12px; line-height: 1.5; }

  .main { flex: 1; min-width: 0; display: flex; flex-direction: column; }

  .topbar {
    height: 66px; background: var(--panel); border-bottom: 1px solid var(--linea);
    display: flex; align-items: center; gap: 16px; padding: 0 28px;
    position: sticky; top: 0; z-index: 20;
  }
  .topbar .menu-toggle { display: none; }
  .page-title { font-family: var(--display); font-size: 19px; font-weight: 700; letter-spacing: -.4px; }
  .page-sub { font-size: 12.5px; color: var(--gris-texto); margin-top: 1px; }
  .topbar-search {
    margin-left: auto; position: relative; max-width: 280px; flex: 1;
  }
  .topbar-search input {
    width: 100%; padding: 9px 12px 9px 36px; border: 1px solid var(--linea);
    border-radius: 10px; background: var(--fondo); outline: none; transition: all .15s;
  }
  .topbar-search input:focus { border-color: var(--celeste); background: #fff; box-shadow: 0 0 0 3px rgba(0,146,221,.12); }
  .topbar-search svg { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: var(--gris-texto); }

  .content { padding: 26px 28px 60px; flex: 1; }
  .pageblock { animation: fade .25s ease; }
  @keyframes fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

  /* ===== BOTONES ===== */
  .btn {
    display: inline-flex; align-items: center; gap: 7px;
    padding: 9px 15px; border-radius: 10px; font-size: 13.5px; font-weight: 600;
    transition: all .15s; white-space: nowrap;
  }
  .btn svg { width: 16px; height: 16px; }
  .btn-primary { background: var(--azul); color: #fff; }
  .btn-primary:hover { background: var(--navy); transform: translateY(-1px); box-shadow: var(--sombra-fuerte); }
  .btn-ghost { background: var(--fondo); color: var(--tinta); border: 1px solid var(--linea); }
  .btn-ghost:hover { background: var(--fondo-2); border-color: #cfd8ec; }
  .btn-sm { padding: 6px 11px; font-size: 12.5px; }
  .btn-danger { color: var(--magenta); }
  .btn-danger:hover { background: rgba(181,35,114,.08); }

  /* ===== DASHBOARD ===== */
  .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 22px; }
  .kpi {
    background: var(--panel); border-radius: var(--r); padding: 17px 18px;
    box-shadow: var(--sombra); position: relative; overflow: hidden;
    border: 1px solid var(--linea);
  }
  .kpi::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--celeste); }
  .kpi.k-rojo::before { background: var(--magenta); }
  .kpi.k-amarillo::before { background: var(--naranjo); }
  .kpi.k-verde::before { background: var(--verde); }
  .kpi.k-azul::before { background: var(--celeste); }
  .kpi.k-morado::before { background: #7c5cff; }
  .kpi-label { font-size: 11.5px; color: var(--gris-texto); font-weight: 600; text-transform: uppercase; letter-spacing: .5px; }
  .kpi-num { font-family: var(--display); font-size: 32px; font-weight: 700; line-height: 1.1; margin-top: 6px; letter-spacing: -1px; }
  .kpi-foot { font-size: 11.5px; color: var(--gris-texto); margin-top: 4px; }

  .panel { background: var(--panel); border: 1px solid var(--linea); border-radius: var(--r); box-shadow: var(--sombra); }
  .panel-head { padding: 16px 20px; border-bottom: 1px solid var(--linea); display: flex; align-items: center; gap: 12px; }
  .panel-head h3 { font-family: var(--display); font-size: 15px; font-weight: 700; }
  .panel-body { padding: 18px 20px; }

  .dash-cols { display: grid; grid-template-columns: 1.6fr 1fr; gap: 18px; margin-bottom: 18px; }

  /* nivel de agua: barra firma */
  .water-wrap { display: flex; align-items: center; gap: 22px; }
  .water-tank {
    width: 116px; height: 116px; border-radius: 50%; position: relative;
    flex-shrink: 0; background: var(--fondo-2);
    box-shadow: inset 0 0 0 7px #fff, inset 0 0 0 8px var(--linea);
    overflow: hidden;
  }
  .water-fill {
    position: absolute; left: 0; right: 0; bottom: 0;
    background: linear-gradient(180deg, var(--celeste), var(--azul));
    transition: height .9s cubic-bezier(.4,0,.2,1);
  }
  .water-fill::before, .water-fill::after {
    content: ''; position: absolute; top: -11px; left: 50%; width: 200%; height: 22px;
    background: var(--celeste); border-radius: 42%;
    animation: wave 4s linear infinite; opacity: .55;
  }
  .water-fill::after { animation: wave 7s linear infinite reverse; opacity: .35; top: -9px; }
  @keyframes wave { from { transform: translateX(-50%) rotate(0deg); } to { transform: translateX(-50%) rotate(360deg); } }
  .water-pct { position: absolute; inset: 0; display: grid; place-items: center; font-family: var(--display); font-size: 24px; font-weight: 700; color: var(--navy); z-index: 2; mix-blend-mode: normal; }
  .water-info h4 { font-family: var(--display); font-size: 15px; margin-bottom: 4px; }
  .water-info p { font-size: 12.5px; color: var(--gris-texto); line-height: 1.5; }

  .mini-stat { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-bottom: 1px solid var(--fondo-2); font-size: 13px; }
  .mini-stat:last-child { border-bottom: none; }
  .mini-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }
  .mini-stat b { margin-left: auto; font-family: var(--display); font-weight: 700; }

  /* ===== TABLA ===== */
  .toolbar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 16px; }
  .toolbar .filters { display: flex; flex-wrap: wrap; gap: 8px; }
  .fsel {
    padding: 7px 11px; border: 1px solid var(--linea); border-radius: 9px;
    background: var(--panel); color: var(--tinta); outline: none; cursor: pointer; font-size: 13px;
  }
  .fsel:focus { border-color: var(--celeste); }
  .toolbar .spacer { margin-left: auto; }

  .table-wrap { overflow-x: auto; border-radius: var(--r); border: 1px solid var(--linea); box-shadow: var(--sombra); background: var(--panel); }
  table { width: 100%; border-collapse: collapse; min-width: 880px; }
  thead th {
    text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: .6px;
    color: var(--gris-texto); font-weight: 700; padding: 13px 14px; background: var(--fondo-2);
    border-bottom: 1px solid var(--linea); white-space: nowrap; cursor: pointer; user-select: none;
  }
  thead th:hover { color: var(--azul); }
  tbody td { padding: 13px 14px; border-bottom: 1px solid var(--fondo-2); font-size: 13px; vertical-align: middle; }
  tbody tr { transition: background .12s; }
  tbody tr:hover { background: var(--fondo); }
  tbody tr.done { opacity: .58; }
  tbody tr.urgent-row td:first-child { box-shadow: inset 3px 0 0 var(--magenta); }
  .td-task { font-weight: 600; max-width: 240px; }
  .td-task .desc { font-weight: 400; font-size: 11.5px; color: var(--gris-texto); margin-top: 2px; }

  .chip { display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 20px; font-size: 11.5px; font-weight: 600; white-space: nowrap; }
  .chip-dot { width: 6px; height: 6px; border-radius: 50%; }

  .e-pendiente { background: #eef1f9; color: #5a6485; }
  .e-proceso { background: rgba(0,146,221,.13); color: #0277b5; }
  .e-revision { background: rgba(124,92,255,.14); color: #6442d6; }
  .e-bloqueado { background: #ececf0; color: #6b6b78; }
  .e-finalizado { background: rgba(50,212,203,.18); color: #149e94; }

  .a-vencido { background: rgba(181,35,114,.13); color: var(--magenta); }
  .a-urgente { background: rgba(181,35,114,.13); color: var(--magenta); }
  .a-proximo { background: rgba(255,144,18,.16); color: #d9700a; }
  .a-plazo { background: rgba(50,212,203,.16); color: #149e94; }
  .a-ok { background: #eef1f9; color: #5a6485; }

  .prio { font-size: 11.5px; font-weight: 700; display: inline-flex; align-items: center; gap: 4px; }
  .prio-alta { color: var(--magenta); }
  .prio-media { color: var(--naranjo); }
  .prio-baja { color: var(--gris-texto); }

  .emp-tag { font-size: 10.5px; font-weight: 700; padding: 2px 7px; border-radius: 5px; letter-spacing: .3px; }
  .emp-essbio { background: rgba(0,53,173,.1); color: var(--azul); }
  .emp-nuevosur { background: rgba(50,180,203,.16); color: #1a8a9e; }
  .emp-ambas { background: rgba(181,35,114,.1); color: var(--magenta); }

  .progress-mini { height: 6px; background: var(--fondo-2); border-radius: 10px; overflow: hidden; width: 64px; }
  .progress-mini > div { height: 100%; background: linear-gradient(90deg, var(--celeste), var(--verde)); border-radius: 10px; transition: width .4s; }

  .row-actions { display: flex; gap: 2px; }
  .icon-btn { width: 30px; height: 30px; border-radius: 8px; display: grid; place-items: center; color: var(--gris-texto); transition: all .12s; }
  .icon-btn svg { width: 16px; height: 16px; }
  .icon-btn:hover { background: var(--fondo-2); color: var(--azul); }
  .icon-btn.del:hover { background: rgba(181,35,114,.1); color: var(--magenta); }
  .icon-btn.ok:hover { background: rgba(50,212,203,.16); color: #149e94; }

  .empty { text-align: center; padding: 60px 20px; color: var(--gris-texto); }
  .empty svg { width: 46px; height: 46px; opacity: .3; margin-bottom: 12px; }
  .empty h4 { font-family: var(--display); font-size: 16px; color: var(--tinta); margin-bottom: 5px; }
  .empty p { font-size: 13px; }

  /* ===== CAMPAÑAS ===== */
  .camp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 16px; }
  .camp-card { background: var(--panel); border: 1px solid var(--linea); border-radius: var(--r); box-shadow: var(--sombra); overflow: hidden; transition: all .18s; }
  .camp-card:hover { transform: translateY(-2px); box-shadow: var(--sombra-fuerte); border-color: #cfd8ec; }
  .camp-top { padding: 16px 18px 0; }
  .camp-state { font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .6px; padding: 3px 9px; border-radius: 20px; display: inline-block; }
  .cs-planificacion { background: #eef1f9; color: #5a6485; }
  .cs-produccion { background: rgba(0,146,221,.13); color: #0277b5; }
  .cs-aprobacion { background: rgba(124,92,255,.14); color: #6442d6; }
  .cs-ejecucion { background: rgba(255,144,18,.16); color: #d9700a; }
  .cs-finalizada { background: rgba(50,212,203,.18); color: #149e94; }
  .cs-evaluada { background: rgba(50,212,203,.18); color: #149e94; }
  .camp-card h3 { font-family: var(--display); font-size: 16px; font-weight: 700; margin: 11px 0 4px; letter-spacing: -.3px; }
  .camp-card .camp-obj { font-size: 12.5px; color: var(--gris-texto); line-height: 1.5; margin-bottom: 14px; min-height: 36px; }
  .camp-meta { display: flex; gap: 7px; flex-wrap: wrap; margin-bottom: 14px; }
  .camp-meta .m { font-size: 11px; color: var(--gris-texto); background: var(--fondo); padding: 3px 8px; border-radius: 6px; }
  .camp-prog-wrap { padding: 0 18px 16px; }
  .camp-prog-label { display: flex; justify-content: space-between; font-size: 11.5px; margin-bottom: 6px; }
  .camp-prog-label b { font-family: var(--display); color: var(--azul); }
  .camp-prog { height: 8px; background: var(--fondo-2); border-radius: 10px; overflow: hidden; }
  .camp-prog > div { height: 100%; background: linear-gradient(90deg, var(--azul), var(--celeste), var(--verde)); border-radius: 10px; transition: width .5s; }
  .camp-tasks { display: flex; border-top: 1px solid var(--fondo-2); }
  .camp-tasks .ct { flex: 1; text-align: center; padding: 11px 4px; border-right: 1px solid var(--fondo-2); }
  .camp-tasks .ct:last-child { border-right: none; }
  .camp-tasks .ct b { font-family: var(--display); font-size: 17px; display: block; }
  .camp-tasks .ct span { font-size: 9.5px; text-transform: uppercase; letter-spacing: .4px; color: var(--gris-texto); }
  .camp-tasks .ct.t-venc b { color: var(--magenta); }
  .camp-card-foot { padding: 11px 18px; border-top: 1px solid var(--fondo-2); display: flex; gap: 6px; }

  /* ===== KANBAN ===== */
  .kanban { display: grid; grid-template-columns: repeat(5, 1fr); gap: 13px; align-items: start; }
  .kan-col { background: var(--fondo-2); border-radius: var(--r); padding: 11px; min-height: 120px; }
  .kan-col.drag-over { background: rgba(0,146,221,.1); box-shadow: inset 0 0 0 2px var(--celeste); }
  .kan-head { display: flex; align-items: center; gap: 7px; padding: 4px 6px 11px; font-size: 12px; font-weight: 700; }
  .kan-head .ct { margin-left: auto; background: #fff; color: var(--gris-texto); border-radius: 20px; padding: 1px 8px; font-size: 11px; }
  .kan-card { background: #fff; border-radius: 10px; padding: 11px 12px; margin-bottom: 9px; box-shadow: var(--sombra); cursor: grab; border-left: 3px solid var(--celeste); transition: all .12s; }
  .kan-card:active { cursor: grabbing; }
  .kan-card.dragging { opacity: .4; }
  .kan-card.p-alta { border-left-color: var(--magenta); }
  .kan-card.p-media { border-left-color: var(--naranjo); }
  .kan-card .kt { font-size: 12.5px; font-weight: 600; line-height: 1.3; margin-bottom: 7px; }
  .kan-card .kf { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
  .kan-card .resp { font-size: 10.5px; color: var(--gris-texto); margin-left: auto; }

  /* ===== CALENDARIO ===== */
  .cal-head { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
  .cal-head h3 { font-family: var(--display); font-size: 18px; text-transform: capitalize; min-width: 180px; }
  .cal-nav { width: 34px; height: 34px; border-radius: 9px; border: 1px solid var(--linea); display: grid; place-items: center; color: var(--tinta); background: #fff; }
  .cal-nav:hover { background: var(--fondo-2); }
  .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 1px; background: var(--linea); border: 1px solid var(--linea); border-radius: var(--r); overflow: hidden; }
  .cal-dow { background: var(--fondo-2); padding: 9px; text-align: center; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .5px; color: var(--gris-texto); }
  .cal-cell { background: #fff; min-height: 96px; padding: 7px 8px; }
  .cal-cell.other { background: var(--fondo); }
  .cal-cell .daynum { font-size: 12px; font-weight: 600; color: var(--gris-texto); }
  .cal-cell.today .daynum { background: var(--azul); color: #fff; width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; }
  .cal-ev { font-size: 10.5px; padding: 2px 6px; border-radius: 5px; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 600; cursor: pointer; }

  /* ===== REPORTES ===== */
  .rep-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .bar-row { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; font-size: 13px; }
  .bar-row .bl { width: 130px; flex-shrink: 0; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .bar-track { flex: 1; height: 24px; background: var(--fondo-2); border-radius: 7px; overflow: hidden; position: relative; }
  .bar-track > div { height: 100%; border-radius: 7px; display: flex; align-items: center; padding: 0 8px; color: #fff; font-size: 11px; font-weight: 700; transition: width .6s; min-width: 28px; }

  /* ===== MODAL ===== */
  .modal-bg { position: fixed; inset: 0; background: rgba(11,20,55,.5); backdrop-filter: blur(3px); display: grid; place-items: center; z-index: 100; padding: 20px; animation: fade .2s; }
  .modal { background: #fff; border-radius: 18px; width: 100%; max-width: 620px; max-height: 90vh; overflow-y: auto; box-shadow: 0 30px 80px rgba(0,0,0,.3); animation: pop .25s cubic-bezier(.34,1.56,.64,1); }
  @keyframes pop { from { transform: scale(.94); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  .modal-head { padding: 20px 24px; border-bottom: 1px solid var(--linea); display: flex; align-items: center; }
  .modal-head h3 { font-family: var(--display); font-size: 18px; font-weight: 700; }
  .modal-head .close { margin-left: auto; width: 34px; height: 34px; border-radius: 9px; display: grid; place-items: center; color: var(--gris-texto); }
  .modal-head .close:hover { background: var(--fondo-2); color: var(--magenta); }
  .modal-body { padding: 22px 24px; }
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .fld { display: flex; flex-direction: column; gap: 5px; }
  .fld.full { grid-column: 1 / -1; }
  .fld label { font-size: 12px; font-weight: 600; color: var(--gris-texto); }
  .fld input, .fld select, .fld textarea {
    padding: 9px 11px; border: 1px solid var(--linea); border-radius: 9px; outline: none; background: var(--fondo); transition: all .15s; color: var(--tinta);
  }
  .fld input:focus, .fld select:focus, .fld textarea:focus { border-color: var(--celeste); background: #fff; box-shadow: 0 0 0 3px rgba(0,146,221,.1); }
  .fld textarea { resize: vertical; min-height: 64px; }
  .range-wrap { display: flex; align-items: center; gap: 12px; }
  .range-wrap input[type=range] { flex: 1; accent-color: var(--azul); }
  .range-wrap b { font-family: var(--display); width: 46px; text-align: right; color: var(--azul); }
  .modal-foot { padding: 16px 24px; border-top: 1px solid var(--linea); display: flex; gap: 10px; justify-content: flex-end; }

  /* toast */
  .toast-wrap { position: fixed; bottom: 22px; right: 22px; z-index: 200; display: flex; flex-direction: column; gap: 9px; }
  .toast { background: var(--navy); color: #fff; padding: 12px 18px; border-radius: 11px; font-size: 13px; font-weight: 500; box-shadow: 0 10px 30px rgba(0,0,0,.25); animation: slidein .3s cubic-bezier(.34,1.56,.64,1); display: flex; align-items: center; gap: 9px; }
  .toast svg { width: 17px; height: 17px; }
  .toast.ok { background: #149e94; }
  .toast.warn { background: var(--naranjo); }
  @keyframes slidein { from { transform: translateX(120%); } to { transform: none; } }

  .loading { display: grid; place-items: center; height: 100vh; color: var(--gris-texto); }
  .spin { width: 34px; height: 34px; border: 3px solid var(--linea); border-top-color: var(--azul); border-radius: 50%; animation: rot .8s linear infinite; margin-bottom: 14px; }
  @keyframes rot { to { transform: rotate(360deg); } }

  /* ===== RESPONSIVE ===== */
  @media (max-width: 1100px) {
    .kpi-grid { grid-template-columns: repeat(2, 1fr); }
    .dash-cols { grid-template-columns: 1fr; }
    .rep-grid { grid-template-columns: 1fr; }
    .kanban { grid-template-columns: repeat(2, 1fr); overflow-x: auto; }
  }
  @media (max-width: 760px) {
    .sidebar { position: fixed; left: 0; top: 0; transform: translateX(-100%); transition: transform .25s; box-shadow: 0 0 50px rgba(0,0,0,.3); }
    .sidebar.open { transform: none; }
    .sidebar-backdrop { display: none; position: fixed; inset: 0; background: rgba(11,20,55,.4); z-index: 25; }
    .sidebar-backdrop.show { display: block; }
    .topbar .menu-toggle { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 9px; border: 1px solid var(--linea); }
    .topbar .menu-toggle svg { width: 20px; height: 20px; }
    .topbar-search { display: none; }
    .content { padding: 18px 14px 50px; }
    .kpi-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
    .kpi-num { font-size: 26px; }
    .form-grid { grid-template-columns: 1fr; }
    .page-title { font-size: 17px; }
    .camp-grid { grid-template-columns: 1fr; }
  }
