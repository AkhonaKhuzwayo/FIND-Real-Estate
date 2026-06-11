import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { listings } from "./src/data/listings";

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini Client safely
let ai: GoogleGenAI | null = null;
const key = process.env.GEMINI_API_KEY;

if (key) {
  ai = new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("⚠️ GEMINI_API_KEY environment variable is not defined. AI Concierge will run in demo fallback mode.");
}

// Listing Search Endpoint for search interactions
app.get("/api/listings", (req, res) => {
  res.json(listings);
});

// Chatbot Endpoint Proxy
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  // Fallback demo mode if Gemini API key is not configured or fails to initialize
  if (!ai) {
    const demoAnswers = [
      "I would be delighted to assist you with that. Eleanor Sterling, our principal designer, recommends taking a look at **The Terraces at Rittenhouse** in Philadelphia. It has magnificent multi-tiered terrace designs.",
      "Indeed. That sounds like a wonderful plan. **The Brutalist Pavilion** in Philadelphia offers raw board-formed concrete walls set across a beautiful 1.5-acre wooded clearing.",
      "Our Florida managing partner, Marcus Vance, would be thrilled to show you the **Minimalist House FIND-01** in Miami Beach. It currently is on the market for $5,200,000.",
      "Certainly. For New York high-rise experiences, our **Sleek Sky Residence** overlooks Central Park on the 54th floor. Is there a specific day you would like to book a tour?"
    ];
    const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
    await delay(1000);
    const textOutputs = demoAnswers[Math.floor(Math.random() * demoAnswers.length)];
    return res.json({ text: `[DEMO MODE] ${textOutputs}\n\n*(Note: Configure your GEMINI_API_KEY in Settings > Secrets to enable the live intelligent assistant)*` });
  }

  try {
    const systemPrompt = `You are "FIND AI Concierge", a highly sophisticated, articulate, and deeply knowledgeable luxury real estate assistant representing "FIND Real Estate". 
Your tone is elegant, helpful, and professional. 

You assist client-users in exploring our curated registry of properties, answering financial questions, discussing building design/architectural purism, and arranging consultations with our primary agents:
1. Eleanor Sterling (Philadelphia, Penthouses, historic renovations)
2. Marcus Vance (Miami Beach, brutalist luxury villas, coastal designs)
3. Sienna Brooks (New York City, urban asset expansion, sky residences)

Use the following real estate catalog ONLY for specific property match recommendations:
${JSON.stringify(listings, null, 2)}

Instructions:
- Suggest real listing matches by exact features or budget constraints from our catalog.
- If no direct listing fits, politely offer similar properties or consultations.
- Encourage users to book a private tour or meet with Eleanor, Marcus, or Sienna.
- Keep comments concise and luxurious. Use markdown elements (lists, bold words) to ensure elite readability. Do not output raw json blocks.
- Answer design questions, such as explaining mid-century brutalism or modern concrete houses.
- Provide simple monthly mortgage hints if requested (e.g. standard 6-7% interest estimation on listing price).`;

    // Map the user-assistant chat history structure into the format required for Gemini chat history
    // Since Gemini SDK chats.create uses history contents: { role: 'user' | 'model', parts: [{ text: string }] }
    // Let's format manually or boot a new chat session to capture context.
    const formattedHistory = (history || []).map((h: any) => ({
      role: h.sender === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }]
    }));

    // Generate content using the recommended model: gemini-3.5-flash
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { role: "system", parts: [{ text: systemPrompt }] },
         ...formattedHistory,
        { role: "user", parts: [{ text: message }] }
      ]
    });

    const reply = response.text || "I apologize. I could not synthesize a proper response at this time. How else can I guide your journey?";
    res.json({ text: reply });

  } catch (err: any) {
    console.error("Gemini API Error:", err);
    res.status(500).json({ error: "Gemini server node synthesis failed", details: err.message });
  }
});

// Setup Vite Dev Server / Static Hosting Middleware
async function initializeServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Production static distribution pipeline mounted.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🏠 FIND Real Estate Full-Stack server running at http://localhost:${PORT}`);
  });
}

initializeServer().catch(err => {
  console.error("Critical Server Stand up Failure:", err);
});
