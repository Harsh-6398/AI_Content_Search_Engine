// --- FIXED aiService.js ---

const OpenAI = require('openai');

// Initialize OpenRouter client
const openrouter = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1',
  defaultHeaders: {
    'HTTP-Referer': 'http://localhost:3001',
    'X-Title': 'AI Content Strategy Engine',
  },
});

// Helper to safely get JSON response from AI with better error handling
async function getJsonResponse(prompt, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const completion = await openrouter.chat.completions.create({
        // FIXED: Using a more reliable model that supports JSON mode better
        model: 'meta-llama/llama-3.1-8b-instruct:free',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant that ALWAYS responds with valid JSON objects only. Never include explanations, markdown, or any text outside the JSON object.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      });

      let text = completion.choices[0].message.content.trim();
      
      // FIXED: Clean up common AI response issues
      // Remove markdown code blocks if present
      text = text.replace(/```json\s*/g, '').replace(/```\s*/g, '');
      
      // Remove any text before first { or after last }
      const firstBrace = text.indexOf('{');
      const lastBrace = text.lastIndexOf('}');
      
      if (firstBrace !== -1 && lastBrace !== -1) {
        text = text.substring(firstBrace, lastBrace + 1);
      }

      // Try parsing JSON
      const parsed = JSON.parse(text);
      return parsed;

    } catch (parseError) {
      console.error(`Attempt ${attempt + 1} - AI returned invalid JSON:`, parseError.message);
      
      if (attempt === retries) {
        console.error('Raw response:', completion?.choices?.[0]?.message?.content);
        throw new Error('AI failed to return valid JSON after multiple attempts.');
      }
      
      // Wait before retry
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
}

// Utility to escape content safely and truncate if too long
function escapeContent(str, maxLength = 6000) {
  if (!str) return '';
  const truncated = str.length > maxLength ? str.substring(0, maxLength) + '...' : str;
  return truncated.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

// --- Content Analysis ---
async function analyzeContent(content) {
  const safeContent = escapeContent(content);
  const prompt = `Analyze this content and respond with ONLY a valid JSON object with these exact keys:

{
  "summary": "brief summary in 1-2 sentences",
  "tones": ["tone1", "tone2"],
  "formats": ["format1", "format2"],
  "bestTimes": ["time1", "time2"],
  "avgDuration": "duration estimate",
  "engagementTriggers": ["trigger1", "trigger2"],
  "hookStyles": ["style1", "style2"]
}

Content to analyze: "${safeContent}"

Respond ONLY with the JSON object, no other text.`;

  try {
    return await getJsonResponse(prompt);
  } catch (error) {
    // Fallback response if AI fails
    console.error('Content analysis failed, returning fallback');
    return {
      summary: "Unable to analyze content at this time.",
      tones: ["neutral"],
      formats: ["unknown"],
      bestTimes: ["12:00 PM"],
      avgDuration: "N/A",
      engagementTriggers: ["N/A"],
      hookStyles: ["standard"]
    };
  }
}

// --- Strategy Generation ---
async function generateStrategy(audience, focus, goal, platforms) {
  const prompt = `Create a 30-day content strategy and respond with ONLY a valid JSON object:

{
  "summary": "2-3 sentence overview of the strategy",
  "blogTitle": "compelling blog post title about this strategy",
  "formats": ["format1", "format2", "format3"],
  "postFrequency": "X posts per week",
  "bestTimes": ["time1", "time2"],
  "calendar": ["Day 1: specific content idea", "Day 2: specific content idea", ... "Day 30: specific content idea"]
}

Strategy details:
- Target Audience: ${escapeContent(audience)}
- Topic Focus: ${escapeContent(focus)}
- Primary Goal: ${escapeContent(goal)}
- Platforms: ${platforms.join(', ')}

Create exactly 30 specific, actionable content ideas for the calendar array. Respond ONLY with the JSON object.`;

  try {
    const result = await getJsonResponse(prompt);
    
    // FIXED: Ensure calendar has exactly 30 items
    if (!result.calendar || result.calendar.length < 30) {
      console.warn('Calendar had less than 30 items, padding...');
      result.calendar = result.calendar || [];
      while (result.calendar.length < 30) {
        result.calendar.push(`Day ${result.calendar.length + 1}: Create engaging content about ${focus}`);
      }
    }
    
    return result;
  } catch (error) {
    console.error('Strategy generation failed, returning fallback');
    // Fallback response
    return {
      summary: `Content strategy focused on ${focus} for ${audience} with goal of ${goal}.`,
      blogTitle: `Ultimate ${focus} Guide for ${audience}`,
      formats: ["Short-form video", "Carousel posts", "Stories"],
      postFrequency: "3-4 posts per week",
      bestTimes: ["7:00 PM", "9:00 AM"],
      calendar: Array.from({ length: 30 }, (_, i) => 
        `Day ${i + 1}: Create content about ${focus} targeting ${audience}`
      )
    };
  }
}

// --- Competitor Identification ---
async function identifyCompetitors(topic) {
  const prompt = `Based on the topic "${escapeContent(topic)}", identify 3-5 popular YouTube channels or creators in this niche.

Respond with ONLY this JSON format:
{
  "handles": ["channel1", "channel2", "channel3", "channel4", "channel5"]
}

Use actual channel names/handles without @ symbol. Respond ONLY with the JSON object.`;

  try {
    const result = await getJsonResponse(prompt);
    
    // FIXED: Validate and clean handles
    if (result.handles && Array.isArray(result.handles)) {
      result.handles = result.handles
        .filter(h => h && typeof h === 'string')
        .map(h => h.replace('@', '').trim())
        .slice(0, 5);
    }
    
    if (!result.handles || result.handles.length === 0) {
      console.warn('No valid handles returned, using fallback');
      result.handles = [topic.replace(/\s+/g, '')];
    }
    
    return result;
  } catch (error) {
    console.error('Competitor identification failed');
    return { handles: [] };
  }
}

// --- Competitor Data Analysis ---
async function analyzeCompetitorData(handle, videoTitles) {
  if (!videoTitles || videoTitles.length === 0) {
    return {
      topicFocus: ["No data available"],
      postFrequency: "Unknown",
      formats: ["Unknown"]
    };
  }

  const safeTitles = videoTitles.slice(0, 20).map(t => escapeContent(t, 200));
  const prompt = `Analyze these video titles from "${escapeContent(handle)}" and respond with ONLY a valid JSON object:

{
  "topicFocus": ["main topic 1", "main topic 2"],
  "postFrequency": "estimated posts per week as text",
  "formats": ["likely format 1", "likely format 2"]
}

Video titles:
${safeTitles.join('\n')}

Respond ONLY with the JSON object.`;

  try {
    return await getJsonResponse(prompt);
  } catch (error) {
    console.error('Competitor analysis failed for', handle);
    return {
      topicFocus: ["General content"],
      postFrequency: "Regular",
      formats: ["Video content"]
    };
  }
}

module.exports = {
  analyzeContent,
  generateStrategy,
  identifyCompetitors,
  analyzeCompetitorData,
};

// --- END OF FIXED aiService.js ---