// --- FIXED analyzeController.js ---

const { analyzeContent } = require('../services/aiService');
const { fetchYouTube, fetchReddit } = require('../services/dataFetcherService');

function stripHtml(html) {
  return html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/gi, ' ')
             .replace(/\s+/g, ' ')
             .trim();
}

exports.analyzeUrlOrContent = async (req, res) => {
  const { url, content: bodyContent } = req.body;
  let content = (bodyContent || '').trim();

  try {
    // --- Validate input ---
    if (!content && !url) {
      return res.status(400).json({ error: 'Please provide either a URL or content to analyze' });
    }

    // --- If URL provided, fetch and extract text ---
    if (url) {
      try {
        console.log('Fetching content from URL:', url);
        const fetchRes = await fetch(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
          },
          timeout: 10000
        });
        
        if (fetchRes.ok) {
          const html = await fetchRes.text();
          const extracted = stripHtml(html).slice(0, 8000);
          if (extracted.length > 100) {
            content += '\n\n' + extracted;
            console.log(`Extracted ${extracted.length} characters from URL`);
          }
        } else {
          console.warn(`Failed to fetch URL: ${fetchRes.status}`);
        }
      } catch (err) {
        console.error('Error fetching URL:', err.message);
        // Continue with analysis even if URL fetch fails
      }
    }

    // --- If URL contains YouTube or Reddit, fetch platform-specific content ---
    let platformContent = [];
    if (url) {
      if (url.includes('youtube.com') || url.includes('youtu.be')) {
        console.log('Detected YouTube URL, fetching data...');
        platformContent = await fetchYouTube(url);
        if (platformContent.length > 0) {
          content += '\n\nRelated YouTube content:\n' + 
                     platformContent.map(p => p.keyword).slice(0, 10).join('\n');
        }
      } else if (url.includes('reddit.com')) {
        console.log('Detected Reddit URL, fetching data...');
        platformContent = await fetchReddit(url);
        if (platformContent.length > 0) {
          content += '\n\nRelated Reddit content:\n' + 
                     platformContent.map(p => p.keyword).slice(0, 10).join('\n');
        }
      }
    }

    // --- Final validation ---
    if (!content || content.length < 50) {
      return res.status(400).json({ 
        error: 'Not enough content to analyze. Please provide more text or a different URL.' 
      });
    }

    console.log(`Analyzing ${content.length} characters of content...`);

    // --- Analyze content using AI ---
    const analysis = await analyzeContent(content);
    
    // --- Validate analysis response ---
    if (!analysis || typeof analysis !== 'object') {
      throw new Error('Invalid analysis response from AI service');
    }

    res.json({ 
      analysis, 
      platformContent: platformContent.slice(0, 10),
      contentLength: content.length
    });

  } catch (error) {
    console.error('Analysis controller error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze content. Please try again.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// --- END OF FIXED analyzeController.js ---