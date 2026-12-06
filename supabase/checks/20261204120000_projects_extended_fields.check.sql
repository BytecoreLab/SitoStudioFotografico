-- Verifiche per la migrazione 20261204120000_projects_extended_fields.sql (TASK-009).
-- Solo letture: si possono lanciare dal SQL Editor di Supabase prima e dopo la migrazione.

-- 1. Le colonne nuove esistono, con tipo, obbligatorietà e default attesi.
--    Atteso: location text YES, event_date date YES, intro text YES,
--            credits jsonb NO '[]'::jsonb, featured boolean NO false, sort_order integer NO 0
select column_name, data_type, is_nullable, column_default
from information_schema.columns
where table_schema = 'public' and table_name = 'projects'
order by ordinal_position;

-- 2. Le righe già caricate sono ancora tutte lì e hanno i valori predefiniti.
--    Atteso: righe = quante erano prima (2 il 4 dicembre 2026), le altre colonne = righe.
select count(*)                                       as righe,
       count(*) filter (where credits = '[]'::jsonb)  as crediti_vuoti,
       count(*) filter (where featured = false)       as non_in_evidenza,
       count(*) filter (where sort_order = 0)         as ordine_zero
from public.projects;

-- 3. Vincolo e indice ci sono.
select conname, pg_get_constraintdef(oid)
from pg_constraint
where conrelid = 'public.projects'::regclass and conname = 'ck_projects_credits_is_array';

select indexname, indexdef
from pg_indexes
where schemaname = 'public' and tablename = 'projects';

-- 4. Le policy di projects, profiles e dello storage (da riportare in supabase/SCHEMA.md).
select schemaname, tablename, policyname, cmd, roles, qual, with_check
from pg_policies
where (schemaname = 'public' and tablename in ('projects', 'profiles'))
   or (schemaname = 'storage' and tablename = 'objects')
order by schemaname, tablename, policyname;

select relname, relrowsecurity as rls_attiva
from pg_class
where oid in ('public.projects'::regclass, 'public.profiles'::regclass);
