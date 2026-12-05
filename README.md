# Smart AI Hub — Vercel edition

A starter AI workspace with AI Chat, Code Assistant, Writing Assistant, and Image Prompt Maker.

## Deploy using GitHub + Vercel

1. Upload every file and folder in this project to a GitHub repository.
2. Sign in at https://vercel.com using GitHub.
3. Choose **Add New → Project**, then import your repository.
4. Keep the detected settings and deploy.
5. Open **Project → Settings → Environment Variables** and add:
   - `OPENROUTER_API_KEY` = your private API key
   - `AI_MODEL` = `deepseek/deepseek-r1-0528:free` (or a model currently available to your provider account)
6. Redeploy after adding environment variables.

## Run locally

Requires Node.js 18 or newer:
- `npm install`
- copy `.env.example` to `.env` and add your API key
- `npm start`
- open `http://localhost:3000`

## Security and limitations

Never put API keys in frontend files or commit `.env`.
Free model names, quotas, and availability can change. The Image Prompt Maker writes a prompt; actual image generation requires a separate image-generation API.
