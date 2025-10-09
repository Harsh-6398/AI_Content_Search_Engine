const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fetch = require('node-fetch');
const googleTrends = require('google-trends-api'); // <-- Import the new package

const router = express.Router();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-1.0-pro"
});

// --- Helper Functions ---
function dayKeys(days = 7) {
  const keys = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    keys.push(`${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`);
  }
  return keys;
}

function sparkFromDates(dates) {
  const keys = dayKeys(7);
  const counts = Object.fromEntries(keys.map((k) => [k, 0]));
  for (const ts of dates) {
    const d = new Date(ts * 1000);
    const key = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    if (key in counts) counts[key]++;
  }
  return keys.map((k, idx) => ({ t: `D-${6 - idx}`, v: counts[k] }));
}

async function fetchReddit(topic) {
  const url = `https://www.reddit.com/search.json?q=${encodeURIComponent(topic)}&sort=new&limit=25`;
  const res = await fetch(url, { headers: { "User-Agent": "v0-content-strategy" } });
  if (!res.ok) return [];
  const json = await res.json();
  const posts = (json?.data?.children ?? []).map((c) => c.data);
  const dates = posts.map((p) => p.created_utc);
  const sparkline = sparkFromDates(dates);
  return posts.slice(0, 5).map((p) => ({ keyword: p.title?.slice(0, 120) || topic, platform: "reddit", score: Math.max(1, Math.round((p.ups ?? p.score ?? 1) + (p.num_comments ?? 0) * 0.5)), sentiment: "neutral", sparkline }));
}

async function fetchYouTube(topic) {
  const url = `https://yewtu.be/api/v1/search?q=${encodeURIComponent(topic)}&type=video`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const items = await res.json();
  const dates = items.map((i) => (i.published ? Math.floor(i.published) : Math.floor(Date.now() / 1000)));
  const sparkline = sparkFromDates(dates);
  return items.slice(0, 5).map((v) => ({ keyword: v.title?.slice(0, 120) || topic, platform: "youtube", score: Math.max(1, Math.round((v.viewCount ?? 0) / 1000)), sentiment: "neutral", sparkline }));
}

// --- NEW: Google Trends Function ---
async function fetchGoogleTrends(topic) {
  try {
    const results = await googleTrends.relatedTopics({
      keyword: topic,
      startTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Last 7 days
      geo: 'IN', // Geolocation for India
    });
    
    const related = JSON.parse(results).default.rankedList[1]?.rankedKeyword; // [1] is for "Rising" topics
    if (!related) return [];
    
    return related.slice(0, 5).map(item => ({
      keyword: item.topic.title,
      platform: "google",
      score: item.value, // Score from 0-100 representing rising interest
      sentiment: "neutral",
      sparkline: [] // Google Trends API doesn't provide a simple daily sparkline
    }));
  } catch (err) {
    console.error('Error fetching Google Trends:', err.message);
    return [];
  }
}


async function classifySentiments(items, topic) {
  if (items.length === 0) return items;
  const sample = items.map((i) => i.keyword).join("\n- ");
  const prompt = `Classify the following items as 'positive', 'neutral', or 'negative' towards the topic "${topic}". Return ONLY a valid JSON array of strings, one for each item in order. Example: ["positive", "neutral", "negative"]\n\nItems:\n- ${sample}`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const textResponse = response.text().trim();
    const jsonMatch = textResponse.match(/\[(.*?)\]/s);
    if (jsonMatch) {
      const sentiments = JSON.parse(jsonMatch[0]);
      return items.map((i, idx) => ({ ...i, sentiment: sentiments[idx] ?? i.sentiment }));
    }
    return items;
  } catch(e) {
    console.error("Gemini sentiment error:", e);
    return items;
  }
}


// --- Main Route Handler ---
router.get('/', async (req, res) => {
  const { topic = "general", platform = "all", sentiment: sentimentFilter = "any" } = req.query;
  
  const tasks = [];
  if (platform === "all" || platform === "reddit") tasks.push(fetchReddit(topic));
  if (platform === "all" || platform === "youtube") tasks.push(fetchYouTube(topic));
  if (platform === "all" || platform === "google") tasks.push(fetchGoogleTrends(topic)); // <-- Add new task
  
  const resultsNested = await Promise.allSettled(tasks);
  let items = resultsNested
    .flatMap((r) => (r.status === "fulfilled" ? r.value : []))
    .sort((a, b) => b.score - a.score);

  const finalItems = await classifySentiments(items, topic);

  if (sentimentFilter !== "any") {
    items = finalItems.filter((i) => i.sentiment === sentimentFilter);
  }

  return res.json({ items: finalItems.slice(0, 15) });
});

module.exports = router;