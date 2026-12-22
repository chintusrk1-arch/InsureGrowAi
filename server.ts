import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "1mb" }));

// Shared Gemini client using server-side environment variable
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

interface AdvisorRequestBody {
  message?: string;
  history?: Array<{ role: "user" | "ai"; text: string }>;
  profile?: {
    fullName?: string;
    age?: number;
    familyMembers?: number;
    occupation?: string;
    monthlyIncome?: number;
    monthlyExpenses?: number;
    existingCoverage?: number;
    monthlyBudget?: number;
    estimatedNeed?: number;
    estimatedGap?: number;
    responsibilities?: string[];
  };
}

app.post("/api/advisor", async (req, res) => {
  const body = (req.body ?? {}) as AdvisorRequestBody;
  const userMessage = typeof body.message === "string" ? body.message.trim() : "";

  if (!userMessage) {
    res.status(400).json({ error: "Please enter a question for the AI Insurance Advisor." });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: "AI Advisor service is not configured yet. Please configure GEMINI_API_KEY in Settings > Secrets.",
    });
    return;
  }

  const profile = body.profile ?? {};
  const systemInstruction = `You are the InsureGrow AI Insurance Advisor inside an educational insurance platform.
Explain insurance terms (like waiting periods, exclusions, contestability, key-person vs. term life, own-occupation disability, eligibility, and claims) clearly in plain, warm English.
Be concise (2 to 4 short sentences unless a comparison table/bullets help). Always be transparent that estimates are educational only and never guaranteed underwriting or licensed financial advice. When the customer asks to speak to a human agent, encourage them to click "Request Callback" on any matched policy card.

Current Customer Protection Profile:
- Name: ${profile.fullName || "Customer"}
- Age: ${profile.age ?? 37}
- Dependents: ${profile.familyMembers ?? 3}
- Occupation: ${profile.occupation || "Not specified"}
- Monthly Income: $${(profile.monthlyIncome ?? 0).toLocaleString("en-US")}
- Monthly Expenses: $${(profile.monthlyExpenses ?? 0).toLocaleString("en-US")}
- Existing Coverage: $${(profile.existingCoverage ?? 0).toLocaleString("en-US")}
- Estimated Requirement: $${(profile.estimatedNeed ?? 0).toLocaleString("en-US")}
- Potential Coverage Gap: $${(profile.estimatedGap ?? 0).toLocaleString("en-US")}
- Target Monthly Budget: $${(profile.monthlyBudget ?? 220).toLocaleString("en-US")}/mo
- Active Responsibilities: ${(profile.responsibilities ?? []).join(", ") || "None declared"}

Available Participating Carrier Policies:
1. Horizon Term Life 20 (Northstar Assurance Co.) — Life, $900,000 coverage, Est. $68/mo, 20 Years. Benefits: Death benefit, terminal illness advance, business loan rider. Exclusions: 2-year contestability; undisclosed hazardous sports.
2. Founders Shield Key-Person (Alder & Cedar Mutual) — Business, $350,000 coverage, Est. $74/mo, 10 Years. Benefits: Payroll continuity, lease & credit line protection. Exclusions: Pre-existing chronic illness in first 12 months.
3. SteadyPay Own-Occupation (Harborline Benefits) — Disability, $5,000/mo, Est. $69/mo, To Age 65. Benefits: Own-occupation income replacement + partial residual. Exclusions: 90-day waiting period; undisclosed spine history.
4. Pacific Crest PPO Family (Pacific Crest Health) — Health, $2,000,000/yr, Est. $185/mo, Annual Renewable.
5. Beacon Studio & Equipment (Beacon Commercial) — Property, $250,000, Est. $58/mo, 12 Months.
6. Summit Whole Life Legacy (Summit Family Life) — Life, $500,000, Est. $162/mo, Lifetime.`;

  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
  const transcript = history
    .map((h) => `${h.role === "user" ? "Customer" : "Advisor"}: ${h.text}`)
    .join("\n");

  const inputPrompt = transcript
    ? `Recent conversation:\n${transcript}\n\nCustomer: ${userMessage}`
    : userMessage;

  try {
    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      input: inputPrompt,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: "low" },
      store: false,
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({ error: "No response received from the AI Advisor. Please try again." });
      return;
    }

    res.json({ reply });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to reach AI Advisor.";
    console.error("AI Advisor error:", message);
    res.status(502).json({ error: "Unable to generate an advisor response right now. Please try again." });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === "production";
  const distPath = path.resolve(process.cwd(), "dist");

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`InsureGrow AI server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Server failed to start:", err);
  process.exit(1);
});
