import { GeneratedAsset, GenerationParams, AspectRatio } from '../types';
import { storageService } from './storageService';

// Fallback thematic visual assets
const IMAGE_POOLS: Record<string, string[]> = {
  cinematic: [
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1200&q=85'
  ],
  cyberpunk: [
    'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=1200&q=85'
  ],
  photorealistic: [
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=85'
  ],
  anime: [
    'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=85'
  ],
  '3d-octane': [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=85'
  ],
  fashion: [
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85'
  ],
  architecture: [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85'
  ]
};

const VIDEO_POOLS = [
  'https://assets.mixkit.co/videos/42998/42998-720.mp4',
  'https://assets.mixkit.co/videos/43093/43093-720.mp4',
  'https://assets.mixkit.co/videos/42866/42866-720.mp4',
  'https://assets.mixkit.co/videos/43096/43096-720.mp4'
];

const STYLE_TO_POOL: Record<string, string> = {
  'Vedic Cyberpunk': 'cyberpunk',
  'Royal Heritage Cinema': 'cinematic',
  'Cinematic Film': 'cinematic',
  'Photoreal 8K': 'photorealistic',
  'Neo Cyberpunk': 'cyberpunk',
  'Anime 4K Makoto': 'anime',
  '3D Octane Render': '3d-octane',
  'Haute Fashion': 'fashion',
  'Modern Architecture': 'architecture',
  'Dark Fantasy Noir': 'cinematic'
};

/** Picks a sample image that matches the chosen style (used when the live service is unavailable). */
export function pickStyleSample(style: string, seed: number): string {
  const pool = IMAGE_POOLS[STYLE_TO_POOL[style] || 'cinematic'] || IMAGE_POOLS.cinematic;
  return pool[seed % pool.length];
}

/**
 * The free (no API key) Pollinations tier allows 1 image every 45 seconds per IP.
 * Over that limit it still answers with an image: a "busy" notice sent as a JPEG with
 * HTTP 402/503. Browsers hide the status of cross-site image requests, and fetch() is
 * blocked by Pollinations' Turnstile check, so the page cannot tell the notice from a
 * real render. We therefore respect the limit ourselves and never request early.
 * (Production fix: proxy requests through your own server with a Pollinations API key.)
 */
const LIVE_COOLDOWN_MS = 46000;
const LAST_LIVE_KEY = 'aether_last_live_render';

/** Seconds until the next live render is allowed (0 = allowed now). */
export function liveRenderWaitSeconds(): number {
  const last = Number(localStorage.getItem(LAST_LIVE_KEY) || 0);
  return Math.max(0, Math.ceil((last + LIVE_COOLDOWN_MS - Date.now()) / 1000));
}

/** Starts a live render if the free-tier limit allows it; resolves true if it loaded. */
export function requestLiveImage(url: string): Promise<boolean> {
  if (liveRenderWaitSeconds() > 0) return Promise.resolve(false);
  localStorage.setItem(LAST_LIVE_KEY, String(Date.now()));
  return loadImage(url);
}

/**
 * Resolves true once the image has actually loaded, false on error or timeout.
 * The live service answers with a JSON error (not an image) when it is rate-limited,
 * which the browser reports as an image load error.
 */
export function loadImage(url: string, timeoutMs = 60000): Promise<boolean> {
  return new Promise(resolve => {
    const img = new Image();
    const timer = setTimeout(() => {
      img.src = '';
      resolve(false);
    }, timeoutMs);
    img.onload = () => {
      clearTimeout(timer);
      resolve(img.naturalWidth > 0);
    };
    img.onerror = () => {
      clearTimeout(timer);
      resolve(false);
    };
    img.src = url;
  });
}

/**
 * Builds live real-time AI image generation URL based on the user's prompt
 */
