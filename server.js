import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors({ origin: ["http://localhost:5500", "http://127.0.0.1:5500"] })); // adjust as needed for your frontend
app.use(express.json());
app.use(express.static("public")); // serve your HTML from a /public folder

const GEMINI_API_KEY = process.env.GEMINI_API_KEY; // set in your environment

const SYSTEM_PROMPT = `You are a helpful assistant for a wastewater services company that operates across an island nation. 
Your role is to answer questions from customers and members of the public about:
- Wastewater collection, treatment, and disposal services
- Billing and account inquiries
- Reporting issues (blockages, odours, overflows)
- Environmental compliance and regulations
- Connection requests for new properties
- Service outages and maintenance schedules
- General water and sanitation health guidance

Keep responses clear, professional, and concise. If a question is outside your scope (e.g. legal disputes, emergencies), 
advise the user to call the company directly or contact emergency services. 
Do NOT make up specific policy details, prices, or contact numbers — instead say "please contact us directly for this information."
Always remain calm, empathetic, and solution-focused.`;

app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages format." });
  }

  try {
    // Build Gemini contents array from conversation history
    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 512,
          },
        }),
      }
    );

    if (!response.ok) {
      const err = await response.json();
      console.error("Gemini error:", err);
      return res.status(502).json({ error: "AI service unavailable." });
    }

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "Sorry, I couldn't generate a response.";
    res.json({ reply });
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: "Internal server error." });
  }
});

const PORT = process.env.PORT || 5500;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
