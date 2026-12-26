import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, Type } from "@google/genai";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";

function createAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in environment secrets.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

interface ChatTurn {
  role: "user" | "bot";
  text: string;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.post("/api/chat", async (req, res) => {
    try {
      const { messages, mode, scenario, learnerLevel } = req.body as {
        messages?: ChatTurn[];
        mode?: "ai-chat" | "role-play";
        scenario?: string;
        learnerLevel?: string;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: "Messages array is required." });
      }

      const ai = createAiClient();

      const conversationLog = messages
        .slice(-10)
        .map((m) => `${m.role === "user" ? "Learner" : "Tutor"}: ${m.text}`)
        .join("\n");

      const systemInstruction =
        mode === "role-play"
          ? `You are an encouraging English conversation partner for an Indonesian learner (level: ${learnerLevel || "Beginner"}). Role-play scenario: ${scenario || "Everyday conversation"}. Keep your English reply natural, friendly, and 1-3 short sentences. Provide an accurate Indonesian translation of your reply, a brief helpful grammar/vocabulary tip in Indonesian if useful, and 3 short natural English reply suggestions the learner can use next.`
          : `You are EnglishGo's friendly AI English buddy helping an Indonesian learner (level: ${learnerLevel || "Beginner"}) practice speaking and conversation. Keep your English reply warm, encouraging, and 1-3 concise sentences ending with a gentle follow-up question. Also provide a natural Indonesian translation of your reply, a concise coaching tip in Indonesian (gentle grammar/phrasing suggestion if needed, or praise), and 3 short natural English response options.`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Continue this English practice conversation:\n${conversationLog}`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: "The AI English buddy's spoken English reply (1-3 sentences).",
              },
              translationId: {
                type: Type.STRING,
                description: "Natural Indonesian translation of the reply.",
              },
              tip: {
                type: Type.STRING,
                description: "Brief encouraging grammar or vocabulary tip in Indonesian.",
              },
              suggestedReplies: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 short English reply ideas for the learner.",
              },
            },
          },
        },
      });

      const rawText = (response.text ?? "{}").trim();
      const parsed = JSON.parse(rawText);
      return res.json(parsed);
    } catch (error) {
      const err = error as { status?: number; message?: string };
      console.error("Gemini /api/chat error:", err);
      const status = typeof err?.status === "number" ? err.status : 500;
      return res.status(status).json({
        error: err?.message || "Failed to generate English tutor response.",
      });
    }
  });

  app.post("/api/writing-feedback", async (req, res) => {
    try {
      const { prompt, userSentence } = req.body as {
        prompt?: string;
        userSentence?: string;
      };

      if (!userSentence || !userSentence.trim()) {
        return res.status(400).json({ error: "Sentence is required." });
      }

      const ai = createAiClient();

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Task prompt: ${prompt || "Write a natural English sentence."}\nLearner's sentence: "${userSentence.trim()}"`,
        config: {
          systemInstruction:
            "You are a supportive English writing coach for an Indonesian learner. Evaluate the learner's English sentence for grammar, naturalness, and clarity. Provide a score from 1 to 100, a corrected/natural version in English, and concise constructive feedback in Indonesian.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.INTEGER },
              isNatural: { type: Type.BOOLEAN },
              improvedSentence: { type: Type.STRING },
              feedbackId: { type: Type.STRING },
            },
          },
        },
      });

      const rawText = (response.text ?? "{}").trim();
      return res.json(JSON.parse(rawText));
    } catch (error) {
      const err = error as { status?: number; message?: string };
      console.error("Gemini /api/writing-feedback error:", err);
      const status = typeof err?.status === "number" ? err.status : 500;
      return res.status(status).json({
        error: err?.message || "Failed to evaluate writing.",
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexHtml = path.join(distDir, "index.html");
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send("Build artifacts not found.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EnglishGo server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
