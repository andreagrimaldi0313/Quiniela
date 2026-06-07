-- Ejecuta este SQL en el SQL Editor de tu proyecto Supabase
create table quinielas (
  id          uuid primary key default gen_random_uuid(),
  partido     text not null,
  vaticinio_andrea text not null,
  vaticinio_esposo text,
  premio      text,
  locked      boolean not null default false,
  created_at  timestamptz not null default now()
);

-- Política de acceso público (sin autenticación, solo para uso personal)
alter table quinielas enable row level security;

create policy "Acceso público de lectura"
  on quinielas for select using (true);

create policy "Acceso público de escritura"
  on quinielas for insert with check (true);

create policy "Acceso público de actualización (solo si no está bloqueada)"
  on quinielas for update using (locked = false);
