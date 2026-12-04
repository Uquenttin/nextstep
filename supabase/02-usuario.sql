-- NextStep · nombre de usuario público (único) para firmar los cursos publicados
alter table public.perfiles add column if not exists usuario text;
alter table public.perfiles drop constraint if exists perfiles_usuario_formato;
alter table public.perfiles add constraint perfiles_usuario_formato check (usuario is null or usuario ~ '^[a-z0-9_.]{3,20}$');
create unique index if not exists perfiles_usuario_unico on public.perfiles (usuario);
grant update (usuario) on public.perfiles to authenticated;

-- Para publicar hace falta tener nombre de usuario
create or replace function public.antes_de_publicar() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.autor := auth.uid();
    new.creado := now();
    if not exists (select 1 from public.perfiles where id = auth.uid() and usuario is not null) then
      raise exception 'Elige un nombre de usuario antes de publicar';
    end if;
    if (select count(*) from public.cursos where autor = auth.uid()) >= 50 then
      raise exception 'Has llegado al máximo de 50 cursos publicados';
    end if;
    if (select count(*) from public.cursos where autor = auth.uid() and creado > now() - interval '1 day') >= 5 then
      raise exception 'Solo puedes publicar 5 cursos al día';
    end if;
  else
    new.autor := old.autor;
    new.creado := old.creado;
  end if;
  new.actualizado := now();
  return new;
end $$;
revoke execute on function public.antes_de_publicar() from public, anon, authenticated;

-- El catálogo enseña el nombre de usuario, nunca el correo
create or replace view public.catalogo_comunidad with (security_invoker = true) as
select c.id, c.titulo, c.descripcion, c.categoria, c.nivel, c.lang, c.temas, c.fases, c.creado,
       coalesce('@' || p.usuario, p.nombre) as publicado_por, (c.autor = auth.uid()) as mio,
       coalesce(round(avg(v.estrellas)::numeric, 1), 0) as media,
       count(v.*) as votos
from public.cursos c
left join public.perfiles p on p.id = c.autor
left join public.valoraciones v on v.curso = c.id
group by c.id, p.nombre, p.usuario;
grant select on public.catalogo_comunidad to anon, authenticated;
