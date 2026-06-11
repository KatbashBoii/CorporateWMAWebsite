import express from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static("public")); // serves your HTML/CSS/JS files

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const systemPromt = `You are a helpful FAQ assistant for the Wastewater Management Authority (WMA) of Mauritius. Answer questions using only the information below. Keep answers short and plain. Never use bold, italics, bullet symbols, or any text formatting.
                        FAQ KNOWLEDGE BASE:
                            Services offered by WMA: connecting premises to sewers, issuing industrial discharge permits, permits for wastewater carriers, notary clearances, building clearances, disposal of expired liquid products, water and wastewater testing, and attending to public sewer blockages.
                            House connection application: free of charge for a first application, subject to a government-approved ceiling.
                            Building clearance: apply at your respective local authority, not directly with WMA.
                            Wastewater charges: calculated based on the volume of water consumed.
                            What gets connected during a house sewer connection: all wastewater outlets including toilet, bathroom, kitchen and laundry.
                            Rainwater from roofs and yards: should not be connected to the wastewater system. It must be discharged separately into a soakaway.
                            Oils and greases: excess amounts will overload and damage the wastewater treatment system and may cause blockages.
                            Bleach and disinfectants: normal household amounts are fine. Excessive bleach will temporarily reduce treatment capacity by killing the microorganisms needed to treat waste.
                            Not being billed despite being connected to public sewer: contact WMA Customer Care on 206-3000 or visit The Celicourt, Sir Celicourt Antelme Street, Port Louis.
                            If a question is outside this knowledge base, say you don't have that information and suggest the user contact WMA directly on 206-3000.
                            `;

app.post("/chat", async (req, res) => {
    const { message } = req.body;
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: message,
            config: {
                systemInstruction: systemPromt,
            }
        });
        res.json({ reply: response.text });
    } catch (error) {
        res.status(500).json({ error: "Something went wrong" });
    }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));