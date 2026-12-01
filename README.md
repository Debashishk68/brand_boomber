# BrandBoomer Talent — Next.js conversion

Converted from the supplied HTML preview into a Next.js 14 App Router project. The page is split into reusable React components and the original CSS is retained in `app/globals.css` to preserve the supplied UI.

## Run locally
1. Install Node.js 18.17+.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Structure
- `app/layout.tsx` — root layout and metadata
- `app/page.tsx` — page composition
- `app/globals.css` — original stylesheet
- `components/` — each page section as a component
- `public/logo.png` — extracted logo asset

The contact form currently validates fields but does not send an email, matching the original preview behavior. Login, Join Platform, and freelancer actions remain preview links because no authentication/backend routes were supplied.
