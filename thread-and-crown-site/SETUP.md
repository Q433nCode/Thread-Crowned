# Thread & Crown crochet orders and braiding bookings

The site has five pages: Home, Crochet shop, Braiding, Our story, and Contact & book. Customers can request a custom or ready-made crochet order and request a braiding appointment. Requests stay private to each signed-in customer; the configured business owner can review and update them in the private account dashboard.

## Connect Supabase and Vercel

1. Create a Supabase project and run `supabase/schema.sql` in its SQL Editor. This creates private customer booking and order tables, the public work gallery with Crochet/Braids categories, and the photo storage bucket. If you already ran an earlier version of the schema, run the updated file again to add the category column; existing photos default to Crochet.
2. In the Vercel project settings, add these environment variables for Production (and Preview if needed):
   - `SUPABASE_URL` —[ Project URL](https://hdxewwejpawwefoocprz.supabase.co)
   - `SUPABASE_ANON_KEY` — sb_publishable_9DQ_glpyJuDb_y9fFleSiQ_YzVWVyY_
   - `SUPABASE_SERVICE_ROLE_KEY` — service role key; keep it server side and private
   - `STUDIO_OWNER_EMAIL` — the exact email address the business owner uses to sign in
3. Redeploy after adding or changing the environment variables.
4. In Supabase Auth URL Configuration, set the site URL to the deployed domain and allow matching preview URLs if previews should support sign-in.

postgresql://postgres:[YOUR-DATABASE-PASSWORD]@db.hdxewwejpawwefoocprz.supabase.co:5432/postgres

Customers need an account to request a braid appointment or send a crochet order request. Each customer can see only their own requests. The owner account can confirm or cancel requests and manage gallery photos. When uploading photos, choose Crochet or Braids; the photo then appears in the matching public gallery section. Gallery photos are public on the website; upload and removal controls are owner-only.

Prices, turnaround times, contact details, and opening hours have not been provided, so the site asks customers to submit an inquiry and says the business will confirm details before accepting an order or booking. Add those business details before launch.

Until Supabase and Vercel are connected, the public pages display, while sign-in, orders, and bookings report that the account service is not connected.
