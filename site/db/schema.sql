-- Idempotent schema applied by `bun run db:migrate` (and during `next build` when DATABASE_URL is set).
create table if not exists waitlist (
  id           bigint generated always as identity primary key,
  email        text not null unique,
  trade        text,
  size         text,
  token        text not null unique,
  created_at   timestamptz not null default now(),
  confirmed_at timestamptz
);
