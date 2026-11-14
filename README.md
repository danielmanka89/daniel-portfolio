# Daniel Livingstone Manka — Portfolio

One codebase for the website and the iOS/Android app, built with React Native + Expo (Expo Router),
with Supabase for content. Node.js is only needed to run the tooling.

## Run it

```bash
npm install
npm run web      # website in the browser
npm run ios      # iOS simulator
npm run android  # Android emulator
```

## Supabase (content)

1. Create a project at supabase.com and run `supabase/migrations/0001_portfolio_content.sql` in the SQL Editor.
   It creates `demos`, `projects` and `skills` tables that anyone can read and nobody can change from the app.
2. Copy `.env.example` to `.env` and fill in `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`
   (public anon key only — never the service-role key).
3. Add rows in the Supabase Table Editor. Pages show built-in content until a table has rows.

## Build and deploy

```bash
npm run build:preview      # EAS Build (internal test build)
npm run build:production   # EAS Build (store build)
npm run deploy:web         # export the site and deploy with EAS Hosting
```

Run `npx eas-cli login` and `npx eas-cli init` once first. For cloud builds, add the two Supabase
variables in EAS as environment variables (`.env` is not uploaded).
