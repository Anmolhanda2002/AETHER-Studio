export const promptEnhancer = {
  enhance(rawPrompt: string, style?: string): string {
    const trimmed = rawPrompt.trim();
    if (!trimmed) {
      return "A breathtaking cinematic masterpiece, volumetric neon lighting, 8k resolution, photorealistic detailing, Octane render.";
    }

    const enhancements = [
      "cinematic composition, dramatic atmospheric lighting, 35mm photography",
      "volumetric god rays, hyper-detailed textures, 8k masterwork, award-winning visual",
      "photorealistic subsurface scattering, natural color palette, intricate micro-details",
      "shot on Hasselblad H6D-100c, 85mm f/1.2 lens, rich depth of field, studio grade"
    ];

    const randomEnhancement = enhancements[Math.floor(Math.random() * enhancements.length)];

    let result = trimmed;
    if (!result.endsWith('.')) {
      result += ',';
    }

    if (style && !trimmed.toLowerCase().includes(style.toLowerCase())) {
      result += ` styled in ${style} aesthetic,`;
    }

    result += ` ${randomEnhancement}`;
    return result;
  },

  suggestPrompts(category: 'image' | 'video'): string[] {
    if (category === 'video') {
      return [
        "Cinematic slow-motion drone dive down a crystalline waterfall inside an alien bioluminescent cavern, 60fps.",
        "Hyper-realistic time-lapse of neon holographic skyscrapers constructing themselves in midnight Tokyo, foggy rain.",
        "Smooth orbit camera around an ancient emerald crystal pulsing with cosmic energy, iridescent caustic refractions.",
        "First-person high-speed glide through an autumnal Scandinavian pine forest shrouded in morning mist.",
        "Close-up macro pan across liquid chrome droplets coalescing into a robotic mechanical butterfly."
      ];
    }

    return [
      "A futuristic solarpunk city floating above the clouds at sunset, cascading vertical gardens, cinematic 8k.",
      "Vogue editorial portrait of a cyberpunk android model wearing iridescent organza silk and titanium jewelry.",
      "An enchanted gothic library carved inside a giant hollow sequoia tree, floating candles, golden hour dust motes.",
      "Award-winning architectural villa built into a Norwegian fjord cliff, glass cantilever, emerald waters.",
      "Bioluminescent deep-sea jellyfish creature with glowing crystal antlers, dark abyss, macro lens, Octane render."
    ];
  }
};
