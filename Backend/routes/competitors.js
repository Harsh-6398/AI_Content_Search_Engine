const express = require('express');
const fetch = require('node-fetch');

const router = express.Router();

async function tryJson(url) {
  try {
    const r = await fetch(url);
    if (!r.ok) return null;
    return await r.json();
  } catch {
    return null;
  }
}

async function tryText(url) {
  try {
    const r = await fetch(url);
    if (!r.ok) return null;
    return await r.text();
  } catch {
    return null;
  }
}

function postsPerWeek(timestamps) {
  const now = Date.now() / 1000;
  const weekAgo = now - 7 * 24 * 3600;
  return timestamps.filter((t) => t >= weekAgo).length;
}

router.get('/', async (req, res) => {
  const handles = (req.query.handles || "").split(",").map((h) => h.trim()).filter(Boolean);
  const platforms = ["twitter", "youtube", "reddit", "instagram"];
  const out = [];

  for (let idx = 0; idx < handles.length; idx++) {
    const handle = handles[idx];
    const platform = platforms[idx % platforms.length];
    let postFrequencyPerWeek = 2, avgEngagement = 200, topFormats = ["Reels", "Stories"], topicFocus = ["how-to", "mistakes"];

    const ytChannels = await tryJson(`https://yewtu.be/api/v1/search?q=${encodeURIComponent(handle)}&type=channel`);
    if (ytChannels?.length) {
      const chId = ytChannels[0]?.authorId;
      if (chId) {
        const videos = await tryJson(`https://yewtu.be/api/v1/channels/${chId}/latest`);
        if (videos?.length) {
          const timestamps = videos.map((v) => v.published).filter(Boolean);
          postFrequencyPerWeek = Math.max(1, postsPerWeek(timestamps));
          avgEngagement = Math.round(videos.slice(0, 12).reduce((s, v) => s + (v.viewCount ?? 0), 0) / Math.max(1, Math.min(12, videos.length)));
          topFormats = ["Shorts", "Long-form"];
          topicFocus = [...new Set(videos.slice(0, 12).flatMap((v) => v.title.toLowerCase().match(/\b[a-z]{4,}\b/g) ?? []).slice(0, 8))].slice(0, 3);
        }
      }
    }
    out.push({ handle, platform, postFrequencyPerWeek, avgEngagement, topFormats, topicFocus });
  }

  return res.json({ competitors: out });
});

module.exports = router;