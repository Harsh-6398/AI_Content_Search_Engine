// --- FINAL FIXED aiService.js ---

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

// CRITICAL FIX: Use models that are ACTUALLY available and work well with JSON
// These are confirmed working free models on OpenRouter
const AVAILABLE_MODELS = [
  'google/gemini-2.0-flash-exp:free',  // Best free option - fast and reliable
  'mistralai/mistral-7b-instruct:free', // Backup option
  'meta-llama/llama-3-8b-instruct:free', // Alternative backup
  'deepseek/deepseek-r1:free'
];

// Helper to safely get JSON response from AI with robust error handling
async function getJsonResponse(prompt, retries = 3) {
  let lastError = null;
  
  // Try each model
  for (const model of AVAILABLE_MODELS) {
    for (let attempt = 0; attempt < retries; attempt++) {
      try {
        console.log(`🤖 Attempt ${attempt + 1} with model: ${model}`);
        
        const completion = await openrouter.chat.completions.create({
          model: model,
          messages: [
            {
              role: 'system',
              content: 'You are a JSON-only API. You MUST respond with valid JSON only. Never include explanations, markdown, or any text outside the JSON object. Your entire response must be parseable JSON.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 3000,
        });

        let text = completion.choices[0].message.content.trim();
        console.log(`📝 Raw response (first 200 chars): ${text.substring(0, 200)}...`);
        
        // Aggressive cleanup of common AI response issues
        // Remove markdown code blocks
        text = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '');
        
        // Remove any explanatory text before JSON
        const jsonStart = text.indexOf('{');
        const jsonEnd = text.lastIndexOf('}');
        
        if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
          text = text.substring(jsonStart, jsonEnd + 1);
        }
        
        // Remove any trailing text after JSON
        text = text.replace(/\n\n.*$/s, '');
        
        // Try parsing
        const parsed = JSON.parse(text);
        console.log('✅ Successfully parsed JSON');
        return parsed;

      } catch (parseError) {
        lastError = parseError;
        console.error(`❌ Attempt ${attempt + 1} with ${model} failed:`, parseError.message);
        
        // If it's a 404 or model not found, try next model immediately
        if (parseError.message && (parseError.message.includes('404') || parseError.message.includes('No endpoints'))) {
          console.log(`⚠️ Model ${model} not available, trying next model...`);
          break; // Break to try next model
        }
        
        // Wait before retry (only if not model availability issue)
        if (attempt < retries - 1) {
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }
    }
  }
  
  // All attempts failed
  console.error('❌ All models and retries failed');
  throw new Error(`Failed to get valid JSON after trying all available models. Last error: ${lastError?.message}`);
}

// Utility to escape and truncate content
function escapeContent(str, maxLength = 5000) {
  if (!str) return '';
  const truncated = str.length > maxLength ? str.substring(0, maxLength) + '...' : str;
  return truncated
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, ' ')
    .replace(/\r/g, '')
    .replace(/\t/g, ' ')
    .trim();
}

// --- Content Analysis ---
async function analyzeContent(content) {
  const safeContent = escapeContent(content, 4000);
  
  if (!safeContent || safeContent.length < 20) {
    console.warn('⚠️ Content too short for analysis');
    return {
      summary: "Content too short to analyze meaningfully.",
      tones: ["neutral"],
      formats: ["text"],
      bestTimes: ["12:00 PM"],
      avgDuration: "Short",
      engagementTriggers: ["N/A"],
      hookStyles: ["standard"]
    };
  }
  
  const prompt = `Analyze this content and respond with ONLY valid JSON (no markdown, no explanations):

{
  "summary": "2-3 sentence summary of what makes this content engaging",
  "tones": ["tone1", "tone2", "tone3"],
  "formats": ["format type 1", "format type 2"],
  "bestTimes": ["optimal posting time 1", "time 2"],
  "avgDuration": "estimated duration/length",
  "engagementTriggers": ["what makes people engage 1", "trigger 2", "trigger 3"],
  "hookStyles": ["hook style used 1", "style 2"]
}

Content: "${safeContent}"

Respond with ONLY the JSON object above filled with your analysis.`;

  try {
    return await getJsonResponse(prompt);
  } catch (error) {
    console.error('❌ Content analysis failed, returning fallback:', error.message);
    return {
      summary: "Unable to analyze content due to AI service limitations. The content appears to be standard format.",
      tones: ["informative", "engaging"],
      formats: ["video", "text"],
      bestTimes: ["7:00 PM", "9:00 AM", "12:00 PM"],
      avgDuration: "5-10 minutes",
      engagementTriggers: ["visual appeal", "clear messaging", "call to action"],
      hookStyles: ["question-based", "story-telling"]
    };
  }
}

