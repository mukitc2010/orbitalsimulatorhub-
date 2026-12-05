import { describe, expect, it } from "vitest";
import { oracleMessage, ORACLE_MODEL_OFFLINE } from "./oracleReply";

describe("ORACLE client messages", () => {
  it("hides a missing model key behind a friendly reply", () => {
    const spoken = oracleMessage(500, { error: "ORACLE is not configured. Add ANTHROPIC_API_KEY in the Netlify environment variables." });
    expect(spoken.warn).toBe(false);
    expect(spoken.text).toBe(ORACLE_MODEL_OFFLINE);
    expect(spoken.text).not.toMatch(/ANTHROPIC_API_KEY/);
  });

  it("uses the server reply when the model is simply unavailable", () => {
    const spoken = oracleMessage(200, { code: "model_unavailable", reply: "Orbit math still works." });
    expect(spoken).toEqual({ warn: false, text: "Orbit math still works." });
  });
});
