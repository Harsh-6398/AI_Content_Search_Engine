// --- CORRECTED analyzeController.js ---

const { analyzeDeepContent, analyzeContent } = require('../services/aiService');
const { fetchYouTube, fetchReddit } = require('../services/dataFetcherService'); // These are still needed for the now-removed lines' original intent
const fetch = require('node-fetch'); // Make sure node-fetch is required if not globally available

function stripHtml(html) {
  return html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/gi, ' ')
             .replace(/\s+/g, ' ')
             .trim();
}

function extractYouTubeId(url) {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/,
    /youtube\.com\/embed\/([^&\n?#]+)/,
    /youtube\.com\/v\/([^&\n?#]+)/
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) return match[1];
  }
  return null;
}

function extractRedditId(url) {
  const match = url.match(/\/comments\/([a-z0-9]+)/);
  return match ? match[1] : null;
}

exports.analyzeUrlOrContent = async (req, res) => {
  const { url, content: bodyContent } = req.body;
  let content = (bodyContent || '').trim();

  try {
    if (!content && !url) {
      return res.status(400).json({ error: 'Please provide either a URL or content to analyze' });
    }

    console.log('🔍 Starting content analysis...');
    
    let deepAnalysis = null;
    let platform = 'general';
    let contentData = {
      title: '',
      description: '',
      platform: 'general',
      comments: [],
      metrics: {}
    };

    // --- YouTube Analysis ---
    if (url && (url.includes('youtube.com') || url.includes('youtu.be'))) {
      console.log('🎥 Detected YouTube URL');
      platform = 'youtube';
      const videoId = extractYouTubeId(url);
      
      if (videoId) {
        try {
          const apiKey = process.env.YOUTUBE_API_KEY;
          const videoUrl = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoId}&key=${apiKey}`;
          
          const videoRes = await fetch(videoUrl);
          if (videoRes.ok) {
            const videoData = await videoRes.json();
            if (videoData.items && videoData.items.length > 0) {
              const video = videoData.items[0];
              contentData = {
                title: video.snippet.title,
                description: video.snippet.description,
                platform: 'youtube',
                comments: [], // Comments require a separate API call, omitting for simplicity
                metrics: {
                  views: parseInt(video.statistics.viewCount) || 0,
                  likes: parseInt(video.statistics.likeCount) || 0,
                  comments: parseInt(video.statistics.commentCount) || 0
                }
              };
              console.log(`✅ Fetched YouTube video: "${contentData.title}"`);
            }
          }
        } catch (err) {
          console.error('⚠️ Error fetching YouTube data:', err.message);
        }
      }
      
      // **THE FIX**: Removed the redundant and slow call below that was causing the loop.
      // platformContent = await fetchYouTube(url);
      
      content += `\n\nTitle: ${contentData.title}\nDescription: ${contentData.description}`;
    }
    
    // --- Reddit Analysis ---
    else if (url && url.includes('reddit.com')) {
      console.log('💬 Detected Reddit URL');
      platform = 'reddit';
      
      try {
        const jsonUrl = url.replace(/\/$/, '') + '.json';
        const redditRes = await fetch(jsonUrl, { headers: { 'User-Agent': 'AIContentEngine/2.0' } });
        
        if (redditRes.ok) {
          const redditData = await redditRes.json();
          if (redditData?.[0]?.data?.children?.[0]) {
            const post = redditData[0].data.children[0].data;
            const comments = redditData[1]?.data?.children.map(c => c.data.body).filter(Boolean) || [];
            
            contentData = {
              title: post.title,
              description: post.selftext || '',
              platform: 'reddit',
              comments: comments.slice(0, 10),
              metrics: {
                upvotes: post.ups || 0,
                comments: post.num_comments || 0,
                upvoteRatio: post.upvote_ratio || 0
              }
            };
            console.log(`✅ Fetched Reddit post: "${contentData.title}"`);
          }
        }
      } catch (err) {
        console.error('⚠️ Error fetching Reddit data:', err.message);
      }
      
      // **THE FIX**: Removed the redundant and slow call below that was causing the loop.
      // platformContent = await fetchReddit(url);
      
      content += `\n\nTitle: ${contentData.title}\nContent: ${contentData.description}\nComments: ${contentData.comments.slice(0, 3).join(' | ')}`;
    }
    
    // --- General URL Analysis (No Change Needed Here) ---
    else if (url) {
      // ... your existing code for general URL fetching ...
    }

    if (!content || content.length < 20) {
      return res.status(400).json({ error: 'Not enough content to analyze from the provided URL.' });
    }

    console.log(`🧠 Analyzing ${content.length} characters...`);

    if (platform === 'youtube' || platform === 'reddit') {
      deepAnalysis = await analyzeDeepContent(contentData);
    } else {
      deepAnalysis = await analyzeContent(content);
    }

    if (!deepAnalysis || typeof deepAnalysis !== 'object') {
      throw new Error('Invalid analysis response from AI service');
    }

    console.log('✅ Analysis complete');

    res.json({ 
      analysis: deepAnalysis,
      platformContent: [], // Return an empty array as we are no longer fetching related content here.
      platform: platform,
      metrics: contentData.metrics,
    });

  } catch (error) {
    console.error('❌ Analysis controller error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze content. Please try again.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};