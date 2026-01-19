# Daily Reflect - Agent Instructions

A daily journaling app that calls users at their preferred time, records their reflections, and uses Claude to summarize them.

## Tech Stack
- **Frontend:** HTML, CSS, TypeScript with Vite
- **Backend:** Supabase (Postgres + Edge Functions)
- **Phone:** Twilio (calls, recording, transcription)
- **AI:** Claude API (summarization)

## Commands
- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run typecheck` - TypeScript type checking

## Project Structure
```
src/           - Frontend code (HTML, CSS, TypeScript)
supabase/
  migrations/  - Database schema migrations
  functions/   - Edge functions (call handling, Claude processing)
```

## Key Flows
1. User signs up → stores phone number and preferred call time
2. Cron triggers at scheduled time → Twilio initiates call
3. User speaks → Twilio records and transcribes
4. Transcript webhook → Claude summarizes → stored in Supabase
5. User views journal entries in frontend

## Environment Variables Needed
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN`
- `TWILIO_PHONE_NUMBER`
- `ANTHROPIC_API_KEY`
