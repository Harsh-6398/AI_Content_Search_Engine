const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fetch = require('node-fetch');

const router = express.Router();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-1.0-pro",
  generationConfig: { responseMimeType: "application/json" }
});

async function research(topic) {
  async function get(u) { try { const r = await fetch(u); return r.ok ? await r.json() : null; } catch { return null; } }
  const reddit = await get(`https://www.reddit.com/search.json?q=${encodeURIComponent(topic)}&sort=new&limit=10`);
  const redditTitles = (reddit?.data?.children ?? []).map((c) => c.data?.title).filter(Boolean);
  const ytv = await get(`https://yewtu.be/api/v1/search?q=${encodeURIComponent(topic)}&type=video`);
  const ytTitles = (ytv ?? []).map((v) => v.title).filter(Boolean);
  const titles = [...redditTitles, ...ytTitles].slice(0, 30);

  const prompt = `
    Synthesize trends from the given titles into a JSON object with keys: "subtopics" (array), "hookPatterns" (array), "effectiveFormats" (array).
    Titles: ${titles.join(", ")}
  `;
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return JSON.parse(response.text());
  } catch {
    return { subtopics: [], hookPatterns: ["Checklist"], effectiveFormats: ["Reels"] };
  }
}

router.post('/', async (req, res) => {
  const { audience, focus, goal, platforms } = req.body;
  const topic = `${focus} for ${audience}`;
  const findings = await research(topic);

  const prompt = `
    Act as an elite content strategist. Create a content plan and respond with ONLY a valid JSON object with these exact keys: "summary", "blogTitle", "formats", "postFrequency", "bestTimes", "calendar" (an array of 30 short, specific ideas).
    - Audience: ${audience}
    - Focus: ${focus}
    - Goal: ${goal}
    - Platforms: ${platforms.join(", ")}
    - Research Findings: ${JSON.stringify(findings)}
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const finalStrategy = JSON.parse(response.text());
    return res.json(finalStrategy);
  } catch (e) {
    console.error("Gemini strategy generation error:", e)
    return res.status(500).json({ error: "Failed to generate strategy." });
  }
});

module.exports = router;