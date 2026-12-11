-- Ejecutar en Supabase > SQL Editor después de confirmar que las cuatro tablas existen.
-- Restringe el acceso al usuario administrador validado por admin/assets/admin.js.
-- El rol service_role conserva el bypass de RLS propio de Supabase; nunca usarlo en el navegador.

begin;

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'fyrca_plans',
    'fyrca_extras',
    'fyrca_proposals',
    'fyrca_proposal_items'
  ] loop
    execute format('alter table public.%I enable row level security', table_name);
    execute format('revoke all on table public.%I from public, anon, authenticated', table_name);
  end loop;
end $$;

grant select, insert on table public.fyrca_plans to authenticated;
grant select, insert on table public.fyrca_extras to authenticated;
-- Las propuestas se generan como PDF en el navegador y no se guardan en Supabase.

-- Policies permisivas otorgan acceso al administrador; las restrictivas hacen
-- que políticas permisivas antiguas no puedan abrir estas tablas a otras cuentas.
do $$
declare
  table_name text;
  admin_uid constant uuid := '19332d06-7d82-48e0-ba7b-7438245d854c';
  access_check text := format('(select auth.uid()) = %L::uuid', admin_uid);
begin
  foreach table_name in array array[
    'fyrca_plans',
    'fyrca_extras',
    'fyrca_proposals',
    'fyrca_proposal_items'
  ] loop
    execute format('drop policy if exists fyrca_admin_access on public.%I', table_name);
    execute format('drop policy if exists fyrca_admin_restriction on public.%I', table_name);
    execute format(
      'create policy fyrca_admin_access on public.%I as permissive for all to authenticated using (%s) with check (%s)',
      table_name, access_check, access_check
    );
    execute format(
      'create policy fyrca_admin_restriction on public.%I as restrictive for all to authenticated using (%s) with check (%s)',
      table_name, access_check, access_check
    );
  end loop;
end $$;

commit;
