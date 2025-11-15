// ===========================================================
// AIModel.jsx — Gemini (Primary) + Groq (Fallback Chain)
// with Auto JSON Sanitizer for Safe Trip Generation
// ===========================================================

import { GoogleGenerativeAI } from "@google/generative-ai";
import Groq from "groq-sdk";

// ---------------------------------------------------------
// 1️⃣ Gemini Setup — Free Tier (Primary Model)
// ---------------------------------------------------------
const geminiKey = import.meta.env.VITE_GOOGLE_GEMINI_AI_API_KEY;
const genAI = new GoogleGenerativeAI(geminiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash", // ✅ works under free tier
});

const generationConfig = {
  temperature: 1,
  topP: 0.9,
  topK: 40,
  maxOutputTokens: 4096,
  responseMimeType: "application/json",
};

// ---------------------------------------------------------
// 2️⃣ Groq Setup — Multi-Fallback Chain
// ---------------------------------------------------------
const groqKey = import.meta.env.VITE_GROQ_API_KEY;
const groq = new Groq({
  apiKey: groqKey,
  dangerouslyAllowBrowser: true, // ✅ OK for development only
});

// Preferred + fallback models (latest working free-tier)
const GROQ_MODEL_PRIMARY = "llama-3.1-70b-versatile";
const GROQ_MODEL_FALLBACKS = [
  "llama-3.1-8b-instant",
  "llama-3.2-11b-text-preview",
];

// ---------------------------------------------------------
// 🧠 Helper: Clean AI output into valid JSON
// ---------------------------------------------------------
function cleanJsonResponse(rawText) {
  if (!rawText) return "{}";
  try {
    const cleaned = rawText
      .replace(/```json|```/gi, "") // remove code fences
      .replace(/[*_#>]/g, "") // remove markdown symbols
      .trim()
      .replace(/^[^[{]*/, "") // drop prefix before { or [
      .replace(/[^}\]]*$/, ""); // drop suffix after } or ]
    const parsed = JSON.parse(cleaned);
    return parsed;
  } catch (err) {
    console.warn("⚠️ Could not parse AI JSON, returning empty object:", err.message);
    return {}; // fallback empty JSON
  }
}

// ---------------------------------------------------------
// 3️⃣ Unified Chat Interface (Gemini → Groq Chain)
// ---------------------------------------------------------
export const chatSession = {
  /**
   * Sends a prompt to Gemini first; if it fails, uses Groq fallback(s).
   * Always returns valid JSON stringified output.
   */
  sendMessage: async (prompt) => {
    try {
      // ✅ Try Gemini (primary)
      const chat = model.startChat({ generationConfig });
      const result = await chat.sendMessage(prompt);
      const text = result?.response?.text();
      const cleaned = cleanJsonResponse(text);

      console.log("✅ Gemini success");
      return { response: { text: () => JSON.stringify(cleaned) } };
    } catch (error) {
      console.warn("⚠️ Gemini failed, switching to Groq:", error.message);

      // 🔄 Try Groq chain
      const modelsToTry = [GROQ_MODEL_PRIMARY, ...GROQ_MODEL_FALLBACKS];
      for (const modelName of modelsToTry) {
        try {
          console.log(`🔁 Trying Groq model: ${modelName}`);
          const response = await groq.chat.completions.create({
            model: modelName,
            messages: [{ role: "user", content: prompt }],
          });
          const text = response?.choices?.[0]?.message?.content || "";
          const cleaned = cleanJsonResponse(text);

          console.log(`✅ Groq success with ${modelName}`);
          return { response: { text: () => JSON.stringify(cleaned) } };
        } catch (err) {
          console.warn(`⚠️ Groq model ${modelName} failed:`, err.message);
          continue;
        }
      }

      // ❌ If all fail
      console.error("❌ All AI models failed");
      throw new Error("AI services unavailable. Please try again later.");
    }
  },
};
