import api from "../lib/qsagi-leaderboard-handler";
import { runApi } from "../adapter";

export const handler = (event: { httpMethod: string; body: string | null; queryStringParameters?: Record<string, string | undefined> | null }) =>
  runApi(api, event);
