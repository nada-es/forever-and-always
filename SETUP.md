# Sharing the lists between Nada and Max
To keep Calendar, Playlist, Date Ideas, Wishlist, and Bucket List changes shared across devices:

1. Create a Supabase project at supabase.com.
2. In its SQL Editor, create the shared table and policies:
   If you already completed the earlier sharing setup, skip this step and use that existing project.

   ```sql
   create table items (id uuid primary key, kind text not null, data jsonb not null, created_at timestamptz default now());
   alter table items enable row level security;
   create policy "open" on items for all to anon using (true) with check (true);
   ```

3. Put the Project URL and anon / publishable key in `sync.js`, then publish the site again:

   ```js
   window.SYNC = {
     url: "https://YOUR_PROJECT.supabase.co",
     key: "YOUR_ANON_OR_PUBLISHABLE_KEY"
   };
   ```

   Never use the secret / service_role key.
4. Each person opens **Our corner** and enters `Nada` or `Max`. Either name can add, edit, or delete items in all five lists. Changes are saved to Supabase and appear for both people when they open or refresh the lists.
5. In **Playlist**, add one Spotify or YouTube playlist link. The playlist is embedded in the page; individual song uploads are no longer supported.

The name prompt is only an identity label, not secure authentication: anyone with the site link can enter either name and edit the shared lists. The public Supabase policy above also allows anyone with the site link to change the data. Do not use it for private or sensitive information.

If the Supabase URL and key are left blank in `sync.js`, changes are stored only in that browser and will not sync between devices.
