const express = require("express");
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");
const Anthropic = require("@anthropic-ai/sdk");
const Pitch = require("../models/Pitch");
const { protect } = require("../middleware/auth");

// ✅ Init AI services
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// 🤖 Test AI connection
async function testAIConnection() {
  try {
    console.log("🔑 Claude API Key exists:", !!process.env.ANTHROPIC_API_KEY);
    console.log("🔑 Gemini API Key exists:", !!process.env.GEMINI_API_KEY);

    // Try Claude first
    if (process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== 'your_anthropic_api_key_here') {
      try {
        const message = await anthropic.messages.create({
          model: "claude-3-haiku-20240307",
          max_tokens: 10,
          messages: [{ role: "user", content: "Hello" }],
        });
        console.log("✅ Claude connection successful");
        return "claude";
      } catch (claudeError) {
        console.log("❌ Claude failed:", claudeError.message);
      }
    }

    // Fallback to Gemini
    if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'AIzaSyCcuegvBZAeuDkuiYGjdRMCKRDphbRHKcc') {
      try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const result = await model.generateContent("Hello");
        console.log("✅ Gemini connection successful");
        return "gemini";
      } catch (geminiError) {
        console.log("❌ Gemini failed:", geminiError.message);
      }
    }

    // Fallback to mock response for testing
    console.log("⚠️ Using mock AI response for testing");
    return "mock";

  } catch (error) {
    console.error("❌ AI connection failed:", error.message);
    return "mock"; // Always fallback to mock
  }
}

// 🧠 Clean JSON helper
function cleanJSON(text) {
  return text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();
}

// 🚀 Generate Pitch (Protected Route)
router.post("/generate", protect, async (req, res) => {
  console.log("🔥 BACKEND HIT - GENERATE ROUTE");
  console.log("📦 Authenticated user:", req.userId);

  // 🧪 Test AI connection first
  const aiService = await testAIConnection();
  if (!aiService) {
    return res.status(500).json({
      success: false,
      message: "AI service unavailable",
      error: "No AI API keys configured or services unavailable"
    });
  }

  try {
    console.log("📥 BODY:", req.body);

    const { startupName, idea } = req.body;

    if (!idea) {
      return res.status(400).json({ message: "Idea is required" });
    }

    // ✅ Create initial pitch entry
    const pitch = await Pitch.create({
      userId: req.userId._id,
      startupName: startupName || "My Startup",
      inputData: { idea },
      status: "generating",
    });

    // 🧠 Prompt
    const prompt = `
You are a startup pitch generator. Generate a compelling pitch deck outline.

Startup Idea: ${idea}

Return ONLY valid JSON in this exact format:
{
  "tagline": "short catchy tagline",
  "slides": [
    {
      "title": "Problem",
      "bullets": ["bullet point 1", "bullet point 2"],
      "emoji": "🔥"
    },
    {
      "title": "Solution",
      "bullets": ["bullet point 1", "bullet point 2"],
      "emoji": "🚀"
    },
    {
      "title": "Market",
      "bullets": ["bullet point 1", "bullet point 2"],
      "emoji": "📊"
    },
    {
      "title": "Business Model",
      "bullets": ["bullet point 1", "bullet point 2"],
      "emoji": "💰"
    },
    {
      "title": "Vision",
      "bullets": ["bullet point 1", "bullet point 2"],
      "emoji": "🎯"
    }
  ]
}

Make it realistic and compelling for investors.`;

    // 🤖 AI call
    console.log(`🚀 STARTING ${aiService.toUpperCase()}...`);

    let text;
    if (aiService === "claude") {
      const message = await anthropic.messages.create({
        model: "claude-3-haiku-20240307",
        max_tokens: 2000,
        messages: [{ role: "user", content: prompt }],
      });
      text = message.content[0].text;
    } else if (aiService === "gemini") {
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      const result = await model.generateContent(prompt);
      const response = await result.response;
      text = response.text();
    } else {
      // Mock response for testing
      console.log("🎭 Using mock AI response");
      text = JSON.stringify({
        tagline: "AI-Powered Learning Revolution",
        slides: [
          {
            title: "Problem",
            bullets: ["Traditional learning is inefficient", "Students struggle with engagement", "High dropout rates in online courses"],
            emoji: "🔥"
          },
          {
            title: "Solution",
            bullets: ["Personalized AI learning paths", "Gamified experience with rewards", "Real-time progress tracking"],
            emoji: "🚀"
          },
          {
            title: "Market",
            bullets: ["$300B global education market", "Growing e-learning sector", "Increasing demand for personalized education"],
            emoji: "📊"
          },
          {
            title: "Business Model",
            bullets: ["Subscription-based SaaS model", "Enterprise licensing", "White-label solutions"],
            emoji: "💰"
          },
          {
            title: "Vision",
            bullets: ["Democratize quality education worldwide", "Make learning accessible and enjoyable", "Bridge the skills gap globally"],
            emoji: "🎯"
          }
        ]
      });
    }

    console.log(`🔥 RAW ${aiService.toUpperCase()} OUTPUT:\n`, text);

    let parsed;

    try {
      text = cleanJSON(text);
      parsed = JSON.parse(text);
    } catch (err) {
      console.error("❌ JSON PARSE FAILED, USING FALLBACK");

      // ✅ fallback (prevents crash)
      parsed = {
        tagline: "AI-powered startup",
        slides: [
          {
            title: "Problem",
            bullets: ["Users struggle with learning consistency"],
            emoji: "⚠️",
          },
          {
            title: "Solution",
            bullets: ["Gamified AI learning platform"],
            emoji: "🚀",
          },
          {
            title: "Market",
            bullets: ["Fast-growing EdTech market"],
            emoji: "📊",
          },
          {
            title: "Business Model",
            bullets: ["Freemium subscription model"],
            emoji: "💰",
          },
          {
            title: "Vision",
            bullets: ["Build global learning habit platform"],
            emoji: "🎯",
          },
        ],
      };
    }

    // ✅ Save result
    pitch.tagline = parsed.tagline || "Untitled";
    pitch.slides = parsed.slides || [];
    pitch.status = "completed";

    await pitch.save();

    return res.json({
      success: true,
      pitch,
      aiService: aiService,
      note: aiService === "mock" ? "Using demo content - configure AI API keys for real generation" : null
    });
  } catch (error) {
    console.error("🔥 SERVER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Pitch generation failed",
      error: error.message,
    });
  }
});

