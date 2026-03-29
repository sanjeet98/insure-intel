# Insure Intel

Full-stack Next.js app to track insurance policies, upload PDFs (Supabase Storage), parse text, run AI summaries, and chat about terms.

## Local development

```bash
npm install
cp .env.example .env.local
# Add NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, OPENAI_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase

Run `supabase/schema.sql` in the SQL editor. Enable Google auth and add redirect URL `http://localhost:3000/auth/callback` (and your production URL when deployed).

## Stack

Next.js (App Router), Tailwind, Supabase Auth + DB + Storage, OpenAI, `pdf-parse`.