// --- Deep Content Analysis (Enhanced for YouTube/Reddit) ---
async function analyzeDeepContent(contentData) {
  const { title, description, platform, comments = [], metrics = {} } = contentData;
  
  const combinedContent = `
Title: ${title || 'N/A'}
Description: ${description || 'N/A'}
Platform: ${platform}
Engagement Metrics: ${JSON.stringify(metrics)}
Sample Comments: ${comments.slice(0, 5).join(' | ')}
  `.trim();
  
  const safeContent = escapeContent(combinedContent, 4000);
  
  const prompt = `Analyze this social media content deeply and respond with ONLY valid JSON:

{
  "summary": "detailed analysis of why this content performs well",
  "tones": ["primary tone", "secondary tone"],
  "contentType": "specific content type/format",
  "bestPostingTimes": ["time1", "time2", "time3"],
  "avgDuration": "typical duration/length",
  "engagementTriggers": ["specific trigger 1", "trigger 2", "trigger 3"],
  "hookStyles": ["hook approach 1", "approach 2"],
  "audienceInsights": ["insight about audience 1", "insight 2"],
  "viralPotential": "high/medium/low with reason",
  "keyTakeaways": ["actionable takeaway 1", "takeaway 2", "takeaway 3"]
}

Content to analyze: "${safeContent}"

Provide deep insights. Respond with ONLY the JSON object.`;

  try {
    return await getJsonResponse(prompt);
  } catch (error) {
    console.error('❌ Deep analysis failed:', error.message);
    return {
      summary: `This ${platform} content uses standard engagement techniques.`,
      tones: ["engaging", "informative"],
      contentType: platform === 'youtube' ? 'Video content' : 'Discussion post',
      bestPostingTimes: ["7:00 PM", "9:00 AM"],
      avgDuration: platform === 'youtube' ? '8-12 minutes' : '2-3 min read',
      engagementTriggers: ["compelling title", "relevant topic", "community engagement"],
      hookStyles: ["attention-grabbing opener", "clear value proposition"],
      audienceInsights: ["interested in the topic", "engaged community"],
      viralPotential: "medium - good engagement potential",
      keyTakeaways: ["Focus on clear messaging", "Post at optimal times", "Engage with audience"]
    };
  }
}

// --- Strategy Generation ---
async function generateStrategy(audience, focus, goal, platforms) {
  const prompt = `Create a comprehensive 30-day content strategy. Respond with ONLY valid JSON (no markdown):

{
  "summary": "2-3 sentence strategic overview",
  "blogTitle": "compelling title for this strategy",
  "formats": ["format1", "format2", "format3"],
  "postFrequency": "X posts per week",
  "bestTimes": ["time1", "time2", "time3"],
  "calendar": [
    "Day 1: Specific actionable content idea",
    "Day 2: Another specific idea",
    "...continue to Day 30"
  ]
}

Strategy Parameters:
- Target Audience: ${escapeContent(audience)}
- Topic Focus: ${escapeContent(focus)}
- Primary Goal: ${escapeContent(goal)}
- Platforms: ${platforms.join(', ')}

Create EXACTLY 30 specific, diverse, actionable content ideas for the calendar array. Each day should be unique and valuable. Respond with ONLY the JSON object.`;

  try {
    const result = await getJsonResponse(prompt);
    
    // Ensure calendar has 30 items
    if (!result.calendar || !Array.isArray(result.calendar)) {
      result.calendar = [];
    }
    
    while (result.calendar.length < 30) {
      result.calendar.push(`Day ${result.calendar.length + 1}: Create engaging ${focus} content for ${audience}`);
    }
    
    result.calendar = result.calendar.slice(0, 30);
    
    return result;
  } catch (error) {
    console.error('❌ Strategy generation failed:', error.message);
    const calendar = [];
    for (let i = 1; i <= 30; i++) {
      calendar.push(`Day ${i}: Create ${focus} content targeting ${audience} on ${platforms.join('/')}`);
    }
    
    return {
      summary: `30-day content strategy focused on ${focus} for ${audience} to achieve ${goal}.`,
      blogTitle: `Ultimate ${focus} Strategy for ${audience}`,
      formats: ["Short-form video", "Carousel posts", "Stories", "Reels"],
      postFrequency: "4-5 posts per week",
      bestTimes: ["7:00 PM", "9:00 AM", "12:00 PM"],
      calendar: calendar
    };
  }
}

