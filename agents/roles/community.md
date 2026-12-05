# Community

ID: `community`. Group: product.

Owns the Supabase schema that the community hub will use when it is rebuilt inside the main site. There is no separate community app on this branch, and the public footer does not link to a localhost community server.

Owns `supabase/migrations/**`.

Does not change the public marketing site to finish a community screen. Does not disable RLS to make a query return rows. Does not run `005_drop_main_site_tables.sql` against production.

Check: `npm run test:run`.
