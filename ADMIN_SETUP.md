# VeloraClouds Admin CMS setup

Admin URL: `/admin`. Only the email in `ADMIN_EMAIL` is accepted. Sign-in uses a six-digit Supabase email OTP; there is no password field. The service-role key is used only by server routes.

## 1. Supabase project
Create a project at https://supabase.com. In Project Settings → API, copy the Project URL, anon/public key and service_role key.

## 2. Email OTP
In Authentication → Providers → Email, enable email authentication. Configure the email template to show the six-digit token using Supabase's `{{ .Token }}` variable. Create the user `aquinanil79@gmail.com` in Authentication → Users. Public sign-ups can be disabled.

## 3. Database
Run `supabase/schema.sql` in the Supabase SQL Editor.

## 4. Vercel environment
Add all four variables from `.env.example` in Vercel → Project → Settings → Environment Variables. Use your real project values. The service-role key must stay server-only and must never use a `NEXT_PUBLIC_` prefix. Redeploy after adding them.

## 5. Sign in
Open `https://YOUR-DOMAIN/admin`, enter `aquinanil79@gmail.com`, then enter the code received by email.

## Managed content
The CMS stores editable JSON sections for general settings, homepage, navigation, products, pricing, pages, locations, FAQs, team, SEO and appearance. This first integration provides protected login and persistent editing/storage. Existing public page components still use their current source constants; they must be migrated to read the saved CMS values before admin edits appear on the live public pages. Existing hard-coded content remains the fallback during that migration.
