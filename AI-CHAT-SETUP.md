# AI Chat — Your Own Platform

The floating chat widget uses this repo's API. No third-party chat UI is embedded.

## How it works

1. **ChatWidget** — Floating button on every page. It `POST`s to `/api/chat`.
2. **Local API** — Vite proxies `/api` to the Express server. The handler is `server/chat-api.ts`, which calls OpenAI.
3. **API key** — `OPENAI_API_KEY` lives in `.env` for local dev, or in the host's environment for a server that actually mounts this route. The key is not sent to the browser.

Netlify serves the static client and two functions (`/api/asi-agent` and `/api/astrobot/chat`). It does not mount `/api/chat`. On the live site that path follows the SPA catch-all unless a function is added later.

## Setup for local development

### 1. Get an OpenAI API key

- Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- Create a key and add billing if needed

### 2. Local environment

Create `.env` in the project root:

```
OPENAI_API_KEY=sk-your-key-here
```

Run:

```bash
npm run dev
```

Vite and the API server run together. The widget calls `/api/chat`, which the dev server proxies to Express.

## Customize

- **System prompt:** Edit `SYSTEM_PROMPT` in `server/chat-api.ts`.
- **Model:** Change `model: "gpt-4o-mini"` in that file to `gpt-4o` for higher quality (more cost).
- **Widget style:** Edit `client/src/components/ChatWidget.tsx`.

## Cost

- **gpt-4o-mini:** about $0.15 per 1M input tokens and $0.60 per 1M output tokens
- A typical exchange is a fraction of a cent
- Monitor usage at [platform.openai.com/usage](https://platform.openai.com/usage)
