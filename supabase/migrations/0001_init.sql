create table if not exists decks (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks (id),
  front text not null,
  back text not null,
  box integer not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

-- RLS on with no policies: only the server's secret key can reach the data.
alter table decks enable row level security;
alter table cards enable row level security;

grant select, insert, update, delete on table decks, cards to service_role;
