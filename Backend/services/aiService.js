// --- CORRECTED aiService.js with single 'escapeContent' and Stricter Prompts ---

const fetch = require('node-fetch');

const OLLAMA_ENDPOINT = 'http://localhost:11434/api/generate';
const OLLAMA_MODEL = 'phi'; // Using the 'phi' model as planned

/**
 * A single, unified helper function to safely escape and truncate content for JSON prompts.
 * @param {string} content The string to escape.
 * @param {number} maxLength The maximum length of the string.
 * @returns {string} The escaped and truncated string.
 */
function escapeContent(content, maxLength = 4000) {
  if (!content) return '';
  const truncated = content.length > maxLength ? content.substring(0, maxLength) + '...' : content;
  return truncated
    .replace(/"/g, '\\"') // Escape double quotes
    .replace(/\n/g, ' ')  // Replace newlines with spaces
    .replace(/\r/g, '')
    .replace(/\t/g, ' ')
    .trim();
}

/**
 * Main function to get a JSON response from the local Ollama model.
 */
async function getJsonResponse(prompt) {
  try {
    console.log(`🤖 Sending prompt to local Ollama model: ${OLLAMA_MODEL}`);

    const response = await fetch(OLLAMA_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        prompt: prompt,
        format: 'json',
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama server returned an error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return JSON.parse(data.response);

  } catch (error) {
    console.error('❌ Ollama communication failed:', error.message);
    if (error.code === 'ECONNREFUSED') {
      throw new Error('Could not connect to Ollama server at http://localhost:11434. Is the Ollama application running?');
    }
    throw error;
  }
}

// --- Content Analysis ---
async function analyzeContent(content) {
  const safeContent = escapeContent(content);
  
  const prompt = `Analyze the following content.

Respond in ONLY this exact JSON format. Be extremely careful to escape any double quotes within JSON string values using a backslash (e.g., "key": "value with \\"quote\\"").
{
  "summary": "A brief summary of the content's main points.",
  "keyTakeaways": ["Actionable takeaway 1", "Actionable takeaway 2", "Actionable takeaway 3"],
  "tones": ["Tone 1", "Tone 2", "Tone 3"],
  "engagementTriggers": ["Trigger 1 (e.g., Controversial question)", "Trigger 2", "Trigger 3"]
}
    
Content to analyze:
"${safeContent}"`;

  try {
    return await getJsonResponse(prompt);
  } catch (error) {
    console.error('❌ Content analysis failed:', error.message);
    throw new Error('AI service failed to analyze the content.');
  }
}

// --- Deep Content Analysis (Enhanced for YouTube/Reddit) ---
async function analyzeDeepContent(contentData) {
  const { title, description, platform, comments = [], metrics = {} } = contentData;
  
  const combinedContent = `Title: ${title || 'N/A'}\nDescription: ${description || 'N/A'}\nPlatform: ${platform}\nEngagement Metrics: ${JSON.stringify(metrics)}\nSample Comments: ${comments.slice(0, 5).join(' | ')}`.trim();
  
  const prompt = `Analyze this social media content deeply.

Respond with ONLY this exact JSON format. Be extremely careful to escape any double quotes within JSON string values using a backslash (e.g., "key": "value with \\"quote\\"").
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

Content to analyze: "${escapeContent(combinedContent)}"`;

  try {
    return await getJsonResponse(prompt);
  } catch (error) {
    console.error('❌ Deep analysis failed:', error.message);
    // Return a fallback object on failure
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
  const prompt = `Create a content strategy about "${escapeContent(focus)}" for a "${escapeContent(audience)}" audience with the goal to "${escapeContent(goal)}" on these platforms: ${platforms.join(', ')}.

Respond with ONLY this exact JSON format. Be extremely careful to escape any double quotes within JSON string values using a backslash (e.g., "key": "value with \\"quote\\"").
{
  "summary": "A brief, engaging summary of the strategy.",
  "blogTitle": "A catchy blog title for this strategy plan.",
  "formats": ["Recommended format 1", "Format 2", "Format 3"],
  "postFrequency": "Recommended posts per week",
  "bestTimes": ["Time 1", "Time 2", "Time 3"],
  "calendar": [
    { "title": "Day 1-3 Idea Title", "description": "Description of the content for days 1-3." },
    { "title": "Day 4-6 Idea Title", "description": "Description of the content for days 4-6." },
    { "title": "Day 7-9 Idea Title", "description": "Description of the content for days 7-9." }
  ]
}`;

  try {
    return await getJsonResponse(prompt);
  } catch (error) {
    console.error('❌ Strategy generation failed:', error.message);
    throw new Error('AI service failed to generate the strategy.');
  }
}

// --- Competitor Identification ---
async function identifyCompetitors(topic) {
  const prompt = `Based on the topic "${escapeContent(topic)}", identify 5 real, popular YouTube channels in this niche.

Respond with ONLY this exact JSON format. Be extremely careful to escape any double quotes within JSON string values using a backslash (e.g., "key": "value with \\"quote\\"").
{
  "handles": ["actual channel name 1", "channel name 2", "channel name 3", "channel name 4", "channel name 5"]
}`;

  try {
    const result = await getJsonResponse(prompt);
    
    if (result.handles && Array.isArray(result.handles)) {
      result.handles = result.handles
        .filter(h => h && typeof h === 'string' && h.trim().length > 0)
        .map(h => h.replace('@', '').trim())
        .slice(0, 5);
    }
    
    if (!result.handles || result.handles.length === 0) {
      return { handles: [topic.trim()] }; // Fallback
    }
    
    return result;
  } catch (error) {
    console.error('❌ Competitor identification failed:', error.message);
    return { handles: [topic.trim()] }; // Fallback
  }
}

// --- Competitor Data Analysis ---
async function analyzeCompetitorData(handle, videoTitles) {
  const safeTitles = videoTitles.slice(0, 15).map(t => escapeContent(t, 200));
  const prompt = `Analyze these recent video titles from the YouTube channel "${escapeContent(handle)}".

Respond with ONLY this exact JSON format. Be extremely careful to escape any double quotes within JSON string values using a backslash (e.g., "key": "value with \\"quote\\"").
{
  "topicFocus": ["main topic 1", "main topic 2", "main topic 3"],
  "postFrequency": "estimated posts per week",
  "formats": ["likely format 1", "format 2"],
  "avgViews": 150000,
  "engagementRate": "high",
  "contentStrategy": "brief description of their content strategy"
}

Video titles to analyze:
${safeTitles.join('\n')}`;

  try {
    return await getJsonResponse(prompt);
  } catch (error) {
    console.error(`❌ Competitor analysis failed for ${handle}:`, error.message);
    // Return a default error structure
    return {
      topicFocus: ["Analysis Error"],
      postFrequency: "N/A",
      formats: ["N/A"],
      avgViews: 0,
      engagementRate: "N/A",
      contentStrategy: "Could not analyze competitor strategy due to an AI service error."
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