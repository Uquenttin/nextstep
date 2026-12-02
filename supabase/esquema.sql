-- NextStep · esquema de la base de datos en Supabase
-- Pégalo entero en Supabase → SQL Editor → Run. Se puede ejecutar más de una vez.
-- Seguridad: Row Level Security en todas las tablas; nadie puede leer correos ni datos de otros usuarios,
-- solo publicar y editar lo suyo, y una valoración por persona y curso.

create extension if not exists pgcrypto;

-- ---------- Perfiles públicos (solo un nombre visible, nunca el correo) ----------
create table if not exists public.perfiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text not null default 'Anónimo' check (char_length(nombre) between 1 and 40),
  creado timestamptz not null default now()
);

-- ---------- Cursos publicados por la comunidad ----------
create table if not exists public.cursos (
  id uuid primary key default gen_random_uuid(),
  autor uuid not null default auth.uid() references auth.users(id) on delete cascade,
  titulo text not null check (char_length(titulo) between 3 and 120),
  descripcion text not null check (char_length(descripcion) between 20 and 1000),
  categoria text not null check (char_length(categoria) between 2 and 40),
  nivel text not null check (nivel in ('Principiante','Intermedio','Avanzado','Experto')),
  lang text not null default 'es' check (lang in ('es','en')),
  temas text[] not null default '{}' check (cardinality(temas) <= 8),
  fases jsonb not null,
  creado timestamptz not null default now(),
  actualizado timestamptz not null default now()
);
create index if not exists cursos_creado on public.cursos (creado desc);
create index if not exists cursos_autor on public.cursos (autor);

-- ---------- Valoraciones: una por persona y curso ----------
create table if not exists public.valoraciones (
  curso uuid not null references public.cursos(id) on delete cascade,
  usuario uuid not null default auth.uid() references auth.users(id) on delete cascade,
  estrellas smallint not null check (estrellas between 1 and 5),
  creado timestamptz not null default now(),
  primary key (curso, usuario)
);

-- ---------- Validación del contenido de un curso ----------
-- Solo se aceptan vídeos de YouTube (ids de 11 caracteres) con tiempos válidos: nada de enlaces externos,
-- rutas de archivos del ordenador ni HTML. Límite de tamaño para evitar abusos.
create or replace function public.fases_validas(f jsonb) returns boolean
language plpgsql immutable set search_path = '' as $$
declare fase jsonb; lec jsonb; total int := 0;
begin
  if jsonb_typeof(f) <> 'array' or jsonb_array_length(f) not between 1 and 30 then return false; end if;
  if pg_column_size(f) > 200000 then return false; end if;
  for fase in select * from jsonb_array_elements(f) loop
    if jsonb_typeof(fase) <> 'object' or jsonb_typeof(fase->'lec') <> 'array' then return false; end if;
    if char_length(coalesce(fase->>'t','')) not between 1 and 120 then return false; end if;
    if (select count(*) from jsonb_object_keys(fase) k where k not in ('t','lec')) > 0 then return false; end if;
    for lec in select * from jsonb_array_elements(fase->'lec') loop
      total := total + 1;
      if (select count(*) from jsonb_object_keys(lec) k where k not in ('t','vid','a','b')) > 0 then return false; end if;
      if char_length(coalesce(lec->>'t','')) not between 1 and 120 then return false; end if;
      if coalesce(lec->>'vid','') !~ '^[A-Za-z0-9_-]{11}$' then return false; end if;
      if jsonb_typeof(lec->'a') <> 'number' or jsonb_typeof(lec->'b') <> 'number' then return false; end if;
      if (lec->>'a')::numeric < 0 or (lec->>'b')::numeric <= (lec->>'a')::numeric or (lec->>'b')::numeric > 86400 then return false; end if;
    end loop;
  end loop;
  return total between 1 and 600;
end $$;

alter table public.cursos drop constraint if exists cursos_fases_validas;
alter table public.cursos add constraint cursos_fases_validas check (public.fases_validas(fases));
alter table public.cursos drop constraint if exists cursos_temas_validos;
alter table public.cursos add constraint cursos_temas_validos check (array_to_string(temas, '') !~ '[<>]' and coalesce(array_length(temas,1),0) = cardinality(temas));

-- ---------- Límites contra spam y campos protegidos ----------
create or replace function public.antes_de_publicar() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.autor := auth.uid();                 -- el autor siempre es quien publica, nunca lo que envíe la app
    new.creado := now();
    if (select count(*) from public.cursos where autor = auth.uid()) >= 50 then
      raise exception 'Has llegado al máximo de 50 cursos publicados';
    end if;
    if (select count(*) from public.cursos where autor = auth.uid() and creado > now() - interval '1 day') >= 5 then
      raise exception 'Solo puedes publicar 5 cursos al día';
    end if;
  else
    new.autor := old.autor;                  -- no se puede cambiar de dueño
    new.creado := old.creado;
  end if;
  new.actualizado := now();
  return new;
