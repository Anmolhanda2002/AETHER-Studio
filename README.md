<div align="center">

<img src="docs/banner.svg" alt="AETHER Studio: next-gen AI image and video creation platform" width="100%" />

<br />

<a href="#quick-start">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=20&duration=2800&pause=900&color=00F0FF&center=true&vCenter=true&width=680&lines=Create+Anything.+Bring+It+to+Life.;Prompt+%E2%86%92+8K+photorealistic+images;Prompt+%E2%86%92+cinematic+60fps+video;Still+image+%E2%86%92+motion+with+camera+physics;React+19+%C2%B7+TypeScript+%C2%B7+Vite+%C2%B7+Tailwind" alt="Animated tagline" />
</a>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white&labelColor=0B0E18" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=0B0E18" alt="TypeScript 6" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white&labelColor=0B0E18" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=0B0E18" alt="Tailwind CSS 3.4" />
  <img src="https://img.shields.io/badge/Lucide-icons-F56565?style=for-the-badge&labelColor=0B0E18" alt="Lucide icons" />
  <img src="https://img.shields.io/badge/Oxlint-linted-8B5CF6?style=for-the-badge&labelColor=0B0E18" alt="Oxlint" />
</p>

<p>
  <a href="#overview"><b>Overview</b></a> ·
  <a href="#walkthroughs"><b>Walkthroughs</b></a> ·
  <a href="#features"><b>Features</b></a> ·
  <a href="#screenshots"><b>Screenshots</b></a> ·
  <a href="#quick-start"><b>Quick Start</b></a> ·
  <a href="#architecture"><b>Architecture</b></a> ·
  <a href="#generation"><b>Generation</b></a> ·
  <a href="#files"><b>File Guide</b></a> ·
  <a href="#design"><b>Design</b></a> ·
  <a href="#roadmap"><b>Roadmap</b></a>
</p>

<img src="docs/flow-create.gif" alt="Typing a prompt, generating a real AI image, then turning it into a video" width="100%" />

<sub><b>Prompt → real AI render → one click to video.</b> Recorded from the running app.</sub>

</div>

<br />

<a id="overview"></a>
<img src="docs/headers/overview.svg" alt="01 · Overview" width="100%" />

**AETHER Studio** is a single-page AI creative platform with a cinematic dark design. It has two halves:

| | What it is | Who it's for |
| --- | --- | --- |
| 🌌 **Landing site** | A marketing site with a live hero, an interactive try-it generator, image and video showcases, a community gallery, pricing and testimonials | Visitors deciding whether to sign up |
| 🎛️ **Creation Studio** | A full workspace: dashboard, image studio, video studio, image-to-video, community feed, history, favorites, billing and settings | Creators making images and videos |

