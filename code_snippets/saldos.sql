-- Fragmento de muestra · BEGUP digital
-- El saldo no se guarda: se calcula como acreditaciones menos viajes.

-- Vista de saldo: acreditaciones − viajes ---------------------
create or replace view public.saldos
with (security_invoker = true) as
select
    estudiante_id,
    coalesce(sum(case when tipo = 'acreditacion' then cantidad else -cantidad end), 0)::int as saldo,
    coalesce(sum(case when tipo = 'viaje' then cantidad else 0 end), 0)::int              as usados
from public.movimientos
group by estudiante_id;
