import { describe, expect, it } from "vitest";
import { handler as chat } from "../../../netlify/functions/chat";
import { handler as leaderboard } from "../../../netlify/functions/qsagi-leaderboard";
import { handler as trpc } from "../../../netlify/functions/trpc";
import { CHAT_OFFLINE } from "../../../netlify/lib/chat-handler";
import { LEADERBOARD_OFFLINE } from "../../../netlify/lib/qsagi-leaderboard-handler";
import { TRPC_UNUSED } from "../../../netlify/lib/trpc-handler";

describe("Netlify API wrappers", () => {
  it("returns JSON, not HTML, when chat has no OpenAI key", async () => {
    const previous = process.env.OPENAI_API_KEY;
    delete process.env.OPENAI_API_KEY;
    try {
      const response = await chat({ httpMethod: "POST", body: JSON.stringify({ message: "What is LEO?" }) });
      const body = JSON.parse(response.body);
      expect(response.statusCode).toBe(503);
      expect(body.error).toBe(CHAT_OFFLINE);
      expect(response.headers["Content-Type"]).toBe("application/json");
      expect(response.body).not.toContain("<!DOCTYPE html>");
    } finally {
      if (previous !== undefined) process.env.OPENAI_API_KEY = previous;
    }
  });

  it("returns JSON when the qsagi leaderboard has no Supabase env", async () => {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    delete process.env.SUPABASE_URL;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    try {
      const response = await leaderboard({
        httpMethod: "GET",
        body: null,
        queryStringParameters: { scenario: "SCHWARZSCHILD_FLYBY" },
      });
      const body = JSON.parse(response.body);
      expect(response.statusCode).toBe(503);
      expect(body.error).toBe(LEADERBOARD_OFFLINE);
      expect(body.leaderboard).toEqual([]);
      expect(response.body).not.toContain("<html");
    } finally {
      if (url !== undefined) process.env.SUPABASE_URL = url;
      if (key !== undefined) process.env.SUPABASE_SERVICE_ROLE_KEY = key;
    }
  });

  it("tells callers that the browser no longer uses tRPC", async () => {
    const response = await trpc({ httpMethod: "POST", body: "{}" });
    expect(response.statusCode).toBe(410);
    expect(JSON.parse(response.body).error).toBe(TRPC_UNUSED);
    expect(response.headers["Content-Type"]).toBe("application/json");
  });
});
