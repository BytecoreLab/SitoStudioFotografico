-- TASK-009 · ADR-003 (docs/adr/ADR-003-dati-dei-progetti.md)
-- Estende public.projects con luogo, data, introduzione, crediti, «in evidenza» e ordine.
--
-- ADDITIVA: aggiunge colonne, un vincolo e un indice; non tocca né rinomina nulla di ciò che esiste.
-- Le righe già caricate restano valide: le colonne di testo e la data nascono vuote (NULL),
-- le tre con un default ricevono il valore predefinito (in PostgreSQL 11+ senza riscrivere la tabella).
-- Le policy RLS di projects valgono per riga, non per colonna: coprono anche le colonne nuove.
--
-- Come si applica: Supabase → SQL Editor → incolla questo file → Run
-- (oppure, con la CLI collegata al progetto: supabase db push).
-- Le verifiche da lanciare dopo sono in supabase/checks/20261204120000_projects_extended_fields.check.sql.
-- Una volta applicata non si modifica più: un errore si corregge con una migrazione nuova.

begin;

alter table public.projects
    -- Facoltative: i progetti già caricati non hanno questi dati (MASTER_PROMPT, «Da confermare»)
    add column location   text,
    add column event_date date,          -- solo il giorno dell'evento, senza ora né fuso
    add column intro      text,
    -- Elenco di { "role": "...", "name": "..." }; vuoto se non ci sono crediti
    add column credits    jsonb   not null default '[]'::jsonb,
    add column featured   boolean not null default false,
    add column sort_order integer not null default 0;

-- credits deve essere sempre un array JSON: un oggetto o una stringa romperebbero le pagine.
-- La forma di ogni elemento la controlla src/services/projects.ts (e il modulo admin in TASK-010).
alter table public.projects
    add constraint ck_projects_credits_is_array check (jsonb_typeof(credits) = 'array');

-- Per getFeatured(): where featured = true order by sort_order
create index idx_projects_featured_sort_order on public.projects (featured, sort_order);

comment on column public.projects.location   is 'Luogo dell''evento, testo libero (es. «Tenuta Pegaso, Caserta»). Facoltativo.';
comment on column public.projects.event_date is 'Giorno dell''evento. Facoltativo; created_at resta la data di caricamento.';
comment on column public.projects.intro      is 'Testo introduttivo della storia, più lungo di description. Facoltativo.';
comment on column public.projects.credits    is 'Array JSON di { role, name }: fornitori e collaboratori. [] se non ci sono.';
comment on column public.projects.featured   is 'true = progetto in evidenza (Home).';
comment on column public.projects.sort_order is 'Ordine crescente nelle liste; a parità vale il più recente (created_at desc).';

commit;
