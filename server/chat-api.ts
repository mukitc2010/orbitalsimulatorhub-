/**
 * Chat API — Express router for local dev. Vite proxies /api/chat here.
 */
import { Router } from "express";
import { chatResponse } from "../netlify/lib/chat-handler";

export function createChatRouter(): Router {
  const router = Router();
  router.post("/", async (req, res) => {
    const result = await chatResponse(req.body, process.env);
    res.status(result.status).json(result.json);
  });
  return router;
}
