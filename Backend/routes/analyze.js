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

function stripHtml(html) {
  return html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/gi, " ").replace(/\s+/g, " ").trim();
}

router.post('/', async (req, res) => {
  const { url, content: bodyContent } = req.body;
  let content = (bodyContent || "").trim();

  if (url) {
    try {
      const fetchRes = await fetch(url);
      if (fetchRes.ok) {
        const html = await fetchRes.text();
        const extracted = stripHtml(html);
        if (extracted.length > 200) {
          content = `${content ? content + "\n\n" : ""}${extracted.slice(0, 8000)}`;
        }
      }
    } catch (error) {
      console.error("Error fetching URL:", error);
    }
  }

  try {
    const prompt = `
      Analyze the following content and return a single JSON object with these exact keys: "summary", "tones" (array of strings), "format" (string), "bestTimes" (array of strings), "avgDuration" (string), "engagementTriggers" (array of strings), "hookStyles" (array of strings).

      Content:
      ${content || "No content provided."}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const jsonData = JSON.parse(response.text());
    
    return res.json(jsonData);
  } catch (error) {
    console.error("Gemini API error:", error);
    const fallback = { summary: "Could not analyze content.", tones: [], format: "N/A", bestTimes: [], avgDuration: "N/A", engagementTriggers: [], hookStyles: [] };
    return res.status(500).json(fallback);
  }
});

module.exports = router;