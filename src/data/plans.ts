import { PricingPlan } from '../types';

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free Starter',
    tagline: 'Ideal for exploring synthetic creation and testing prompts.',
    priceMonthly: 0,
    priceAnnual: 0,
    creditsPerMonth: 100,
    imageGenerations: '~50 images / mo',
    videoGenerations: '~5 video clips (4s)',
    resolution: 'Up to 1024 × 1024 px',
    priorityQueue: false,
    commercialLicense: false,
    apiAccess: false,
    features: [
      '100 free credits monthly',
      'Text-to-Image generation',
      'Basic Text-to-Video generation',
      'Standard generation speed',
      'Community showcase access',
      'Personal non-commercial license',
      'Web download in JPEG/MP4'
    ]
  },
  {
    id: 'creator',
    name: 'Creator',
    badge: 'Most Popular',
    popular: true,
    tagline: 'For content creators, designers, and digital artists.',
    priceMonthly: 24,
    priceAnnual: 19,
    creditsPerMonth: 1500,
    imageGenerations: '~750 images / mo',
    videoGenerations: '~50 video clips (8s)',
    resolution: 'Up to 2K Quad HD',
    priorityQueue: true,
    commercialLicense: true,
    apiAccess: false,
    features: [
      '1,500 credits refilled monthly',
      'Priority fast-lane queue',
      'Text-to-Image & Image-to-Video',
      '2K Resolution AI Upscaling',
      'Up to 8-second video generations',
      'Full commercial usage rights',
      'Negative prompt & seed control',
      'No watermarks on downloads'
    ]
  },
  {
    id: 'pro',
    name: 'Studio Pro',
    tagline: 'For power creators, marketing teams, and creative agencies.',
    priceMonthly: 59,
    priceAnnual: 48,
    creditsPerMonth: 5000,
    imageGenerations: '~2,500 images / mo',
    videoGenerations: '~180 video clips (16s)',
    resolution: 'Up to 4K Ultra HD',
    priorityQueue: true,
    commercialLicense: true,
    apiAccess: true,
    features: [
      '5,000 credits refilled monthly',
      'Ultra Turbo GPU cluster access',
      '4K Cinematic AI Upscaling',
      'Up to 16-second 60fps video generation',
      'Camera motion control (Orbit/Pan/Crane)',
      'Motion brush & keyframe control',
      'Full commercial & resale license',
      'REST API access (50 req/min)',
      'Priority 24/7 creative support'
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Dedicated infrastructure, custom fine-tuning, and volume licensing.',
    priceMonthly: 249,
    priceAnnual: 199,
    creditsPerMonth: 30000,
    imageGenerations: 'Unlimited standard / 15k ultra',
    videoGenerations: '~1,000 video clips',
    resolution: 'Native 8K + RAW export',
    priorityQueue: true,
    commercialLicense: true,
    apiAccess: true,
    features: [
      '30,000+ credits + volume discounts',
      'Dedicated private GPU instances',
      'Custom LoRA & brand style fine-tuning',
      'Unlimited seat licenses & team workspace',
      'High-throughput REST & WebSocket API',
      'Enterprise SLA (99.9% uptime guarantee)',
      'Custom data privacy (Zero data retention)',
      'Dedicated Account Manager & onboarding'
    ]
  }
];
