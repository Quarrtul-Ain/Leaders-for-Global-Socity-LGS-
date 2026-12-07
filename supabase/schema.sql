create table if not exists public.site_content (
    id text primary key,
    payload jsonb not null
);

alter table public.site_content enable row level security;

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
    on public.site_content
    for select
    to anon, authenticated
    using (true);

drop policy if exists "Authenticated admins can insert site content" on public.site_content;
create policy "Authenticated admins can insert site content"
    on public.site_content
    for insert
    to authenticated
    with check (true);

drop policy if exists "Authenticated admins can update site content" on public.site_content;
create policy "Authenticated admins can update site content"
    on public.site_content
    for update
    to authenticated
    using (true)
    with check (true);

drop policy if exists "Authenticated admins can delete site content" on public.site_content;
create policy "Authenticated admins can delete site content"
    on public.site_content
    for delete
    to authenticated
    using (true);
