import { meetsNodeSecurityBaseline } from "../scripts/check-node-runtime.mjs";
/** Adapt the existing request handler to Netlify without duplicating mission logic. */
export async function runApi(api: (req: any, res: any) => unknown, event: { httpMethod: string; body: string | null; queryStringParameters?: Record<string, string | undefined> | null }) {
  let statusCode = 200;
  let body = '';
  const headers: Record<string, string> = {
    "X-Node-Security-Baseline": meetsNodeSecurityBaseline(process.versions.node) ? "met" : "below-minimum",
  };
  const response = {
    setHeader(name: string, value: string) { headers[name] = value; return response; },
    status(code: number) { statusCode = code; return response; },
    json(value: unknown) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(value); return response; },
    end() { return response; },
  };
  try {
    const payload = event.body ? JSON.parse(event.body) : {};
    await api({ method: event.httpMethod, body: payload, query: event.queryStringParameters ?? {} }, response);
    return { statusCode, headers, body };
  } catch {
    return { statusCode: 400, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ error: 'Request could not be processed' }) };
  }
}
