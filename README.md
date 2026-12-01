# AI interview simulator (website version)

A two-question mock interview about AI. Press Start, answer a basic question, answer a harder one, and get feedback on strengths, knowledge gaps and incorrect points with sources to review. The transcript can be downloaded as Markdown.

- `index.html`: the whole front end (vanilla JS, no framework).
- `api/chat.js`: Vercel serverless function that calls the Gemini API (gemini-3.5-flash-lite, falling back to gemini-3.1-flash-lite and gemini-flash-latest when a model is busy). The API key stays on the server.
- `lib/knowledge.js`: the knowledge base sent as the system prompt (about 18k tokens), generated from the project version's notes and question bank by `scripts/build-knowledge.mjs`.
- `tests/run-local.mjs`: local test that calls the function directly.

## Cost

The live site runs on the Gemini API free tier. The key belongs to a Google project with no billing account, so traffic cannot create a bill; when the free quota is used up, visitors get "The interviewer is busy" until it resets. On the free tier Google may use the prompts and answers to improve its products, so do not type anything private into the interview.

Earlier versions (up to commit 9710da5) used Anthropic Haiku 5.5 with a cached system prompt, at about 0.004 USD per interview. It was switched because a public site should not run on a paid personal key.

## Limits (the server enforces them)

- 3 model calls per interview (question 1, question 2, feedback); the history is HMAC-signed so steps cannot be skipped or forged.
- Answers up to 1,500 characters; `maxOutputTokens` 2048 (includes thinking tokens).
- Per IP: 5 interviews and 30 requests per hour (in memory, per serverless instance).
- Anything outside the expected flow gets a friendly error.

## Run locally

```
npm install
node scripts/build-knowledge.mjs ../interview-project/knowledge   # only if the notes changed
node tests/run-local.mjs path/to/.env                              # .env holds GEMINI_API_KEY=...; runs one real interview (free tier)
```

## Deploy

```
npx vercel link
vercel env add GEMINI_API_KEY production
vercel --prod
```
