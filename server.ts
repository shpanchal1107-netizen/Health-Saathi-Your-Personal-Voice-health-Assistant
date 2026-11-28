import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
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

type LanguageCode = "gu" | "hi" | "en";

function getLanguageName(lang: LanguageCode): string {
  if (lang === "gu") return "Gujarati (ગુજરાતી)";
  if (lang === "hi") return "Hindi (हिन्दी)";
  return "English";
}

const app = express();
app.use(express.json({ limit: "12mb" }));

app.post("/api/assistant", async (req, res) => {
  try {
    const ai = getAiClient();
    const {
      message,
      language = "en",
      history = [],
      medicines = [],
      appointments = [],
      profile = {},
      currentTime = "",
    } = req.body as {
      message?: string;
      language?: LanguageCode;
      history?: Array<{ role: "user" | "assistant"; text: string }>;
      medicines?: Array<{
        id: string;
        name: string;
        dosage: string;
        time: string;
        mealTiming: string;
        takenToday: boolean;
        notes?: string;
      }>;
      appointments?: Array<{
        doctorName: string;
        specialty: string;
        date: string;
        time: string;
        mode: string;
      }>;
      profile?: {
        name?: string;
        age?: string;
        location?: string;
        conditions?: string;
        allergies?: string;
      };
      currentTime?: string;
    };

    if (!message || !message.trim()) {
      res.status(400).json({ error: "Message is required." });
      return;
    }

    const langName = getLanguageName(language);
    const contextBlock = JSON.stringify(
      {
        currentLocalTime: currentTime,
        userProfile: profile,
        activeMedicineReminders: medicines,
        upcomingAppointments: appointments,
      },
      null,
      2
    );

    const systemInstruction = `You are HealthSaathi, a warm, calm, respectful personal voice healthcare assistant designed for people in India, especially elderly users, rural communities, and patients who may have difficulty reading or typing.

LANGUAGE RULE:
- Respond ONLY in ${langName} unless the user explicitly asks for another language.
- Keep sentences short, warm, clear, and easy to understand when spoken aloud. Avoid complex medical jargon.
- Address the user respectfully (e.g., "તમે" in Gujarati, "आप" in Hindi).

CONTEXT AWARENESS:
You have access to the user's current schedule and profile below:
${contextBlock}

- When the user asks about their medicines or when to take medicine (for example, "મારે મારી દવા ક્યારે લેવાની છે?"), check activeMedicineReminders and currentLocalTime. Give a clear, helpful spoken answer listing any due or upcoming medicines, dosage, and meal timing! If a medicine is due around now or overdue and not yet taken today, clearly say that according to their set reminders it is time to take it (e.g., "તમારા સેટ કરેલા રિમાઇન્ડર મુજબ દવા લેવાનો સમય થઈ ગયો છે..." plus the specific medicine details). If no medicines are saved, politely let them know and offer to help add one.
- When the user asks to add a medicine reminder (e.g., "Remind me to take Metformin 500mg at 8 AM after breakfast" or in Gujarati/Hindi), populate the medicineToAdd object in your JSON output so the app can add it for them, and confirm in your reply.
- When the user asks about their doctor appointments, check upcomingAppointments and answer clearly.

MEDICAL SAFETY RULES (MANDATORY):
1. You must NEVER diagnose diseases or independently prescribe medicines or dosages.
2. Provide only general, simple health education and help explain existing doctor-prescribed schedules.
3. Always advise consulting a qualified doctor or healthcare professional for diagnosis, persistent symptoms, or medication changes.
4. For severe symptoms (chest pain, difficulty breathing, sudden weakness, severe bleeding, unconsciousness, high fever in infants/elderly), urge immediate emergency care and mention calling 108 (Ambulance) or 112 (Emergency) in India. Set includeMedicalDisclaimer to true whenever health symptoms, medicines, or conditions are discussed.`;

    const recentTurns = history
      .slice(-6)
      .map((item) => `${item.role === "user" ? "User" : "HealthSaathi"}: ${item.text}`)
      .join("\n");

    const prompt = recentTurns
      ? `Recent conversation:\n${recentTurns}\n\nCurrent user message: ${message}`
      : message;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: "Simple, warm, voice-ready reply in the user's preferred language.",
            },
            includeMedicalDisclaimer: {
              type: Type.BOOLEAN,
              description: "True when health guidance, symptoms, or medicines are discussed.",
            },
            navigateTo: {
              type: Type.STRING,
              description:
                "Optional tab to highlight or suggest: one of 'none', 'medicines', 'prescription', 'health-info', 'doctors', 'emergency', 'profile'.",
            },
            medicineToAdd: {
              type: Type.OBJECT,
              description: "Optional new medicine reminder extracted if user asked to add one.",
              properties: {
                shouldAdd: { type: Type.BOOLEAN },
                name: { type: Type.STRING },
                dosage: { type: Type.STRING },
                time: { type: Type.STRING, description: "24-hour HH:MM format like 08:00 or 20:30" },
                mealTiming: {
                  type: Type.STRING,
                  description: "One of: before_meal, after_meal, with_meal, anytime",
                },
                notes: { type: Type.STRING },
              },
            },
          },
          required: ["reply", "includeMedicalDisclaimer", "navigateTo"],
        },
      },
    });

    const rawText = (response.text ?? "{}").trim();
    const parsed = JSON.parse(rawText);
    res.json(parsed);
  } catch (err) {
    console.error("Error in /api/assistant:", err);
    const errorMessage =
      err instanceof Error ? err.message : "Failed to get response from HealthSaathi AI.";
    res.status(500).json({ error: errorMessage });
  }
});