Everything runs in the browser. Images are rendered live by **[Pollinations](https://pollinations.ai)**. The user profile, credits, history and favorites are kept in **`localStorage`**, so the app works with no backend and no sign-up.

> [!TIP]
> **New here?** Run `npm install && npm run dev`, click **Start Creating Free**, type a prompt and press **Generate AI Image**. That's the whole loop.

<br />

<a id="walkthroughs"></a>
<img src="docs/headers/demo.svg" alt="02 · Live Walkthroughs" width="100%" />

<table>
<tr>
<td width="50%" valign="top">

#### 🌌 Landing tour
<img src="docs/flow-landing.gif" alt="Scrolling through the landing page sections" />

Hero → try-it generator → image showcase → video showcase → image-to-motion → community gallery → pricing.

</td>
<td width="50%" valign="top">

#### 📚 Library & account
<img src="docs/flow-library.gif" alt="Filtering history, opening the media viewer, community feed and billing" />

History with Images / Videos filters → full-screen media viewer → community feed → billing & credit packs.

</td>
</tr>
</table>

<details>
<summary><b>🎬 Watch the full end-to-end tour</b> (one continuous recording)</summary>
<br />
<img src="docs/demo.gif" alt="Full walkthrough of the app" width="100%" />
</details>

<br />

<a id="features"></a>
<img src="docs/headers/features.svg" alt="03 · Features" width="100%" />

<table>
<tr>
<td width="50%" valign="top">

### 🖼️ AI Image Studio
- Prompt editor with **AI Magic Enhance** (adds cinematic lighting and lens tokens)
- 4 one-click **prompt sparks** to get started fast
- Negative prompt, **seed** (with randomize), **CFG scale** and **steps**
- **10 style presets**: Vedic Cyberpunk, Royal Heritage Cinema, Cinematic Film, Photoreal 8K, Neo Cyberpunk, Anime 4K Makoto, 3D Octane Render, Haute Fashion, Modern Architecture, Dark Fantasy Noir
- 5 aspect ratios: `16:9` · `1:1` · `9:16` · `4:3` · `21:9`
- Result canvas: full-screen view, copy prompt, download, regenerate, **Create Video from this Image**

</td>
<td width="50%" valign="top">

### 🎥 AI Video Studio
- **Text → Video** and **Image → Video** modes
- 7 **camera motions**: Static Cam, Orbit 360°, Pan Right, Pan Left, Zoom In, Zoom Out, Crane Up
- Duration `4s` · `8s` · `16s`, motion strength slider `1–10`
- Aspect ratios `16:9` · `9:16` · `1:1`
- Staged render progress (keyframes → optical flow → interpolation → encode)
- Custom video player: play/pause, scrubbing, mute, fullscreen, error state

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📚 Library & Community
- **Generation history** with search and All / Images / Videos / Saved filters
- **Favorites**, remix anything back into the studio, delete or clear all
- **Community feed** with search, media filter and Trending / Popular / Latest sort
- **Media viewer**: large preview, full generation metadata (model, seed, CFG, steps), like, copy prompt, download, remix

</td>
<td width="50%" valign="top">

### 💳 SaaS Building Blocks
- **Credits**: 2 per image, 5 per video, charged only for real renders
- 4 plans (Free, Creator, Pro, Enterprise) with a **monthly / annual toggle** (25% off annual)
- Billing modal: **credit packs** (500 · 1,500 · 5,000) and plan upgrades
- Settings: profile, studio defaults, **developer API token** with a cURL example
- Auth modal (sign in / sign up / reset, demo mode), toast notifications
- Fully responsive: mobile menu on the site, bottom tab bar in the studio

</td>
</tr>
</table>

<br />

<a id="screenshots"></a>
<img src="docs/headers/screenshots.svg" alt="04 · Screenshots" width="100%" />

> All screenshots were captured automatically from the running app at 1440 × 900.

### 🌌 Landing site

<p align="center">
  <img src="docs/screenshots/01-landing-hero.png" alt="Landing page hero" width="100%" />
  <br /><sub><b>Hero:</b> headline, call-to-action buttons and an interactive viewport that switches between an 8K image and a 60fps video, with "Remix This" to open the prompt in the studio.</sub>
</p>

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/screenshots/02-generator-preview.png" alt="Interactive generator preview" /><br /><b>Try-it generator</b><br /><sub>Pick image or video, style, ratio and quality, then generate a real preview without leaving the landing page.</sub></td>
    <td width="50%" valign="top"><img src="docs/screenshots/03-image-showcase.png" alt="Image showcase" /><br /><b>Image showcase</b><br /><sub>Category filters (Cinematic, Realistic, Anime, 3D…) over sample creations; click to inspect or remix.</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/screenshots/04-video-showcase.png" alt="Video showcase" /><br /><b>Video showcase</b><br /><sub>A featured clip with camera, coherence and frame-rate details, plus four video use cases.</sub></td>
    <td width="50%" valign="top"><img src="docs/screenshots/05-image-to-video.png" alt="Image to motion section" /><br /><b>Image → Motion</b><br /><sub>Three-step explainer (upload → neural synthesis → video) with selectable camera trajectories.</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/screenshots/06-explore-gallery.png" alt="Explore gallery" /><br /><b>Community gallery</b><br /><sub>Search, media filter and sort; heart to favorite, click to open the viewer.</sub></td>
    <td width="50%" valign="top"><img src="docs/screenshots/07-features.png" alt="Features grid" /><br /><b>Feature grid</b><br /><sub>Eight platform capabilities at a glance.</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/08-pricing.png" alt="Pricing plans" width="100%" />
  <br /><sub><b>Pricing:</b> four tiers, monthly/annual toggle, credits, max resolution and license per plan.</sub>
</p>

### 🎛️ Creation Studio

<p align="center">
  <img src="docs/screenshots/09-studio-dashboard.png" alt="Studio dashboard" width="100%" />
  <br /><sub><b>Dashboard:</b> personal welcome, credit balance, three creation launchpads, daily prompt ideas and recent creations.</sub>
</p>

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/screenshots/10-image-studio.png" alt="Image studio" /><br /><b>Image Studio</b><br /><sub>Prompt, Magic Enhance, model, aspect ratio, 10 style presets and advanced parameters.</sub></td>
    <td width="50%" valign="top"><img src="docs/screenshots/11-image-result.png" alt="Generated image result" /><br /><b>Generated result</b><br /><sub>A real live render of the prompt, with seed, download, regenerate and send-to-video.</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/screenshots/19-image-to-video-bridge.png" alt="Image sent to the video studio" /><br /><b>Image → Video bridge</b><br /><sub>The generated image arrives as the video's source keyframe, prompt included.</sub></td>
    <td width="50%" valign="top"><img src="docs/screenshots/20-video-result.png" alt="Video render result" /><br /><b>Video result</b><br /><sub>Rendered clip in the custom player with download and re-render options.</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/screenshots/12-video-studio.png" alt="Video studio" /><br /><b>Video Studio</b><br /><sub>Text or image input, 7 camera motions, duration, motion strength and aspect ratio.</sub></td>
    <td width="50%" valign="top"><img src="docs/screenshots/13-image-to-video-studio.png" alt="Image to video studio" /><br /><b>Image → Video mode</b><br /><sub>Upload or paste a reference image, then choose how the camera should move.</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/screenshots/14-community-feed.png" alt="Community feed" /><br /><b>Community feed</b><br /><sub>The gallery inside the studio, ready to remix.</sub></td>
    <td width="50%" valign="top"><img src="docs/screenshots/15-history.png" alt="Generation history" /><br /><b>Generation history</b><br /><sub>Everything you've made, searchable and filterable, with download and remix.</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/screenshots/21-media-viewer.png" alt="Media viewer modal" /><br /><b>Media viewer</b><br /><sub>Full-size preview with prompt, model, seed, CFG, steps and actions.</sub></td>
    <td width="50%" valign="top"><img src="docs/screenshots/16-billing.png" alt="Billing and plans modal" /><br /><b>Billing & plans</b><br /><sub>Top up with credit packs or switch plans; credits update instantly.</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/screenshots/17-settings.png" alt="Settings and developer API" /><br /><b>Settings & developer API</b><br /><sub>Demo API token with copy/roll and a ready-to-run cURL example.</sub></td>
    <td width="50%" valign="top" align="center"><img src="docs/screenshots/18-mobile.png" alt="Mobile layout" width="260" /><br /><b>Mobile</b><br /><sub>Responsive layout with a compact header and full-width actions.</sub></td>
  </tr>
</table>

<br />

<a id="quick-start"></a>
<img src="docs/headers/quickstart.svg" alt="05 · Quick Start" width="100%" />

**You need:** [Node.js](https://nodejs.org) 20 or newer, and npm.

```bash
# 1. Get the code
git clone <your-repo-url> aether-studio
cd aether-studio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open **http://localhost:5173** and click **Start Creating Free**. No API keys or `.env` file are needed.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite dev server with hot reload |
| `npm run build` | Type-checks with `tsc -b`, then builds an optimized bundle into `dist/` |
| `npm run preview` | Serves the production build locally to test it |
| `npm run lint` | Lints the code with Oxlint |

> [!NOTE]
> To start fresh (reset credits, history and favorites), clear the site's `localStorage` in your browser's dev tools. Keys start with `aether_`.

<br />

<a id="architecture"></a>
<img src="docs/headers/architecture.svg" alt="06 · Architecture" width="100%" />

<p align="center">
  <img src="docs/architecture.svg" alt="Architecture diagram: main.tsx → App.tsx → landing and studio components → services → localStorage and external media" width="100%" />
</p>

- **One root component.** [`App.tsx`](src/App.tsx) decides which half is visible (`landing` or `studio`) and which studio page is open. It also owns the shared state: user, history, favorites, open modals and toasts.
- **No router library.** Navigation is plain React state, and landing links smooth-scroll to section IDs (`#pricing`, `#explore`…).
- **Services do the work.** Components never touch `localStorage` or image URLs directly; they call [`aiService`](src/services/aiService.ts), [`storageService`](src/services/storageService.ts) and [`promptEnhancer`](src/services/promptEnhancer.ts).
- **Data is just files.** Styles, plans, sample creations and testimonials are typed arrays in [`src/data/`](src/data).

<details>
<summary><b>🔁 How a screen talks to the rest of the app</b></summary>
<br />

```mermaid
sequenceDiagram
    participant U as You
    participant S as ImageStudio
    participant A as App.tsx
    participant AI as aiService
    participant ST as storageService
    U->>S: Type prompt, press Generate
    S->>AI: generateImage(params, onProgress)
    AI-->>S: progress 15% … 95%
    AI->>ST: deductCredits(2) (only if the live render loaded)
    AI->>ST: addToHistory(asset)
    AI-->>S: asset
    S->>A: onAssetGenerated(asset)
    A->>ST: re-read history + user
    A-->>U: Updated canvas, credits and toast
```

</details>

<br />

<a id="generation"></a>
<img src="docs/headers/generation.svg" alt="07 · How Generation Works" width="100%" />

<p align="center">
  <img src="docs/pipeline.svg" alt="Generation pipeline: prompt, enhance, pace check, live render, save, with a fallback branch" width="100%" />
</p>

1. **Prompt.** Your prompt is combined with the chosen style and aspect ratio. **Magic Enhance** can append lighting and lens keywords first.
2. **Pace check.** The free Pollinations tier allows **1 image every 45 seconds per IP**. The app remembers its last live render and never asks early.
3. **Live render.** [`buildLiveAiImageUrl`](src/services/aiService.ts) builds the request (prompt, width, height, seed) and the app waits until the real image has loaded. Only then are **2 credits** charged.
4. **Fallback.** If you generate again within 45 seconds, or the service doesn't respond within 60 seconds, you get a sample image matching your style. A notice tells you how long to wait, and no credits are used.
5. **Save.** The result is added to history, ready to favorite, remix, download, or animate in the Video Studio.

> [!IMPORTANT]
> **Why the app paces itself:** when the free tier is over its limit, Pollinations sends back a "busy" notice *as an image*. A web page can't tell it apart from a real render, so the only reliable approach is to never exceed the limit.
> **For unlimited renders**, add a small server that holds a Pollinations API key and fetches images for the app. Never put a key in front-end code or image URLs.

> [!NOTE]
> **Video is simulated** in this front-end build. It shows staged progress, then plays a stock clip (from Mixkit) with your source image or a style-matched still as the thumbnail. To make it real, replace `generateVideo` in `aiService.ts` with a call to a video model API.

<br />

<a id="files"></a>
<img src="docs/headers/files.svg" alt="08 · File-by-File Guide" width="100%" />

```text
AI_Image_Creation/
├── index.html              ← page shell: fonts, SEO / social meta tags, #root
├── package.json            ← scripts and dependencies
├── vite.config.ts          ← Vite + React plugin
├── tailwind.config.js      ← brand colors, fonts, glow shadows, animations
├── postcss.config.js       ← Tailwind + Autoprefixer
├── tsconfig*.json          ← TypeScript settings (app + build tooling)
├── .oxlintrc.json          ← lint rules
├── docs/                   ← README images: banner, diagrams, GIFs, screenshots
└── src/
    ├── main.tsx            ← mounts <App /> into #root
    ├── App.tsx             ← view router + shared state
    ├── index.css           ← global styles + glass/gradient utilities
    ├── components/
    │   ├── landing/        ← 11 marketing-site sections
    │   ├── app/            ← 9 studio screens and modals
    │   ├── common/         ← 6 shared building blocks
    │   └── player/         ← custom video player
    ├── services/           ← generation, storage, prompt enhancement
    ├── data/               ← presets, plans, sample content
    └── types/              ← shared TypeScript models
```

<details open>
<summary><b>🚪 Entry & app shell</b></summary>

| File | What it does |
| --- | --- |
| [`index.html`](index.html) | The HTML page. Loads the Plus Jakarta Sans and JetBrains Mono fonts, sets the title, description, Open Graph and Twitter preview tags, an inline gradient favicon, and the `#root` element. |
| [`src/main.tsx`](src/main.tsx) | Starts React: imports global CSS and renders `<App />` inside `StrictMode`. |
| [`src/App.tsx`](src/App.tsx) | The brain of the UI. Switches between the landing site and the studio, tracks the open studio page, holds the user, history and favorites, opens modals, shows toasts, and wires up actions such as Remix, Favorite and "send image to video". |
| [`src/index.css`](src/index.css) | Tailwind layers plus custom utilities: `glass-panel`, `glass-panel-elevated`, `glass-input`, gradient text (`text-gradient`, `-cyan`, `-purple`) and `bg-radial-glow`. |

</details>

<details>
<summary><b>🌌 Landing site: <code>src/components/landing/</code></b></summary>

| File | What it does |
| --- | --- |
| [`Hero.tsx`](src/components/landing/Hero.tsx) | Opening section: headline, Start Creating / Explore buttons, trust badges, and a viewport that toggles between an 8K image and a looping 60fps video, with "Remix This" to load the prompt into the studio. |
| [`GeneratorPreview.tsx`](src/components/landing/GeneratorPreview.tsx) | An inline "try it now" generator: image/video toggle, style, ratio and quality pickers, staged progress, and a real result (paced like the studio). |
| [`ImageSection.tsx`](src/components/landing/ImageSection.tsx) | Image showcase with category chips (All, Cinematic, Realistic, Anime, 3D, Architecture, Fashion, Fantasy). |
| [`VideoSection.tsx`](src/components/landing/VideoSection.tsx) | Video showcase: four use cases plus a featured clip with camera, coherence and frame-rate stats. |
| [`ImageToVideo.tsx`](src/components/landing/ImageToVideo.tsx) | Explains image-to-motion in three steps, with selectable camera trajectories. |
| [`ExploreGallery.tsx`](src/components/landing/ExploreGallery.tsx) | Community gallery with search, media filter and Trending / Popular / Latest sort. Reused inside the studio as the Community Feed. |
| [`HowItWorks.tsx`](src/components/landing/HowItWorks.tsx) | Three-step explainer: Describe → Generate → Create & Export. |
| [`FeaturesGrid.tsx`](src/components/landing/FeaturesGrid.tsx) | Eight feature cards (image, video, image-to-video, variations, styles, speed, history, export). |
| [`PricingSection.tsx`](src/components/landing/PricingSection.tsx) | Pricing cards from `data/plans.ts` with a monthly/annual toggle and the user's current plan highlighted. |
| [`Testimonials.tsx`](src/components/landing/Testimonials.tsx) | Creator quotes from `data/testimonials.ts`. |
| [`FinalCTA.tsx`](src/components/landing/FinalCTA.tsx) | Closing call-to-action banner. |

</details>

<details>
<summary><b>🎛️ Creation Studio: <code>src/components/app/</code></b></summary>

| File | What it does |
| --- | --- |
| [`AppSidebar.tsx`](src/components/app/AppSidebar.tsx) | Left navigation in three groups: Creation Studio, Your Library, Management. Icon-only on tablets; becomes a bottom navigation bar on phones. |
| [`AppHeader.tsx`](src/components/app/AppHeader.tsx) | Top bar: back to landing, global search, credit balance with Top Up, notifications and profile. |
| [`DashboardHome.tsx`](src/components/app/DashboardHome.tsx) | Studio home: welcome, credit balance, three launchpads, "Daily Prompt Sparks" that pre-fill the studio, and recent creations. |
| [`ImageStudio.tsx`](src/components/app/ImageStudio.tsx) | The image generator: prompt, Magic Enhance, starter prompts, negative prompt, model, ratio, style presets, seed/CFG/steps, progress, and the result canvas with download, copy, regenerate and send-to-video. |
| [`VideoStudio.tsx`](src/components/app/VideoStudio.tsx) | The video generator for both Text → Video and Image → Video: reference image, camera motion, duration, motion strength, ratio, progress and the result player. |
| [`HistoryView.tsx`](src/components/app/HistoryView.tsx) | History and Favorites: search, type filters, favorite, delete, download, remix and Clear History, with an empty state. |
| [`BillingModal.tsx`](src/components/app/BillingModal.tsx) | Credit packs (500 for $9, 1,500 for $24, 5,000 for $59) and plan upgrades; updates credits in `localStorage` and celebrates purchases with a confetti burst. |
| [`SettingsModal.tsx`](src/components/app/SettingsModal.tsx) | Tabs for Developer API (token, copy, roll, cURL example), Profile & Plan, and Studio Defaults. |
| [`AuthModal.tsx`](src/components/app/AuthModal.tsx) | Sign in / sign up / forgot password, Google button and a one-click demo account. Simulated locally; no real authentication. |

</details>

<details>
<summary><b>🧩 Shared UI: <code>src/components/common/</code> and <code>player/</code></b></summary>

| File | What it does |
| --- | --- |
| [`Navbar.tsx`](src/components/common/Navbar.tsx) | Landing navigation: section links, credits pill, profile, Start Creating, and a mobile menu. Turns glassy on scroll. |
| [`Footer.tsx`](src/components/common/Footer.tsx) | Site footer with link columns and a newsletter signup. |
| [`Button.tsx`](src/components/common/Button.tsx) | Reusable button with variants (primary, secondary…), sizes, an icon slot and a loading spinner. |
| [`Modal.tsx`](src/components/common/Modal.tsx) | Base dialog used by every modal: blurred backdrop, Esc to close, and page scroll lock while open. |
| [`MediaViewerModal.tsx`](src/components/common/MediaViewerModal.tsx) | Full-screen viewer for any creation: media, creator, prompt, model, seed, CFG, steps, likes, download, favorite and Remix in Studio. |
| [`Toast.tsx`](src/components/common/Toast.tsx) | Success / error / info notifications in the corner that dismiss themselves. |
| [`CustomVideoPlayer.tsx`](src/components/player/CustomVideoPlayer.tsx) | Branded video player: play/pause, progress scrubbing, time display, mute, fullscreen, poster and an error fallback. |

</details>

<details>
<summary><b>⚙️ Services: <code>src/services/</code></b></summary>

| File | What it does |
| --- | --- |
| [`aiService.ts`](src/services/aiService.ts) | The generation engine. Builds Pollinations URLs (`buildLiveAiImageUrl`), paces live renders to the free tier (`requestLiveImage`, `liveRenderWaitSeconds`), waits for real image loads (`loadImage`), picks style-matched fallbacks (`pickStyleSample`), runs staged progress, charges credits, and saves results. Also handles video generation, image-to-video and downloads. |
| [`storageService.ts`](src/services/storageService.ts) | All persistence in `localStorage`: user profile, credits (deduct, add, plan upgrade), history (add, delete, clear, seeded with samples) and favorites. |
| [`promptEnhancer.ts`](src/services/promptEnhancer.ts) | Magic Enhance: adds a style phrase and one of several cinematic lighting / lens enhancements. Also supplies suggested prompts for image and video. |

</details>

<details>
<summary><b>🗂️ Data & types: <code>src/data/</code> and <code>src/types/</code></b></summary>

| File | What it does |
| --- | --- |
| [`data/styles.ts`](src/data/styles.ts) | The 10 style presets: name, thumbnail, prompt suffix, negative prompt and description. |
| [`data/plans.ts`](src/data/plans.ts) | The 4 pricing plans: prices, credits per month, resolution, licensing, API access and feature lists. |
| [`data/sampleCreations.ts`](src/data/sampleCreations.ts) | 8 sample images and videos that fill the gallery, showcases and starting history. |
| [`data/testimonials.ts`](src/data/testimonials.ts) | Testimonial quotes and creator details. |
| [`types/index.ts`](src/types/index.ts) | Shared models: `GeneratedAsset`, `GenerationParams`, `UserProfile`, `PricingPlan`, `StylePreset`, `AspectRatio`, `MediaType`. |

</details>

<details>
<summary><b>🛠️ Configuration & tooling</b></summary>

| File | What it does |
| --- | --- |
| [`package.json`](package.json) | Scripts (`dev`, `build`, `preview`, `lint`). Runtime deps: React 19, Lucide icons, and canvas-confetti (the billing celebration). |
| [`vite.config.ts`](vite.config.ts) | Vite with the official React plugin. |
| [`tailwind.config.js`](tailwind.config.js) | Design tokens: `brand` cyan scale, `surface` and `accent` colors, fonts, `glow-*` shadows, `float` / `shimmer` / `pulse-subtle` animations. |
| [`postcss.config.js`](postcss.config.js) | Runs Tailwind and Autoprefixer. |
| [`tsconfig.json`](tsconfig.json) · [`tsconfig.app.json`](tsconfig.app.json) · [`tsconfig.node.json`](tsconfig.node.json) | TypeScript project references for app code and build config. |
| [`.oxlintrc.json`](.oxlintrc.json) | Oxlint rules for React, TypeScript and general correctness. |
| [`.gitignore`](.gitignore) | Keeps `node_modules`, `dist`, logs and editor files out of git. |

</details>

<details>
<summary><b>🧹 Template leftovers (not used by the app)</b></summary>

These came with the Vite starter and nothing imports them. They're safe to delete.

| File | Note |
| --- | --- |
| `src/App.css` | A `.no-scrollbar` helper that isn't imported anywhere |
| `src/assets/hero.png`, `react.svg`, `vite.svg` | Starter images |
| `public/favicon.svg`, `public/icons.svg` | `index.html` uses an inline favicon instead |

</details>

<details>
<summary><b>🖼️ README assets: <code>docs/</code></b></summary>

| File | What it is |
| --- | --- |
| `docs/banner.svg` | The animated header at the top of this page |
| `docs/headers/*.svg` | Animated section titles |
| `docs/architecture.svg`, `docs/pipeline.svg` | Animated diagrams |
| `docs/flow-*.gif`, `docs/demo.gif` | Walkthrough recordings |
| `docs/screenshots/*.png` | Screenshots of every screen |

</details>

<br />

<a id="design"></a>
<img src="docs/headers/design.svg" alt="09 · Design System" width="100%" />

<table>
<tr>
<td valign="top">

| Token | Value | Used for |
| --- | --- | --- |
| ![#06080D](https://img.shields.io/badge/-06080D-06080D?style=flat-square) | `#06080D` | Page background |
| ![#0F121B](https://img.shields.io/badge/-0F121B-0F121B?style=flat-square) | `#0F121B` | Cards (`surface.card`) |
| ![#00F0FF](https://img.shields.io/badge/-00F0FF-00F0FF?style=flat-square) | `#00F0FF` | Brand cyan, primary actions |
| ![#8B5CF6](https://img.shields.io/badge/-8B5CF6-8B5CF6?style=flat-square) | `#8B5CF6` | Accent violet, video features |
| ![#10B981](https://img.shields.io/badge/-10B981-10B981?style=flat-square) | `#10B981` | Accent emerald, image-to-video |
| ![#EC4899](https://img.shields.io/badge/-EC4899-EC4899?style=flat-square) | `#EC4899` | Accent pink, favorites |

</td>
<td valign="top">

| Element | Choice |
| --- | --- |
| Display / UI font | **Plus Jakarta Sans** |
| Code / data font | **JetBrains Mono** |
| Surfaces | Frosted glass panels with thin white borders |
| Depth | Cyan and violet glow shadows |
| Motion | `float`, `shimmer` and soft pulse animations |
| Icons | [Lucide](https://lucide.dev) |

</td>
</tr>
</table>

<br />

<a id="roadmap"></a>
<img src="docs/headers/roadmap.svg" alt="10 · Roadmap and Contributing" width="100%" />

### 🗺️ Roadmap

- [x] Text-to-Image studio with 10 style presets
- [x] Live image rendering with free-tier pacing and honest fallback
- [x] Video studio with camera motion controls
- [x] History, favorites, community feed and media viewer
- [x] Credits, pricing, billing and settings UI
- [ ] Server proxy with a Pollinations API key (removes the 45-second limit)
- [ ] Real text-to-video / image-to-video model
- [ ] Real accounts, payments and cloud-synced history

### 🤝 Contributing

1. Fork the repo and create a branch: `git checkout -b feature/my-idea`
2. Make your change, then run `npm run lint` and `npm run build`
3. Commit with a clear message and open a Pull Request with a screenshot of the change

<br />

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00F0FF,100:8B5CF6&height=120&section=footer" alt="" width="100%" />

**Built with ⚡ React, TypeScript and Tailwind.** If you like it, leave a ⭐

</div>
