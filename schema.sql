create table public.mandala (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null
);
alter table public.mandala enable row level security;
create policy "data milik sendiri" on public.mandala
  for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.mandala to authenticated;
