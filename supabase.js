-- =====================================================================
-- ESQUEMA DE BASE DE DATOS — Marketing Hub (Essbio / Nuevosur)
-- Pega TODO este contenido en Supabase → SQL Editor → New query → Run
-- =====================================================================

-- 1) TABLA DE CAMPAÑAS
create table if not exists campanas (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  objetivo text default '',
  empresa text default 'Essbio',
  region text default 'Biobío',
  publico text default '',
  f_inicio date,
  f_termino date,
  estado text default 'planificación',
  responsable text default 'Sin asignar',
  canales text[] default '{}',
  kpi text default '',
  meta text default '',
  pres_est text default '',
  pres_ejec text default '',
  hitos text default '',
  riesgos text default '',
  proximos text default '',
  links text default '',
  creado_en timestamptz default now(),
  actualizado_en timestamptz default now()
);

-- 2) TABLA DE TAREAS
create table if not exists tareas (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  descripcion text default '',
  campana_id uuid references campanas(id) on delete set null,
  empresa text default 'Essbio',
  region text default 'Biobío',
  responsable text default 'Sin asignar',
  equipo text default '',
  prioridad text default 'media',
  estado text default 'pendiente',
  f_inicio date,
  f_limite date,
  avance int default 0,
  comentarios text default '',
  links text default '',
  creado_en timestamptz default now(),
  actualizado_en timestamptz default now()
);

-- =====================================================================
-- 3) SEGURIDAD: Row Level Security
--    Solo usuarios autenticados (con cuenta que tú crees) pueden
--    ver y editar. Un tercero sin sesión NO accede a nada.
-- =====================================================================

alter table campanas enable row level security;
alter table tareas   enable row level security;

-- Campañas: acceso total solo a usuarios con sesión iniciada
drop policy if exists "campanas_auth_all" on campanas;
create policy "campanas_auth_all" on campanas
  for all
  to authenticated
  using (true)
  with check (true);

-- Tareas: acceso total solo a usuarios con sesión iniciada
drop policy if exists "tareas_auth_all" on tareas;
create policy "tareas_auth_all" on tareas
  for all
  to authenticated
  using (true)
  with check (true);

-- =====================================================================
-- 4) (Opcional) Datos de ejemplo para arrancar
--    Puedes borrar este bloque si prefieres empezar en blanco.
-- =====================================================================

insert into campanas (nombre, objetivo, empresa, region, estado, responsable, f_inicio, f_termino, kpi, meta)
values
 ('Plan Invierno 2026', 'Proteger medidores ante bajas temperaturas y promover uso correcto del alcantarillado.', 'Ambas', 'Biobío', 'ejecución', 'Fran', current_date - 20, current_date + 60, 'Alcance en redes', '500.000 personas'),
 ('Agua Conecta 2026 / DigitalAgua', 'Serie tutorial de 7 episodios sobre canales digitales de atención.', 'Essbio', 'Otro', 'producción', 'Nico', current_date - 5, current_date + 90, 'Reproducciones', '200.000 views')
on conflict do nothing;
