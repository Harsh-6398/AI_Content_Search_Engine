const fetch = require('node-fetch');
const googleTrends = require('google-trends-api');
const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

// --- UPDATED YouTube Fetcher with Retry Logic ---
async function fetchYouTube(topic) {
  const maxRetries = 3;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Fetching from official YouTube API for: ${topic} (Attempt ${attempt})`);
      if (!YOUTUBE_API_KEY) throw new Error("YOUTUBE_API_KEY is missing");

      const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(topic)}&type=video&maxResults=10&key=${YOUTUBE_API_KEY}`;
      const res = await fetch(url);

      if (!res.ok) {
        // If the error is a permission issue, don't retry.
        if (res.status === 403 || res.status === 401) {
            console.error(`YouTube API permission error (Status ${res.status}). Not retrying.`);
            return [];
        }
        throw new Error(`YouTube API failed with status: ${res.status}`);
      }
      
      const data = await res.json();
      return data.items.map(item => ({
        keyword: item.snippet.title,
        platform: 'youtube',
        score: 0,
      }));
    } catch (error) {
      console.error(`Attempt ${attempt} failed:`, error.message);
      if (attempt === maxRetries) {
        console.error('All YouTube API fetch attempts failed.');
        return [];
      }
    }
  }
}

// This is the corrected function for your dataFetcherService.js file

async function fetchReddit(topic) {
  try {
    console.log(`Fetching from Reddit for: ${topic}`);
    
    // FIX 1: Changed sort from 'new' to 'relevance' for much better results.
    const url = `https://www.reddit.com/search.json?q=${encodeURIComponent(topic)}&sort=relevance&limit=25`;

    const res = await fetch(url, { headers: { "User-Agent": "AIContentEngine/1.0" } });
    if (!res.ok) return [];
    
    const json = await res.json();
    const posts = (json?.data?.children ?? []).map((c) => c.data);
    
    return posts
      .map((p) => ({
        keyword: p.title,
        platform: "reddit",
        score: (p.ups ?? 0) + (p.num_comments ?? 0), // Calculate score
        url: `https://www.reddit.com${p.permalink}` // Include the direct URL
      }))
      // FIX 2: Added a filter to only include posts with a score of 10 or more.
      .filter(p => p.score >= 10);

  } catch (error) {
    console.error('Error fetching from Reddit:', error.message);
    return [];
  }
}

/*async function fetchTwitter(topic) {
  // UPDATED: A new list of currently active Nitter instances
  const instances = ['nitter.poast.org', 'nitter.x86-64-unknown-linux-gnu.zip', 'nitter.esmailelbob.xyz'];
  
  for (const instance of instances) {
    try {
      console.log(`Trying Twitter fetch via: ${instance}`);
      const url = `https://${instance}/search/rss?f=tweets&q=${encodeURIComponent(topic)}`;
      const res = await fetch(url, { headers: { "User-Agent": "AIContentEngine/1.0" } });
      if (!res.ok) continue;

      const xmlData = await res.text();
      
      const titles = (xmlData.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/g) || [])
        .map(title => title.replace(/<\/?title>|<!\[CDATA\[|\]\]>/g, ''))
        .filter(title => !title.toLowerCase().includes('search results'));

      if (titles.length > 0) {
        console.log(`Successfully fetched ${titles.length} tweets from ${instance}.`);
        return titles.slice(0, 5).map(tweet => ({
          keyword: tweet,
          platform: 'twitter',
          score: 50,
        }));
      }
    } catch (error) {
      console.error(`Error fetching from ${instance}:`, error.message);
      continue;
    }
  }
  
  console.log('All Twitter fetch attempts failed.');
  return [];
}
*/
module.exports = { fetchReddit, fetchYouTube};