// --- ENHANCED analyzeController.js ---

const { analyzeDeepContent } = require('../services/aiService');
const { fetchYouTube, fetchReddit } = require('../services/dataFetcherService');

function stripHtml(html) {
  return html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/gi, ' ')
             .replace(/\s+/g, ' ')
             .trim();
}

// Extract YouTube video ID from URL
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

// Extract Reddit post ID from URL
function extractRedditId(url) {
  const match = url.match(/\/comments\/([a-z0-9]+)/);
  return match ? match[1] : null;
}

exports.analyzeUrlOrContent = async (req, res) => {
  const { url, content: bodyContent } = req.body;
  let content = (bodyContent || '').trim();

  try {
    // Validate input
    if (!content && !url) {
      return res.status(400).json({ error: 'Please provide either a URL or content to analyze' });
    }

    console.log('🔍 Starting content analysis...');
    
    let platformContent = [];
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
          // Fetch video details using YouTube API
          const apiKey = process.env.YOUTUBE_API_KEY;
          const videoUrl = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoId}&key=${apiKey}`;
          
          const videoRes = await fetch(videoUrl);
          if (videoRes.ok) {
            const videoData = await videoRes.json();
            if (videoData.items && videoData.items.length > 0) {
              const video = videoData.items[0];
              const snippet = video.snippet;
              const stats = video.statistics;
              
              contentData = {
                title: snippet.title,
                description: snippet.description,
                platform: 'youtube',
                comments: [],
                metrics: {
                  views: parseInt(stats.viewCount) || 0,
                  likes: parseInt(stats.likeCount) || 0,
                  comments: parseInt(stats.commentCount) || 0
                }
              };
              
              console.log(`✅ Fetched YouTube video: "${snippet.title}"`);
              console.log(`📊 Stats: ${stats.viewCount} views, ${stats.likeCount} likes`);
            }
          }
        } catch (err) {
          console.error('⚠️ Error fetching YouTube data:', err.message);
        }
      }
      
      // Also fetch related videos
      platformContent = await fetchYouTube(url);
      content += `\n\nTitle: ${contentData.title}\nDescription: ${contentData.description}`;
    }
    
    // --- Reddit Analysis ---
    else if (url && url.includes('reddit.com')) {
      console.log('💬 Detected Reddit URL');
      platform = 'reddit';
      
      try {
        // Fetch Reddit post details
        const jsonUrl = url.replace(/\/$/, '') + '.json';
        const redditRes = await fetch(jsonUrl, {
          headers: { 'User-Agent': 'AIContentEngine/2.0' }
        });
        
        if (redditRes.ok) {
          const redditData = await redditRes.json();
          if (redditData && redditData[0] && redditData[0].data && redditData[0].data.children[0]) {
            const post = redditData[0].data.children[0].data;
            
            // Extract comments
            const comments = [];
            if (redditData[1] && redditData[1].data && redditData[1].data.children) {
              redditData[1].data.children.forEach(comment => {
                if (comment.data && comment.data.body && comment.data.body !== '[deleted]') {
                  comments.push(comment.data.body);
                }
              });
            }
            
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
            
            console.log(`✅ Fetched Reddit post: "${post.title}"`);
            console.log(`📊 Stats: ${post.ups} upvotes, ${post.num_comments} comments`);
          }
        }
      } catch (err) {
        console.error('⚠️ Error fetching Reddit data:', err.message);
      }
      
      platformContent = await fetchReddit(url);
      content += `\n\nTitle: ${contentData.title}\nContent: ${contentData.description}\nComments: ${contentData.comments.slice(0, 3).join(' | ')}`;
    }
    
    // --- General URL ---
    else if (url) {
      console.log('🌐 Fetching general URL content');
      try {
        const fetchRes = await fetch(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
          },
          timeout: 10000
        });
        
        if (fetchRes.ok) {
          const html = await fetchRes.text();
          const extracted = stripHtml(html).slice(0, 6000);
          if (extracted.length > 100) {
            content += '\n\n' + extracted;
            console.log(`✅ Extracted ${extracted.length} characters from URL`);
          }
        }
      } catch (err) {
        console.error('⚠️ Error fetching URL:', err.message);
      }
    }

    // Final validation
    if (!content || content.length < 50) {
      return res.status(400).json({ 
        error: 'Not enough content to analyze. Please provide more text or a valid URL.' 
      });
    }

    console.log(`🧠 Analyzing ${content.length} characters with deep analysis...`);

    // Use deep analysis for YouTube/Reddit, regular analysis for others
    if (platform === 'youtube' || platform === 'reddit') {
      deepAnalysis = await analyzeDeepContent(contentData);
    } else {
      const { analyzeContent } = require('../services/aiService');
      deepAnalysis = await analyzeContent(content);
    }

    // Validate analysis response
    if (!deepAnalysis || typeof deepAnalysis !== 'object') {
      throw new Error('Invalid analysis response from AI service');
    }

    console.log('✅ Analysis complete');

    res.json({ 
      analysis: deepAnalysis,
      platformContent: platformContent.slice(0, 10),
      platform: platform,
      metrics: contentData.metrics,
      contentLength: content.length
    });

  } catch (error) {
    console.error('❌ Analysis controller error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze content. Please try again.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// --- END OF ENHANCED analyzeController.js ---