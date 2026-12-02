// AIGenerators.site - Simple client-side search
const CATEGORIES = [
  { name: "AI Image Generator", url: "/ai-image-generator/", keywords: ["image", "picture", "art", "midjourney", "dall-e", "dalle", "stable diffusion", "photo"] },
  { name: "AI Video Generator", url: "/ai-video-generator/", keywords: ["video", "runway", "kling", "sora", "pika", "movie", "clip"] },
  { name: "AI Voice Generator", url: "/ai-voice-generator/", keywords: ["voice", "tts", "elevenlabs", "murf", "playht", "speech", "narration"] },
  { name: "AI Music Generator", url: "/ai-music-generator/", keywords: ["music", "song", "suno", "udio", "soundraw", "beat", "audio"] },
  { name: "AI Logo Generator", url: "/ai-logo-generator/", keywords: ["logo", "brand", "looka", "hatchful", "brandmark"] },
  { name: "AI Writing Generator", url: "/ai-writing-generator/", keywords: ["writing", "copy", "text", "jasper", "copy.ai", "writesonic", "blog"] },
  { name: "AI Code Generator", url: "/ai-code-generator/", keywords: ["code", "copilot", "cursor", "codeium", "programming", "developer"] },
  { name: "AI Headshot Generator", url: "/ai-headshot-generator/", keywords: ["headshot", "portrait", "profile", "linkedin", "aragon"] },
  { name: "AI Presentation Generator", url: "/ai-presentation-generator/", keywords: ["presentation", "slides", "gamma", "tome", "powerpoint", "ppt"] },
  { name: "AI Avatar Generator", url: "/ai-avatar-generator/", keywords: ["avatar", "profile picture", "pfpmaker", "lensa", "character"] },
  { name: "AI Resume Generator", url: "/ai-resume-generator/", keywords: ["resume", "cv", "job", "kickresume", "zety"] },
  { name: "AI Ad Copy Generator", url: "/ai-ad-copy-generator/", keywords: ["ad", "ads", "marketing", "adcreative", "facebook ad", "google ad"] },
];

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("search");
  if (!input) return;

  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const q = e.target.value.toLowerCase().trim();
    if (!q) return;
    const hit = CATEGORIES.find(c =>
      c.name.toLowerCase().includes(q) || c.keywords.some(k => q.includes(k))
    );
    if (hit) {
      window.location.href = hit.url;
    } else {
      window.location.href = "/categories/";
    }
  });
});
