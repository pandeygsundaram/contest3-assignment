import "dotenv/config";
import cors from "cors";
import express from "express";
import type { Message, ProjectSnapshot } from "./types.js";
import { generateWithGemini } from "./gemini.js";
import { listProjectFiles } from "./projectFiles.js";

const app = express();
const port = Number(process.env.PORT ?? 8787);
const previewUrl = process.env.PROJECT_PREVIEW_URL ?? "http://localhost:5174";
const messageHistory: Message[] = [];

const systemPrompt =
  "You are helping update the React project in the project folder. Use the available tools to read existing files and write updated files. Always use the writeFileTool to persist your changes.";

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_request, response) => {
  response.json({ ok: true });
});

async function buildSnapshot(): Promise<ProjectSnapshot> {
  const files = await listProjectFiles();
  return {
    summary: "Editable project files",
    messageHistory,
    files,
    updatedAt: new Date().toISOString(),
    previewUrl,
  };
}

app.get("/api/project", async (_request, response) => {
  try {
    const snapshot = await buildSnapshot();
    response.json(snapshot);
  } catch (e) {
    console.error(e);
    response.status(500).json({ error: "Could not load project files." });
  }
});

app.post("/api/messages", async (request, response) => {
  const { message } = request.body;

  if (!message?.trim()) {
    return response.status(400).json({ error: "message is required." });
  }

  try {
    await generateWithGemini(systemPrompt + "\n\nUser request: " + message, messageHistory);
    const snapshot = await buildSnapshot();
    return response.status(200).json(snapshot);
  } catch (e) {
    console.error(e);
    return response.status(500).json({ error: "Generation failed." });
  }
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
