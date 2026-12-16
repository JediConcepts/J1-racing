-- =====================================================================
-- Monaco, traced from the real circuit: monaco-gp-v2.
--
-- The old Monaco (monaco-gp-v1, added by 0016) was a hand drawn loop of
-- the right length. monaco-gp-v2 follows OpenStreetMap's outline of the
-- Circuit de Monaco. It is a different road, so its times go on a board of
-- their own; the v1 row and its scores are left exactly as they are.
--
-- Until this has run and been read back, src/20-track.js marks the circuit
-- `board: false` and the game posts nothing for it. Take that line out
-- only after the select at the bottom shows the row.
--
-- Idempotent, like 0016 and 0017.
-- =====================================================================

insert into public.track_versions (id, label) values
  ('monaco-gp-v2', 'Monaco')
on conflict (id) do nothing;

do $$
begin
  if not exists (select 1 from public.track_versions where id = 'monaco-gp-v2') then
    raise exception 'monaco-gp-v2 missing from track_versions after seeding';
  end if;
end $$;

select t.id, t.label, count(s.user_id) as entries
  from public.track_versions t
  left join public.scores s on s.track_version = t.id
 group by t.id, t.label
 order by t.id;
