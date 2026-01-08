import { detectWithOpenAI } from "./providers/OpenAI.js";
import { detectWithGemini } from "./providers/Gemini.js";
import { logToSheet } from "./logger.js";

function normalizeToBoolean(text) {
  if (!text) return false;
  return text.toLowerCase().includes("true");
}

export async function detectImage(imagePath, filename) {
  // OpenAI
  const openaiStart = Date.now();
  const openaiRaw = await detectWithOpenAI(imagePath);
  const openaiLatency = Date.now() - openaiStart;

  // Gemini
  const geminiStart = Date.now();
  const geminiRaw = await detectWithGemini(imagePath);
  const geminiLatency = Date.now() - geminiStart;

  const result = {
    filename,
    detection: {
      openai: normalizeToBoolean(openaiRaw),
      gemini: normalizeToBoolean(geminiRaw),
    },
    latency: {
      openai_s: openaiLatency / 1000,
      gemini_s: geminiLatency / 1000,
    },
  };

  await logToSheet(result);
}
