-- Run once in the Neon SQL editor.
create table waitlist (
  id           bigint generated always as identity primary key,
  email        text not null unique,
  trade        text,
  size         text,
  token        text not null unique,
  created_at   timestamptz not null default now(),
  confirmed_at timestamptz
);