end $$;
drop trigger if exists cursos_antes on public.cursos;
create trigger cursos_antes before insert or update on public.cursos for each row execute function public.antes_de_publicar();

create or replace function public.antes_de_valorar() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  new.usuario := auth.uid();
  if exists (select 1 from public.cursos where id = new.curso and autor = auth.uid()) then
    raise exception 'No puedes valorar tu propio curso';
  end if;
  new.creado := now();
  return new;
end $$;
drop trigger if exists valoraciones_antes on public.valoraciones;
create trigger valoraciones_antes before insert or update on public.valoraciones for each row execute function public.antes_de_valorar();

-- Al registrarse se crea su perfil con un nombre (sin el correo)
create or replace function public.nuevo_usuario() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfiles (id, nombre)
  values (new.id, left(coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'),''), nullif(trim(new.raw_user_meta_data->>'user_name'),''), 'Anónimo'), 40))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists al_registrarse on auth.users;
create trigger al_registrarse after insert on auth.users for each row execute function public.nuevo_usuario();

-- ---------- Row Level Security ----------
alter table public.perfiles enable row level security;
alter table public.cursos enable row level security;
alter table public.valoraciones enable row level security;
alter table public.perfiles force row level security;
alter table public.cursos force row level security;
alter table public.valoraciones force row level security;

drop policy if exists "perfiles visibles" on public.perfiles;
create policy "perfiles visibles" on public.perfiles for select to anon, authenticated using (true);
drop policy if exists "editar mi perfil" on public.perfiles;
create policy "editar mi perfil" on public.perfiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "cursos visibles" on public.cursos;
create policy "cursos visibles" on public.cursos for select to anon, authenticated using (true);
drop policy if exists "publicar" on public.cursos;
create policy "publicar" on public.cursos for insert to authenticated with check (autor = auth.uid());
drop policy if exists "editar lo mio" on public.cursos;
create policy "editar lo mio" on public.cursos for update to authenticated using (autor = auth.uid()) with check (autor = auth.uid());
drop policy if exists "borrar lo mio" on public.cursos;
create policy "borrar lo mio" on public.cursos for delete to authenticated using (autor = auth.uid());

drop policy if exists "valoraciones visibles" on public.valoraciones;
create policy "valoraciones visibles" on public.valoraciones for select to anon, authenticated using (true);
drop policy if exists "valorar" on public.valoraciones;
create policy "valorar" on public.valoraciones for insert to authenticated with check (usuario = auth.uid());
drop policy if exists "cambiar mi valoracion" on public.valoraciones;
create policy "cambiar mi valoracion" on public.valoraciones for update to authenticated using (usuario = auth.uid()) with check (usuario = auth.uid());
drop policy if exists "quitar mi valoracion" on public.valoraciones;
create policy "quitar mi valoracion" on public.valoraciones for delete to authenticated using (usuario = auth.uid());

-- Permisos mínimos por columna: la app nunca puede escribir autor, usuario ni fechas
revoke all on public.perfiles, public.cursos, public.valoraciones from anon, authenticated;
grant select on public.perfiles, public.cursos, public.valoraciones to anon, authenticated;
grant update (nombre) on public.perfiles to authenticated;
grant insert (titulo, descripcion, categoria, nivel, lang, temas, fases) on public.cursos to authenticated;
grant update (titulo, descripcion, categoria, nivel, lang, temas, fases) on public.cursos to authenticated;
grant delete on public.cursos to authenticated;
grant insert (curso, estrellas) on public.valoraciones to authenticated;
grant update (estrellas) on public.valoraciones to authenticated;
grant delete on public.valoraciones to authenticated;

-- ---------- Vista pública del catálogo de la comunidad con su nota media ----------
create or replace view public.catalogo_comunidad with (security_invoker = true) as
select c.id, c.titulo, c.descripcion, c.categoria, c.nivel, c.lang, c.temas, c.fases, c.creado,
       p.nombre as publicado_por, (c.autor = auth.uid()) as mio,
       coalesce(round(avg(v.estrellas)::numeric, 1), 0) as media,
       count(v.*) as votos
from public.cursos c
left join public.perfiles p on p.id = c.autor
left join public.valoraciones v on v.curso = c.id
group by c.id, p.nombre;
grant select on public.catalogo_comunidad to anon, authenticated;

-- Las funciones internas no se pueden llamar desde la API
revoke execute on function public.antes_de_publicar(), public.antes_de_valorar(), public.nuevo_usuario() from public, anon, authenticated;
