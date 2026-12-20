# PresentPro Web

Practice a presentation, interview or DECA roleplay, then review the transcript and coaching notes. The browser records a rehearsal and computes live signals. The API coordinates transcription and feedback, stores session history and tracks usage.

[Interactive demo](https://presentpro.coach/#demo) · [iOS prototype](https://github.com/Vision1nil/presentpro-ios) · [Setup guide](docs/runbooks/production-auth-and-infra-setup.md)

## Run locally

Use Node.js 22.13 or later in the 22.x line, npm and Bash. From the repository root, run

```sh
./scripts/setup
./scripts/dev
```

Setup installs both lockfiles with `npm ci` and creates local settings from the examples. Existing environment files are preserved. Open [the site](http://localhost:3000) and [API health](http://localhost:4000/health). You can browse the public pages and run the tests with no provider credentials. Unconfigured services appear as `unconfigured` in the health response.

## Connect services

Use isolated development accounts and synthetic practice data. Start with [frontend/.env.example](frontend/.env.example) and [backend/.env.example](backend/.env.example).

| Feature | Setup |
| --- | --- |
| Accounts and history | Apply [migrations](backend/supabase/migrations) in filename order to a fresh Supabase project. Set the URL and publishable key in `frontend/.env.local`. Uncomment the URL and set the elevated key in `backend/.env`. |
| Transcription | Configure AssemblyAI for live transcription. Gemini can handle fallback transcription. |
| Coach notes and scenarios | Set a Gemini key on the API server. OpenAI is an optional fallback for non-audio requests. Verify model availability for your account. |
| Paid practice | Configure Stripe test prices, the webhook and a signup encryption key together. Access depends on server-side entitlements. |
| Analytics | PostHog is optional. Leave its project key empty to skip initialization. |

The [setup guide](docs/runbooks/production-auth-and-infra-setup.md) covers auth redirects, email, Stripe and deployment settings. Set `FRONTEND_ORIGINS` for production browser access. Use your own origins and review site metadata before deploying. The feature pages use sample summaries in place of recorded demos. The homepage still embeds an external Arcade walkthrough.

## Code map

- [Frontend](frontend/src/app) contains Next.js App Router pages. [Client services](frontend/src/lib/services) handle recording, live transcription and API requests.
- [API routes](backend/src/routes) enforce identity and billing checks. [Services](backend/src/services) connect to providers and storage.
- [Prompts](backend/src/prompts) define coaching tasks. [Engineering standards](docs/engineering/README.md) describe security, performance and review expectations.

## Verify changes

```sh
npm --prefix frontend run test:unit
npm --prefix frontend run lint
npm --prefix frontend run build
npm --prefix backend test -- --runInBand
npm --prefix backend run build
```

The automated checks use fixtures. Live sign-in, payments, device permissions, transcription and coaching need separate integration testing with your own services. Keep real transcripts, recordings and provider credentials out of commits and issues.
