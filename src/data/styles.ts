import { StylePreset } from '../types';

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: 'vedic-cyberpunk',
    name: 'Vedic Cyberpunk',
    category: 'both',
    thumbnail: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=400&q=80',
    promptSuffix: 'futuristic Indian Vedic cyberpunk aesthetic, neon Sanskrit calligraphy glyphs, intricate mandalas made of liquid gold and holographic lasers, atmospheric Mumbai monsoon lighting, 8k resolution, Octane render',
    negativePrompt: 'blurry, flat colors, western medieval, low quality',
    description: 'Futuristic Indian cyber cities, holographic mandalas, and glowing neon architecture.'
  },
  {
    id: 'royal-heritage',
    name: 'Royal Heritage Cinema',
    category: 'both',
    thumbnail: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=400&q=80',
    promptSuffix: 'epic Indian heritage cinema, grand Rajasthani palace, intricate jharokha carved marble, golden hour volumetric sun rays, silk fabrics with zardozi embroidery, Arri Alexa 8k cinematography, Sanjay Leela Bhansali color grade',
    negativePrompt: 'modern, plastic, low resolution, cheap, cartoon',
    description: 'Grand Indian royal palace architecture, golden hour warmth, and opulent cinematic lighting.'
  },
  {
    id: 'cinematic',
    name: 'Cinematic Film',
    category: 'both',
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80',
    promptSuffix: 'cinematic lighting, 35mm film grain, anamorphic lens, Arri Alexa 8k, photorealistic depth of field, color graded blockbuster tone',
    negativePrompt: 'blurry, oversaturated, amateur, cartoon, distorted faces, poor lighting',
    description: 'Hollywood blockbuster film aesthetics with dramatic lighting and color grade.'
  },
  {
    id: 'photorealistic',
    name: 'Photoreal 8K',
    category: 'both',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    promptSuffix: 'hyper-realistic photography, 8k resolution, Hasselblad H6D-100c, sharp focus, natural volumetric light, ultra detailed skin texture and materials',
    negativePrompt: 'cgi, 3d render, plastic, fake, airbrushed, lowres, drawing',
    description: 'Crystal-clear real-world camera clarity with natural lighting physics.'
  },
  {
    id: 'cyberpunk',
    name: 'Neo Cyberpunk',
    category: 'both',
    thumbnail: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=400&q=80',
    promptSuffix: 'neon drenched cyberpunk metropolis, holographic reflections, wet asphalt, volumetric fog, high tech dystopian aesthetic, cyan and magenta glow',
    negativePrompt: 'pastoral, daylight, rustic, vintage, flat colors',
    description: 'Electric neon lights, holographic reflections, and futuristic cityscapes.'
  },
  {
    id: 'anime',
    name: 'Anime 4K Makoto',
    category: 'both',
    thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=400&q=80',
    promptSuffix: 'Makoto Shinkai anime style, breathtaking sky, cumulus clouds, radiant twilight colors, luminous hand-drawn detailing, 4k master animation key visual',
    negativePrompt: 'western cartoon, photorealistic, 3d render, gritty, dark',
    description: 'Luminous anime landscapes with celestial skies and emotional lighting.'
  },
  {
    id: '3d-octane',
    name: '3D Octane Render',
    category: 'both',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80',
    promptSuffix: '3D abstract render, Octane Render, ray tracing, subsurface scattering, iridescent glass, chrome fluid metals, clean studio backdrop',
    negativePrompt: '2d, flat illustration, pixelated, rough texture, noisy',
    description: 'Iridescent materials, refractive glass, and hyper-polished 3D shapes.'
  },
  {
    id: 'fashion',
    name: 'Haute Fashion',
    category: 'image',
    thumbnail: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80',
    promptSuffix: 'Vogue editorial fashion photography, avant-garde haute couture, dynamic high fashion pose, dramatic chiaroscuro studio lighting, minimalist composition',
    negativePrompt: 'casual clothing, blurry, distorted limbs, dull lighting',
    description: 'Editorial high-fashion runway aesthetics with high-contrast studio lights.'
  },
  {
    id: 'architecture',
    name: 'Modern Architecture',
    category: 'image',
    thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
    promptSuffix: 'Architectural Digest feature, brutalist minimalist villa, floor-to-ceiling glass, serene water reflections, lush Scandinavian landscaping, sunset glow',
    negativePrompt: 'cluttered, dilapidated, poor perspective, cartoonish',
    description: 'Award-winning structural designs with harmonious natural integrations.'
  },
  {
    id: 'dark-fantasy',
    name: 'Dark Fantasy Noir',
    category: 'both',
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80',
    promptSuffix: 'dark fantasy concept art, Elden Ring atmosphere, ancient gothic ruins, mystical glowing runes, ominous ethereal fog, cinematic matte painting',
    negativePrompt: 'cheerful, bright, saturated colors, modern elements',
    description: 'Mythical worlds, ancient ruins, and spectral atmospheric mysteries.'
  }
];
