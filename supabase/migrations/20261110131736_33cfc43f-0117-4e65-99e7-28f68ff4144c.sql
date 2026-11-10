create table public.users (
  tg_id bigint primary key,
  username text, first_name text, photo_url text,
  balance numeric not null default 0,
  total_mined numeric not null default 0,
  mining_started_at timestamptz,
  referrer_id bigint,
  ref_count int not null default 0,
  ref_earned numeric not null default 0,
  ads_today int not null default 0,
  ads_date date,
  ad_boost_until timestamptz,
  games_today int not null default 0,
  games_date date,
  started_bot boolean not null default false,
  blocked boolean not null default false,
  created_at timestamptz not null default now(),
  last_seen timestamptz not null default now()
);
create index on public.users(referrer_id);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  kind text not null default 'link', -- link | channel | referral | ads | games
  url text,
  chat_id text,
  target int not null default 1,
  reward numeric not null default 1,
  icon text not null default 'star',
  active boolean not null default true,
  sort int not null default 0,
  created_at timestamptz not null default now()
);
create table public.task_completions (
  user_id bigint not null references public.users(tg_id) on delete cascade,
  task_id uuid not null references public.tasks(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, task_id)
);

create table public.servers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tier int not null default 1,
  price_ton numeric not null,
  rate_per_hour numeric not null,
  duration_days int not null default 30,
  active boolean not null default true,
  sort int not null default 0
);
create table public.user_servers (
  id uuid primary key default gen_random_uuid(),
  user_id bigint not null references public.users(tg_id) on delete cascade,
  server_id uuid not null references public.servers(id),
  rate_per_hour numeric not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index on public.user_servers(user_id);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id bigint not null references public.users(tg_id) on delete cascade,
  server_id uuid references public.servers(id),
  amount_ton numeric not null,
  memo text not null unique,
  status text not null default 'pending',
  tx_hash text unique,
  created_at timestamptz not null default now(),
  confirmed_at timestamptz
);

create table public.withdrawals (
  id uuid primary key default gen_random_uuid(),
  user_id bigint not null references public.users(tg_id) on delete cascade,
  amount numeric not null,
  address text not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.gifts (
  id uuid primary key default gen_random_uuid(),
  user_id bigint not null references public.users(tg_id) on delete cascade,
  amount numeric not null,
  claimed boolean not null default false,
  created_at timestamptz not null default now(),
  claimed_at timestamptz
);

create table public.admins (
  username text primary key,
  role text not null default 'tasks',
  created_at timestamptz not null default now()
);

create table public.game_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id bigint not null references public.users(tg_id) on delete cascade,
  game text not null,
  started_at timestamptz not null default now(),
  finished boolean not null default false,
  reward numeric not null default 0
);

create table public.ad_events (
  id bigserial primary key,
  user_id bigint not null,
  purpose text not null,
  created_at timestamptz not null default now()
);
create index on public.ad_events(user_id, created_at);

create table public.job_runs (
  key text primary key,
  cursor_id bigint not null default 0,
  done boolean not null default false,
  sent int not null default 0,
  created_at timestamptz not null default now()
);

create table public.news_posts (
  id bigserial primary key,
  body text not null,
  created_at timestamptz not null default now()
);

do $$ declare t text; begin
  foreach t in array array['users','tasks','task_completions','servers','user_servers','payments','withdrawals','gifts','admins','game_sessions','ad_events','job_runs','news_posts'] loop
    execute format('grant all on public.%I to service_role', t);
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;
grant usage, select on all sequences in schema public to service_role;

create or replace function public.add_balance(_uid bigint, _amount numeric)
returns numeric language sql security definer set search_path = public as $$
  update public.users set balance = balance + _amount where tg_id = _uid returning balance;
$$;
revoke all on function public.add_balance(bigint, numeric) from public, anon, authenticated;
grant execute on function public.add_balance(bigint, numeric) to service_role;

insert into public.servers (name, tier, price_ton, rate_per_hour, duration_days, sort) values
 ('Spark', 1, 0.5, 2, 30, 1),
 ('Pulse', 2, 1, 5, 30, 2),
 ('Nova', 3, 3, 18, 30, 3),
 ('Titan', 4, 7, 50, 30, 4),
 ('Quantum', 5, 15, 120, 30, 5);

insert into public.tasks (title, description, kind, url, chat_id, target, reward, icon, sort) values
 ('انضم لمجتمع الأخبار', 'تابع آخر التحديثات', 'channel', null, '-1003975212380', 1, 50, 'megaphone', 1),
 ('شاهد 3 إعلانات', 'اليوم', 'ads', null, null, 3, 15, 'play', 2),
 ('شاهد 10 إعلانات', 'اليوم', 'ads', null, null, 10, 60, 'play', 3),
 ('شاهد 25 إعلان', 'اليوم', 'ads', null, null, 25, 180, 'play', 4),
 ('ادعُ صديقًا واحدًا', null, 'referral', null, null, 1, 100, 'users', 5),
 ('ادعُ 3 أصدقاء', null, 'referral', null, null, 3, 350, 'users', 6),
 ('ادعُ 5 أصدقاء', null, 'referral', null, null, 5, 700, 'users', 7),
 ('ادعُ 10 أصدقاء', null, 'referral', null, null, 10, 1600, 'users', 8),
 ('ادعُ 25 صديق', null, 'referral', null, null, 25, 4500, 'users', 9),
 ('ادعُ 50 صديق', null, 'referral', null, null, 50, 10000, 'users', 10),
 ('العب 3 جولات', 'اليوم', 'games', null, null, 3, 20, 'gamepad', 11),
 ('العب 10 جولات', 'اليوم', 'games', null, null, 10, 80, 'gamepad', 12);