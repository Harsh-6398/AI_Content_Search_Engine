// --- FIXED competitorController.js ---

const { identifyCompetitors, analyzeCompetitorData } = require('../services/aiService');
const { fetchYouTube } = require('../services/dataFetcherService');

exports.getCompetitorData = async (req, res) => {
  const { topic } = req.query;
  
  // Validate input
  if (!topic || topic.trim().length === 0) {
    return res.status(400).json({ error: "Please provide a topic to search for competitors." });
  }

  try {
    console.log(`🔍 Starting competitor search for topic: "${topic}"`);
    
    // Step 1: Use AI to identify who the competitors are
    const { handles } = await identifyCompetitors(topic);
    
    if (!handles || handles.length === 0) {
      console.log('No competitors identified by AI');
      return res.json({ 
        competitors: [],
        message: 'No competitors found for this topic. Try a different search term.'
      });
    }
    
    console.log(`✅ AI identified ${handles.length} competitors:`, handles);

    // Step 2: For each competitor, fetch their data and analyze it
    const competitorPromises = handles.map(async (handle) => {
      try {
        console.log(`📊 Fetching data for: ${handle}`);
        
        // Fetch real YouTube data for this handle
        const videos = await fetchYouTube(handle);
        
        if (!videos || videos.length === 0) {
          console.warn(`⚠️ No data found for ${handle}`);
          return { 
            handle, 
            platform: 'youtube', 
            analysis: { 
              topicFocus: ["No recent content found"], 
              postFrequency: "N/A", 
              formats: ["Unknown"] 
            },
            dataFetched: false
          };
        }

        // Extract video titles
        const videoTitles = videos
          .map(v => v.keyword)
          .filter(title => title && title.length > 0);

        console.log(`✅ Found ${videoTitles.length} videos for ${handle}`);

        // Use AI to analyze the fetched data
        const analysis = await analyzeCompetitorData(handle, videoTitles);

        return {
          handle: handle,
          platform: 'youtube',
          analysis: analysis,
          videoCount: videoTitles.length,
          dataFetched: true
        };

      } catch (error) {
        console.error(`❌ Error processing competitor ${handle}:`, error.message);
        return { 
          handle, 
          platform: 'youtube', 
          analysis: { 
            topicFocus: ["Error fetching data"], 
            postFrequency: "N/A", 
            formats: ["Unknown"] 
          },
          error: error.message,
          dataFetched: false
        };
      }
    });
    
    const competitors = await Promise.all(competitorPromises);
    
    // Filter out competitors with errors if needed
    const validCompetitors = competitors.filter(c => c.dataFetched !== false);
    
    console.log(`✅ Successfully analyzed ${validCompetitors.length}/${competitors.length} competitors`);
    
    res.json({ 
      competitors,
      successCount: validCompetitors.length,
      totalSearched: competitors.length
    });

  } catch (error) {
    console.error('❌ Competitor controller error:', error);
    res.status(500).json({ 
      error: 'Failed to find or analyze competitors. Please try again.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// --- END OF FIXED competitorController.js ---