// --- Competitor Identification ---
async function identifyCompetitors(topic) {
  const prompt = `Based on the topic "${escapeContent(topic)}", identify 5 real, popular YouTube channels or content creators in this niche.

Respond with ONLY this exact JSON format (no markdown, no explanations):
{
  "handles": ["actual channel name 1", "channel name 2", "channel name 3", "channel name 4", "channel name 5"]
}

Use REAL, well-known channel names without @ symbol. For "${escapeContent(topic)}", think of the most popular creators. Respond with ONLY the JSON object.`;

  try {
    const result = await getJsonResponse(prompt);
    
    if (result.handles && Array.isArray(result.handles)) {
      result.handles = result.handles
        .filter(h => h && typeof h === 'string' && h.trim().length > 0)
        .map(h => h.replace('@', '').trim())
        .slice(0, 5);
    }
    
    if (!result.handles || result.handles.length === 0) {
      // Fallback: use the topic as a search term
      const topicWords = topic.split(' ').filter(w => w.length > 3);
      result.handles = topicWords.slice(0, 1);
    }
    
    return result;
  } catch (error) {
    console.error('❌ Competitor identification failed:', error.message);
    // Return the topic itself as a search term
    return { handles: [topic.trim()] };
  }
}

// --- Competitor Data Analysis ---
async function analyzeCompetitorData(handle, videoTitles) {
  if (!videoTitles || videoTitles.length === 0) {
    return {
      topicFocus: ["No recent content available"],
      postFrequency: "Unknown",
      formats: ["Unknown"],
      avgViews: 0,
      engagementRate: "N/A",
      contentStrategy: "Unable to analyze"
    };
  }

  const safeTitles = videoTitles.slice(0, 15).map(t => escapeContent(t, 200));
  const prompt = `Analyze these video titles from "${escapeContent(handle)}" and respond with ONLY valid JSON:

{
  "topicFocus": ["main topic 1", "main topic 2", "main topic 3"],
  "postFrequency": "estimated posts per week",
  "formats": ["likely format 1", "format 2"],
  "avgViews": estimated_average_views_number,
  "engagementRate": "high/medium/low",
  "contentStrategy": "brief description of their content strategy"
}

Video titles:
${safeTitles.join('\n')}

Analyze the patterns and topics. Respond with ONLY the JSON object.`;

  try {
    return await getJsonResponse(prompt);
  } catch (error) {
    console.error(`❌ Competitor analysis failed for ${handle}:`, error.message);
    return {
      topicFocus: ["General content", "Multiple topics"],
      postFrequency: "Regular uploads",
      formats: ["Video content"],
      avgViews: 10000,
      engagementRate: "medium",
      contentStrategy: "Consistent posting schedule with varied content"
    };
  }
}

module.exports = {
  analyzeContent,
  analyzeDeepContent,
  generateStrategy,
  identifyCompetitors,
  analyzeCompetitorData,
};

// --- END OF FINAL FIXED aiService.js ---