# Sharing the lists between people
1. Make a free project at supabase.com.
2. In SQL Editor, run:

```sql
create table items (id uuid primary key, kind text not null, data jsonb not null, created_at timestamptz default now());
alter table items enable row level security;
create policy "open" on items for all to anon using (true) with check (true);
insert into storage.buckets (id, name, public) values ('songs','songs',true);
create policy "upload songs" on storage.objects for insert to anon with check (bucket_id = 'songs');
```
3. Copy the Project URL and the anon / publishable key into sync.js, then re-upload the site.

Anyone who has your site link can add, edit and delete items. Never paste the secret / service_role key.
