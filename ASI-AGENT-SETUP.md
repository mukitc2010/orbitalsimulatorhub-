# ORACLE — ASI Mission Control Agent

ORACLE (Orbital Reasoning And Control Engine) is the site's AI agent with **real
tools** — not just a chatbot. It lives at **`/asi-mission-control`**.

## What it can do

| Tool | What happens |
|---|---|
| `orbital_calculator` | Runs the site's actual physics (μ = 398600.4418 km³/s²): speed, period, escape velocity for any altitude |
| `deploy_satellite` | Queues LEO/MEO/GEO deployments — the user gets an **Execute in Simulator** button that opens `/simulator` with those satellites deployed and playing |
| `set_simulation` | Queues playback settings (play, 1×–8× time warp) |
| `search_site_knowledge` | Answers from a curated knowledge base about the site and spaceflight |

The agent runs a multi-step tool loop server-side (up to 6 rounds per message),
so it can calculate, compare, and plan deployments in a single reply.

## Setup

Add the Anthropic API key in the Netlify UI: **Site configuration → Environment variables**.

```
ANTHROPIC_API_KEY=sk-ant-...
```

Scope it so Functions can read it. Get a key at https://platform.claude.com. Trigger a new deploy after adding it.

For local checks, put the same variable in `.env`. The live route is the Netlify Function, not a local process.

## Architecture

- **`netlify/functions/asi-agent.ts`** — Netlify Function entry. `netlify.toml` rewrites `/api/asi-agent` to it.
- **`netlify/lib/asi-agent-handler.ts`** — Claude Opus 5 (`claude-opus-5`) tool loop. Returns `{ reply, actions, toolTrace }`. It lives outside `netlify/functions` so Netlify does not publish it as its own endpoint.
- **`client/src/pages/ASIMissionControl.tsx`** — the mission-control HUD chat. Renders tool-trace chips and turns queued actions into a `/simulator?deploy=LEO,MEO&play=1&speed=4` deep link.
- **`client/src/pages/Simulator.tsx`** — reads those query params on mount and auto-deploys/plays, so agent orders execute in the real 3D scene.

The older OpenAI chat widget is `server/chat-api.ts` and is used by the local Express server.

## Costs and safety

- Each message is one short Claude conversation (the system prompt is cached, so repeat traffic is cheaper). History is capped at 12 turns, 4,000 chars each.
- The agent has no write access to anything — its only actions are simulator deployments executed in the visitor's browser.
- If a safety classifier declines a request, the handler returns a short refusal instead of the declined content.
