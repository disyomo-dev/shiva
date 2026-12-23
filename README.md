# SHIVA platform starter

This is the first Next.js foundation for SHIVA: the public homepage, responsive styling, login/register interface, and a Supabase client placeholder (`lib/supabase/client.ts`).

## Run locally
1. Install Node.js 20 or newer.
2. Extract this folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Run `npm run dev` and open http://localhost:3000.

## Important current limitations
- Login and registration are interface placeholders only. They do not create accounts yet.
- Supabase URL and anon key are not configured.
- Journal data, AI, payments, file uploads, admin roles and tracking are not connected.
- Do not collect real researcher information until authentication, database policies, secure storage and privacy controls have been implemented and tested.

## Next implementation milestones
1. Create a Supabase project and configure Auth, database tables and Row Level Security.
2. Implement real sign-up, sign-in, password reset and role-based access.
3. Build researcher and admin dashboards.
4. Add secure manuscript upload with private storage.
5. Add journal catalogue with source, verification date and fee/model fields.
6. Add AI features through server-side API routes; never expose an AI secret key in browser code.
7. Add payment checkout and webhook verification.
8. Add audit logs, email notifications, backups and privacy/legal pages.

## Brand
Navy `#102A43`, white `#FFFFFF`, gold `#D4AF37`.
