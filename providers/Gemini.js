import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function detectWithGemini(imagePath) {
  const imageBuffer = fs.readFileSync(imagePath);

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: [
      {
        role: "user",
        parts: [
          {
            text:
              "Does this image contain at least one human or pet? " +
              "Answer ONLY with true or false.",
          },
          {
            inlineData: {
              data: imageBuffer.toString("base64"),
              mimeType: "image/jpeg",
            },
          },
        ],
      },
    ],
  });

  return response.text;
}