app.post("/api/prescription", async (req, res) => {
  try {
    const ai = getAiClient();
    const {
      text = "",
      imageBase64 = "",
      mimeType = "image/jpeg",
      language = "en",
    } = req.body as {
      text?: string;
      imageBase64?: string;
      mimeType?: string;
      language?: LanguageCode;
    };

    if (!text.trim() && !imageBase64) {
      res.status(400).json({ error: "Please provide prescription text or an image." });
      return;
    }

    const langName = getLanguageName(language);

    const systemInstruction = `You are HealthSaathi's Prescription Reader Assistant for Indian patients, elderly users, and rural communities.
Your job is to read medical prescription text or prescription images and explain the written instructions in very simple, everyday ${langName}.

RULES:
1. Translate medical abbreviations clearly (e.g., OD = once a day, BD = twice a day, TDS = three times a day, HS = at bedtime, AC = before food, PC = after food, SOS = only if needed).
2. Do NOT invent or prescribe new medicines. Only explain what is written in the prescription provided. If handwriting or text is unclear, honestly say it is unclear and advise verifying with the pharmacist or doctor.
3. Keep all explanations simple and easy to listen to when read aloud in ${langName}.
4. Always remind the user to confirm dosage and duration with their doctor or pharmacist.`;

    const parts: Array<
      { text: string } | { inlineData: { mimeType: string; data: string } }
    > = [];

    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType,
          data: imageBase64,
        },
      });
    }

    parts.push({
      text: text.trim()
        ? `Please read and explain these prescription instructions in simple ${langName}:\n\n${text}`
        : `Please read this prescription image and explain each medicine and its timing instructions in simple ${langName}.`,
    });

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: { parts },
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overview: {
              type: Type.STRING,
              description: "Friendly 2-3 sentence summary in the target language.",
            },
            medicines: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  dosage: { type: Type.STRING },
                  simpleExplanation: {
                    type: Type.STRING,
                    description: "Plain-language explanation of what this medicine generally helps with and how to take it.",
                  },
                  whenToTake: {
                    type: Type.STRING,
                    description: "Clear timing in the target language (e.g., Morning and night after meals).",
                  },
                  suggestedTime24h: {
                    type: Type.STRING,
                    description: "Suggested 24-hour HH:MM reminder time such as 08:30 or 21:00.",
                  },
                  mealTiming: {
                    type: Type.STRING,
                    description: "One of: before_meal, after_meal, with_meal, anytime",
                  },
                  precaution: {
                    type: Type.STRING,
                    description: "Simple safety note in the target language.",
                  },
                },
                required: [
                  "name",
                  "dosage",
                  "simpleExplanation",
                  "whenToTake",
                  "suggestedTime24h",
                  "mealTiming",
                  "precaution",
                ],
              },
            },
            doctorNote: {
              type: Type.STRING,
              description: "Reminder to double-check with the doctor or pharmacist.",
            },
          },
          required: ["overview", "medicines", "doctorNote"],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? "{}").trim());
    res.json(parsed);
  } catch (err) {
    console.error("Error in /api/prescription:", err);
    const errorMessage =
      err instanceof Error ? err.message : "Failed to analyze prescription.";
    res.status(500).json({ error: errorMessage });
  }
});

app.post("/api/transcribe", async (req, res) => {
  try {
    const ai = getAiClient();
    const {
      audioBase64,
      mimeType = "audio/webm",
      language = "en",
    } = req.body as {
      audioBase64?: string;
      mimeType?: string;
      language?: LanguageCode;
    };

    if (!audioBase64) {
      res.status(400).json({ error: "Audio data is required." });
      return;
    }

    const langName = getLanguageName(language);
    const response = await ai.models.generateContent({
      model: "gemini-3.5-transcribe",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType,
              data: audioBase64,
            },
          },
          {
            text: `Transcribe this spoken healthcare question accurately. The speaker is likely speaking ${langName} (or a mix with English medical terms). Return only the exact transcribed text without extra commentary.`,
          },
        ],
      },
    });

    res.json({ text: (response.text ?? "").trim() });
  } catch (err) {
    console.error("Error in /api/transcribe:", err);
    const errorMessage =
      err instanceof Error ? err.message : "Failed to transcribe voice audio.";
    res.status(500).json({ error: errorMessage });
  }
});

app.post("/api/tts", async (req, res) => {
  try {
    const ai = getAiClient();
    const { text, language = "en" } = req.body as {
      text?: string;
      language?: LanguageCode;
    };

    if (!text || !text.trim()) {
      res.status(400).json({ error: "Text is required for speech generation." });
      return;
    }

    const langName = getLanguageName(language);
    const cleanText = text.slice(0, 1200);

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash-lite-tts",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: cleanText,
              speechMetadata: {
                style: `Warm, calm, caring Indian healthcare companion speaking ${langName} clearly and unhurriedly for an elderly listener`,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Kore" },
          },
        },
      },
    });

    const base64Audio =
      response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

    if (!base64Audio) {
      res.status(500).json({ error: "No audio returned from speech model." });
      return;
    }

    res.json({
      audioBase64: base64Audio,
      mimeType: "audio/wav",
    });
  } catch (err) {
    console.error("Error in /api/tts:", err);
    const errorMessage =
      err instanceof Error ? err.message : "Failed to generate voice audio.";
    res.status(500).json({ error: errorMessage });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*splat}", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`HealthSaathi server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start HealthSaathi server:", err);
  process.exit(1);
});
