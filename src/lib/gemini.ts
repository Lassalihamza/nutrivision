import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY || "";

export const isGeminiConfigured = Boolean(apiKey);

export const ai = isGeminiConfigured 
  ? new GoogleGenAI({ apiKey })
  : new Proxy({}, {
      get() {
        return () => { throw new Error("GEMINI_API_KEY is missing in Secrets."); };
      }
    }) as any;

export const MODELS = {
  FLASH: "gemini-3-flash-preview",
};

/**
 * Sanitizes Gemini's output by stripping markdown formatting.
 * Returns only the JSON string.
 */
export function sanitizeJsonOutput(text: string): any {
  try {
    // Remove markdown code blocks if present
    const cleaned = text.replace(/```json\n?|```/g, "").trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.error("Failed to parse Gemini output as JSON:", error);
    // Attempt careful manual extraction if it's not a direct JSON
    const match = text.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch (e) {
        throw new Error("Invalid analysis format returned from AI.");
      }
    }
    throw new Error("Invalid analysis format returned from AI.");
  }
}
