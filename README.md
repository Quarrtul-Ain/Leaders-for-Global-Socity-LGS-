# Leaders for Global Society

A responsive website for Leaders for Global Society (LGS), built with React, TypeScript, Vite, Tailwind CSS, and Supabase.

## Features

### Public website

- Home page with a hero slideshow, impact statistics, programs, news, stories, and calls to action.
- About page with the organization’s mission, values, cabinet profiles, and story.
- Programs page with program details and upcoming/past events.
- Future Skills Fellowship page with the completed July 2026 cohort, fellow profiles, and a notice that the next cohort will be announced soon.
- Community page with member search and group filters. Fellows are listed on the Fellowship page instead.
- Impact page with statistics and milestones.
- Join page with application/contact form links.
- Contact page with contact details and email draft.
- Event recap pages.
- Global search across pages, programs, events, and people.
- Responsive navigation and layouts.

### Admin portal

Open `/admin` to manage programs, events, members and fellows, cabinet profiles, the homepage slideshow, news, stories, timeline milestones, and statistics.

- Admin sign-in uses Supabase Auth; the old client-side demo password has been removed.
- Member records include a fellowship cohort field with suggestions for `Future Skills Fellowship - July 2026` and `FSF Cohort 2`. Admins can also enter another cohort name; profiles are grouped alphabetically on the Fellowship page.
- If an old browser has saved `lgs-admin-data` from the previous local-only admin, the first Supabase admin login imports it when the remote content table is empty.
- Admin content is shared through the Supabase database instead of being confined to one browser.
- Images uploaded through the admin are resized and compressed before saving.

## How the app works

This project has **no custom application server**. The browser runs the React application and communicates directly with Supabase:

1. Vite builds the React/TypeScript frontend into a static site.
2. The Supabase JavaScript client reads public content from the `site_content` table.
3. Admins sign in with Supabase Auth.
4. Row Level Security (RLS) allows anonymous visitors to read the content but only authenticated users to insert, update, or delete it.
5. The frontend stores each content collection in its own JSONB row. When a row has not yet been saved to Supabase, the app uses the defaults in `src/data.ts`.

The database stores application content, not source code or credentials. Existing bundled photos and uploaded images are saved as data URLs when a collection is written. For a larger site, move image files into Supabase Storage (or another object-storage service) and store only their public URLs in the database.

## Free Supabase setup

Supabase offers a free plan suitable for trying this project. Provider limits, included features, and inactivity rules can change; check the current Supabase plan details before relying on it for production.

### 1. Create a Supabase project

Create a project in the Supabase dashboard and keep the project URL and publishable/anon key available. Do not use the `service_role` key in this frontend project.

### 2. Create the content table and policies

In the Supabase dashboard, open **SQL Editor**, paste the contents of [`supabase/schema.sql`](./supabase/schema.sql), and run it.

This creates `public.site_content` and enables RLS:

- `anon` and `authenticated` can read rows.
- Only `authenticated` users can write rows.

### 3. Create an admin account safely

In **Authentication** settings, disable public sign-ups. Create the administrator user yourself in the Supabase dashboard under **Authentication → Users**. Use that email and password on the website’s `/admin` sign-in screen.

The SQL policies grant writes to authenticated accounts. Disabling public sign-ups and only creating trusted admin users is therefore important. Do not loosen RLS or add a public write policy.

### 4. Configure the frontend

Copy `.env.example` to `.env.local` in the project root and fill in the project URL and publishable/anon key:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

These are frontend configuration values, not secret credentials. The anon/publishable key is expected to be visible in a browser; RLS is what protects writes. Never put the service-role key in a `VITE_` variable, source file, or deployed frontend.

Restart Vite after changing environment variables:

```bash
npm run dev
```

### 5. Build and deploy

```bash
npm install
npm run build
npm run preview
```

Deploy the generated `dist/` static site to a static hosting provider. Check the provider’s current free-plan limits. Configure the same `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as build-time environment variables on the hosting provider, and rebuild after changing them.

## Updating content

1. Sign in at `/admin` using the Supabase Auth account.
2. Open a collection and add, edit, or remove records.
3. The change is saved to Supabase and is visible to other site visitors.
4. For a new fellowship cohort, add or edit member records, set **Group** to **Fellows**, and enter the cohort name in **Fellowship cohort**. The Fellowship page automatically offers cohorts that have profiles.
5. **Reset to Defaults** replaces the saved collections with the defaults in `src/data.ts`.

When Supabase is not configured, public pages still render the bundled default content, but admin writes cannot be saved or shared. The admin portal displays setup guidance.

## Local development

Requirements: a current Node.js LTS release and npm.

```bash
npm install
npm run dev
npm run build
```

## Project layout

```text
src/
  admin/       Admin dashboard, collection editor, and collection definitions
  assets/      Images used by the public site
  components/  Shared navigation, page, and UI components
  lib/         Supabase client configuration
  pages/       Public pages
  store/       Shared content state and Supabase persistence
  utils/       Small shared helpers
supabase/
  schema.sql   Database table and RLS policies
```
