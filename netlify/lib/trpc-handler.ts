import type { ApiRequest, ApiResponse } from "../http";

/** The browser app no longer calls tRPC. This JSON reply replaces the SPA HTML fallback. */
export const TRPC_UNUSED = "This browser app does not call /api/trpc. Orbit tools run on this device.";

export function trpcResponse(): { status: number; json: { error: string } } {
  return { status: 410, json: { error: TRPC_UNUSED } };
}

export default async function handler(_req: ApiRequest, res: ApiResponse) {
  const result = trpcResponse();
  return res.status(result.status).json(result.json);
}
