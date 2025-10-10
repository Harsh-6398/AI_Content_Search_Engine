const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: 'gemini-1.0-pro',
  generationConfig: { responseMimeType: 'application/json' },
});

async function analyzeContent(content) {
  const prompt = `Analyze the following content and return a single JSON object with these exact keys: "summary", "tones" (array of strings), "format" (string), "bestTimes" (array of strings), "avgDuration" (string), "engagementTriggers" (array of strings), "hookStyles" (array of strings). Content: ${content}`;
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return JSON.parse(response.text());
}

async function generateStrategy(audience, focus, goal, platforms) {
  const prompt = `Act as an elite content strategist. Create a content plan and respond with ONLY a valid JSON object with these keys: "summary", "blogTitle", "formats", "postFrequency", "bestTimes", "calendar" (an array of 30 short, specific ideas). Audience: ${audience}, Focus: ${focus}, Goal: ${goal}, Platforms: ${platforms.join(', ')}.`;
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return JSON.parse(response.text());
}

async function classifySentiments(items, topic) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.0-pro" }); // No JSON mode needed
  const sample = items.map(i => i.keyword).join('\n- ');
  const prompt = `Classify the following items as 'positive', 'neutral', or 'negative' towards the topic "${topic}". Return ONLY a valid JSON array of strings, one for each item in order. Example: ["positive", "neutral"]\n\nItems:\n- ${sample}`;
  const result = await model.generateContent(prompt);
  const response = await result.response;
  const textResponse = response.text().trim();
  const jsonMatch = textResponse.match(/\[(.*?)\]/s);
  return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
}

module.exports = { analyzeContent, generateStrategy, classifySentiments };