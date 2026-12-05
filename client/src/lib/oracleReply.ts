export const ORACLE_MODEL_OFFLINE =
  "ORACLE's language model isn't connected right now. Orbit math and mission plans still work — ask for a speed, a period, or a LEO, MEO, and GEO demo.";

export function oracleMessage(
  status: number,
  data: { reply?: string; error?: string; code?: string } | null,
): { warn: boolean; text: string } {
  if (!data) return { warn: true, text: "Telemetry lost. Please try again." };
  const missingModel = data.code === "model_unavailable"
    || /ANTHROPIC_API_KEY|not configured|misconfigured/i.test(data.error ?? "");
  if (missingModel) {
    const reply = data.reply && !/ANTHROPIC_API_KEY/i.test(data.reply) ? data.reply : ORACLE_MODEL_OFFLINE;
    return { warn: false, text: reply };
  }
  if (data.reply && status < 400 && !data.error) return { warn: false, text: data.reply };
  if (data.error) return { warn: true, text: data.error };
  return { warn: true, text: "Telemetry lost. Please try again." };
}
