# Thread & Crown crochet orders and braiding bookings

The site has five pages: Home, Crochet shop, Braiding, Our story, and Contact & book. Customers can request a custom or ready-made crochet order and request a braiding appointment. Requests stay private to each signed-in customer; the configured business owner can review and update them in the private account dashboard.

## Connect Supabase and Vercel

1. Create a Supabase project and run `supabase/schema.sql` in its SQL Editor. This creates private customer booking and order tables, the public work gallery, and the photo storage bucket.
2. In the Vercel project settings, add these environment variables for Production (and Preview if needed):
   - `SUPABASE_URL` — Project URL
   - `SUPABASE_ANON_KEY` — publishable/anon key
   - `SUPABASE_SERVICE_ROLE_KEY` — service role key; keep it server side and private
   - `STUDIO_OWNER_EMAIL` — the exact email address the business owner uses to sign in
3. Redeploy after adding or changing the environment variables.
4. In Supabase Auth URL Configuration, set the site URL to the deployed domain and allow matching preview URLs if previews should support sign-in.

Customers need an account to request a braid appointment or send a crochet order request. Each customer can see only their own requests. The owner account can confirm or cancel requests and manage gallery photos. Gallery photos are public on the website; upload and removal controls are owner-only.

Prices, turnaround times, contact details, and opening hours have not been provided, so the site asks customers to submit an inquiry and says the business will confirm details before accepting an order or booking. Add those business details before launch.

Until Supabase and Vercel are connected, the public pages display, while sign-in, orders, and bookings report that the account service is not connected.
