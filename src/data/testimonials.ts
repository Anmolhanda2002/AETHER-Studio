export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  metrics?: string;
  verified: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "Anmol Handa and the Aether team built the most intuitive neural studio we've ever deployed in Mumbai. For our Bollywood film previz and gaming concept work, what took 3 full days of 3D matte painting now renders in 45 seconds.",
    name: "Aarav Sharma",
    role: "VFX Supervisor & Art Director",
    company: "Prism VFX Studios, Mumbai",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    metrics: "Reduced pre-production time by 82%",
    verified: true
  },
  {
    id: '2',
    quote: "The temporal consistency in AETHER's video generation is miles ahead of other tools. We generated an entire 30-second spec commercial for a luxury automotive client that got immediate executive sign-off.",
    name: "Marcus Vance",
    role: "Senior Creative Director",
    company: "Axiom Digital Studios",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    metrics: "Over 40 client assets delivered",
    verified: true
  },
  {
    id: '3',
    quote: "As an independent motion designer, the Image-to-Video feature with camera orbit controls feels like having a virtual Hollywood camera crane right inside my browser. The resolution quality in 4K is breathtaking.",
    name: "Sofia Chen",
    role: "Motion Designer & 3D Artist",
    company: "Chen Design Lab",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    metrics: "Generated 300+ animated sequences",
    verified: true
  },
  {
    id: '4',
    quote: "We integrate the AETHER API into our rapid e-commerce content workflow. The product staging fidelity and lighting physics look indistinguishable from real studio photography.",
    name: "Julian Thorne",
    role: "VP of Product Marketing",
    company: "Luminary Brands Global",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    metrics: "12x faster social creative deployment",
    verified: true
  }
];