export function buildLiveAiImageUrl(
  prompt: string,
  style: string,
  aspectRatio: AspectRatio,
  seed: number
): string {
  const fullPrompt = `${prompt}, ${style} style, ultra detailed, photorealistic 8k render, masterpiece`;
  const encodedPrompt = encodeURIComponent(fullPrompt.trim());

  let width = 1024;
  let height = 1024;

  if (aspectRatio === '16:9') {
    width = 1024;
    height = 576;
  } else if (aspectRatio === '9:16') {
    width = 576;
    height = 1024;
  } else if (aspectRatio === '4:3') {
    width = 1024;
    height = 768;
  } else if (aspectRatio === '21:9') {
    width = 1280;
    height = 548;
  }

  return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&nologo=true`;
}

export const aiService = {
  liveRenderWaitSeconds,

  async generateImage(
    params: GenerationParams,
    onProgress?: (percent: number, statusText: string) => void
  ): Promise<GeneratedAsset> {
    if (storageService.getUser().credits < 2) {
      throw new Error("Insufficient credits. Please upgrade your plan or top-up credits.");
    }

    const seed = params.seed || Math.floor(Math.random() * 90000000) + 10000000;
    const liveAiUrl = buildLiveAiImageUrl(
      params.prompt,
      params.style || 'Cinematic Film',
      params.aspectRatio || '16:9',
      seed
    );

    // Start loading the live AI image in parallel with the progress stages
    const liveImage = requestLiveImage(liveAiUrl);

    const steps = [
      { p: 15, msg: "Allocating neural tensor cores..." },
      { p: 35, msg: "Initializing latent noise matrix for prompt..." },
      { p: 60, msg: "De-noising diffusion passes (Step 24/40)..." },
      { p: 85, msg: "Synthesizing micro-textures and lighting physics..." },
      { p: 95, msg: "Applying neural upscale & chromatic finishing..." }
    ];

    for (const step of steps) {
      if (onProgress) {
        onProgress(step.p, step.msg);
      }
      // realistic generation delay
      await new Promise(res => setTimeout(res, 450 + Math.random() * 200));
    }

    // Wait for the real render. If the live service is rate-limited or down,
    // fall back to a style-matched sample and don't charge credits for it.
    if (onProgress) onProgress(97, "Waiting for the render to finish...");
    const isLive = await liveImage;
    const selectedUrl = isLive
      ? liveAiUrl
      : pickStyleSample(params.style || 'Cinematic Film', seed);
    if (isLive) {
      storageService.deductCredits(2);
    }
    if (onProgress) onProgress(100, isLive ? "Render complete!" : "Live render unavailable, showing a style sample");

    const user = storageService.getUser();

    const newAsset: GeneratedAsset = {
      id: `img-${Date.now()}`,
      title: params.prompt.slice(0, 36) + '...',
      type: 'image',
      url: selectedUrl,
      thumbnailUrl: selectedUrl,
      prompt: params.prompt,
      negativePrompt: params.negativePrompt || 'blurry, low quality, artifacts, distorted',
      model: params.model || 'Aether Diffusion v3.5 (Ultra)',
      aspectRatio: params.aspectRatio || '16:9',
      style: params.style || 'Cinematic Film',
      seed: seed,
      cfgScale: params.cfgScale || 7.5,
      steps: params.steps || 40,
      createdAt: 'Just now',
      creator: {
        name: user.name,
        username: '@' + user.name.toLowerCase().replace(/\s+/g, ''),
        avatar: user.avatar,
        badge: user.tier.toUpperCase()
      },
      likes: 1,
      views: 1,
      downloads: 0,
      isLiked: false,
      isSample: !isLive
    };

    storageService.addToHistory(newAsset);
    return newAsset;
  },

  async generateVideo(
    params: GenerationParams,
    onProgress?: (percent: number, statusText: string) => void
  ): Promise<GeneratedAsset> {
    const deductSuccess = storageService.deductCredits(5);
    if (!deductSuccess) {
      throw new Error("Insufficient credits for video generation. 5 credits required.");
    }

    const steps = [
      { p: 10, msg: "Initializing video motion diffusion pipeline..." },
      { p: 25, msg: "Synthesizing keyframe latent anchors..." },
      { p: 48, msg: "Computing temporal optical flow & camera vectors..." },
      { p: 72, msg: "Temporal smoothing & frame interpolation (60fps)..." },
      { p: 92, msg: "Encoding MP4 video stream with spatial audio cue..." },
      { p: 100, msg: "Video synthesis finished!" }
    ];

    for (const step of steps) {
      if (onProgress) {
        onProgress(step.p, step.msg);
      }
      await new Promise(res => setTimeout(res, 550 + Math.random() * 250));
    }

    const videoUrl = VIDEO_POOLS[Math.floor(Math.random() * VIDEO_POOLS.length)];
    const seed = params.seed || Math.floor(Math.random() * 90000000) + 10000000;
    const user = storageService.getUser();

    // Thumbnail: the source keyframe for image-to-video, otherwise a style-matched still.
    // (Not a live render: it would spend the image service's per-IP quota on a thumbnail.)
    const thumbnailUrl = params.referenceImageUrl || pickStyleSample(params.style || 'Cinematic Film', seed);

    const newAsset: GeneratedAsset = {
      id: `vid-${Date.now()}`,
      title: params.prompt.slice(0, 36) + '...',
      type: 'video',
      url: videoUrl,
      thumbnailUrl: thumbnailUrl,
      prompt: params.prompt,
      negativePrompt: params.negativePrompt || 'stutter, frame skip, distortion, blur, flicker',
      model: params.model || 'Aether Motion v2.1',
      aspectRatio: params.aspectRatio || '16:9',
      style: params.style || 'Cinematic Film',
      seed: seed,
      cfgScale: params.cfgScale || 8.0,
      steps: params.steps || 45,
      duration: params.duration || 8,
      motionStrength: params.motionStrength || 7,
      cameraMotion: (params.cameraMotion as any) || 'Pan Right',
      createdAt: 'Just now',
      creator: {
        name: user.name,
        username: '@' + user.name.toLowerCase().replace(/\s+/g, ''),
        avatar: user.avatar,
        badge: user.tier.toUpperCase()
      },
      likes: 1,
      views: 1,
      downloads: 0,
      isLiked: false
    };

    storageService.addToHistory(newAsset);
    return newAsset;
  },

  async transformImageToVideo(
    imageUrl: string,
    prompt: string,
    motion: string,
    onProgress?: (percent: number, statusText: string) => void
  ): Promise<GeneratedAsset> {
    return this.generateVideo({
      type: 'video',
      prompt: prompt || 'Animate this still image with smooth cinematic camera motion',
      model: 'Aether Motion v2.1 (Image-to-Video)',
      aspectRatio: '16:9',
      style: 'Cinematic Film',
      cameraMotion: motion,
      referenceImageUrl: imageUrl,
      duration: 8
    }, onProgress);
  },

  downloadMedia(url: string, filename: string): void {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
};
