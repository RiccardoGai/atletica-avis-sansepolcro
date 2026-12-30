-- Medical certificate expiry dates, filled every night by /api/cron/sync-certificates.
-- Run once in the Supabase SQL editor.
-- Private: row level security with no policies, so only the server key can read or write.
create table public.certificati_atleti (
  tessera text primary key,
  cognome text not null,
  nome text not null,
  categoria text not null,
  cellulare text,
  email text,
  scadenza date,
  gestione integer not null,
  aggiornato_il timestamptz not null
);

alter table public.certificati_atleti enable row level security;
revoke all on public.certificati_atleti from anon, authenticated;
grant select, insert, update, delete on public.certificati_atleti to service_role;

-- One row per notice sent. The expiry date is part of the key: a renewed certificate has a new date,
-- so it gets new notices with nothing to reset.
create table public.certificati_notifiche (
  tessera text not null references public.certificati_atleti (tessera) on delete cascade,
  scadenza date not null,
  tipo text not null check (tipo in ('in_scadenza', 'scaduto')),
  inviata_il timestamptz not null default now(),
  primary key (tessera, scadenza, tipo)
);

alter table public.certificati_notifiche enable row level security;
revoke all on public.certificati_notifiche from anon, authenticated;
grant select, insert, update, delete on public.certificati_notifiche to service_role;
