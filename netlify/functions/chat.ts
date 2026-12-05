import api from "../lib/chat-handler";
import { runApi } from "../adapter";

export const handler = (event: { httpMethod: string; body: string | null }) => runApi(api, event);
