const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generatePitchDeck(input) {
  try {
    // ✅ IMPORTANT: correct model (ONLY safe one)
   const model = genAI.getGenerativeModel({
model: "gemini-1.5-flash"});

    const prompt = `
You are an expert startup pitch deck generator.

Return ONLY valid JSON (no markdown, no explanation).

Input:
Startup Name: ${input.startupName || ""}
Industry: ${input.industry || ""}
Problem: ${input.problem || ""}
Target Users: ${input.targetUsers || ""}
Solution: ${input.solution || ""}
Features: ${input.features || ""}
Market: ${input.market || ""}
Business Model: ${input.businessModel || ""}
Pricing: ${input.pricing || ""}
Traction: ${input.traction || ""}
Competitors: ${input.competitors || ""}
Advantages: ${input.advantages || ""}
Vision: ${input.vision || ""}

Format:
{
  "tagline": "short punch line",
  "niche": "",
  "category": "",
  "theme": "modern",
  "colorPalette": "blue",
  "iconStyle": "gradient",
  "slides": [
    {
      "title": "Problem",
      "bullets": ["point 1", "point 2"]
    },
    {
      "title": "Solution",
      "bullets": ["point 1", "point 2"]
    },
    {
      "title": "Market",
      "bullets": ["point 1", "point 2"]
    },
    {
      "title": "Business Model",
      "bullets": ["point 1", "point 2"]
    },
    {
      "title": "Vision",
      "bullets": ["point 1", "point 2"]
    }
  ]
}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log("🔥 RAW GEMINI OUTPUT:\n", text);

    // ✅ SAFE JSON parsing (prevents crash)
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      console.error("❌ JSON parse failed, using fallback");

      parsed = {
        tagline: "AI-powered startup solution",
        niche: "",
        category: "",
        theme: "modern",
        colorPalette: "blue",
        iconStyle: "gradient",
        slides: [
          {
            title: "Problem",
            bullets: ["Problem not structured properly"]
          },
          {
            title: "Solution",
            bullets: ["AI-based solution applied"]
          },
          {
            title: "Market",
            bullets: ["Large growing market opportunity"]
          },
          {
            title: "Business Model",
            bullets: ["Subscription + SaaS model"]
          },
          {
            title: "Vision",
            bullets: ["Scale globally with AI innovation"]
          }
        ]
      };
    }

    return parsed;
  } catch (error) {
    console.error("🔥 Gemini Function Error:", error.message);

    return {
      tagline: "Fallback startup idea",
      slides: []
    };
  }
}

module.exports = { generatePitchDeck };