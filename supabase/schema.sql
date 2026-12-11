-- Run once in the Supabase SQL editor.
create table if not exists public.smoke_test_events (
  id uuid primary key,
  event text not null check (event in ('page_view', 'order_intent_click', 'waitlist_signup')),
  created_at timestamptz not null default now(),
  email text,
  bundle text,
  bike_brand text,
  source text,
  visitor_id text,
  path text,
  referrer text,
  user_agent text
);

create index if not exists smoke_test_events_event_idx on public.smoke_test_events (event, created_at);

-- Only the server (service role key) reads and writes; block anonymous access.
alter table public.smoke_test_events enable row level security;