// 📜 Get history
router.get("/history", protect, async (req, res) => {
  try {
    console.log("📜 Fetching history for user:", req.userId._id);
    const pitches = await Pitch.find({ userId: req.userId._id }).sort({
      createdAt: -1,
    });

    res.json({ pitches });
  } catch (err) {
    console.error("History fetch error:", err);
    res.status(500).json({ message: "Failed to fetch history" });
  }
});

// 📊 Get stats
router.get("/stats", protect, async (req, res) => {
  try {
    const total = await Pitch.countDocuments({ userId: req.userId._id });
    const recent = await Pitch.find({ userId: req.userId._id })
      .select("startupName niche createdAt")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({ total, recent });
  } catch (err) {
    console.error("Stats fetch error:", err);
    res.status(500).json({ message: "Failed to fetch stats" });
  }
});

// 📜 Get a single pitch
router.get("/:id", protect, async (req, res) => {
  try {
    const pitch = await Pitch.findOne({
      _id: req.params.id,
      userId: req.userId._id,
    });

    if (!pitch) {
      return res.status(404).json({ message: "Pitch not found" });
    }

    res.json({ pitch });
  } catch (err) {
    console.error("Fetch pitch error:", err);
    res.status(500).json({ message: "Failed to fetch pitch" });
  }
});

// 🗑 Delete pitch
router.delete("/:id", protect, async (req, res) => {
  try {
    const pitch = await Pitch.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId._id,
    });

    if (!pitch) {
      return res.status(404).json({ message: "Pitch not found" });
    }

    res.json({ message: "Pitch deleted successfully." });
  } catch (err) {
    console.error("Delete pitch error:", err);
    res.status(500).json({ message: "Failed to delete pitch" });
  }
});

module.exports = router;