/**
 * Azman Sikander Khan Niazi — Full Media Portfolio Configuration & Content
 * Includes all 15 optimized playable videos + all 32 optimized images/decks/screenshots.
 */

window.PORTFOLIO_DATA = {
  profile: {
    shortName: "Azman Niazi",
    fullName: "Azman Sikander Khan Niazi",
    role: "Digital Marketing Specialist & Multimedia Content Creator",
    tagline:
      "Content creator and digital marketer driving brand growth through high-impact visuals, Meta Business Suite, and Google Ads.",
    location: "Rawalpindi, Pakistan",
    languages: ["English", "Urdu", "Pashto"],
    availability: "Available for Projects & Roles",
    portrait: "assets/azman-portrait.jpg",
    introCardImage: "assets/media/intro/introduction.jpg",
    email: "azman.niazi@gmail.com",
    phoneDisplay: "0312-2800200",
    phoneHref: "+923122800200",
    whatsappHref:
      "https://wa.me/923122800200?text=Hi%20Azman%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect!",
    portfolioUrl: "https://farooq831.github.io/azman_Portfolio/",
    qrImage: "assets/portfolio-qr.svg",
    // Silent in-browser form delivery via FormSubmit (no API key needed; Azman confirms once via email on first submission).
    formEndpoint: "https://formsubmit.co/ajax/azman.niazi@gmail.com",
    cvUrl: "assets/Azman-Sikander-Khan-Niazi-CV.pdf",
    socials: [
      {
        id: "email",
        label: "Email",
        href: "mailto:azman.niazi@gmail.com",
        handle: "azman.niazi@gmail.com",
      },
      {
        id: "whatsapp",
        label: "WhatsApp",
        href: "https://wa.me/923122800200?text=Hi%20Azman%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect!",
        handle: "+92 312-2800200",
      },
      {
        id: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/azman.niazi/",
        handle: "@azman.niazi",
      },
      {
        id: "youtube",
        label: "YouTube",
        href: "https://youtube.com/@azmanniazi",
        handle: "@azmanniazi",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/azman-niazi-3a5733222/",
        handle: "Azman Niazi",
      },
    ],
  },

  hero: {
    kicker: "Open to Full-Time, Freelance & Brand Growth Collaborations",
    subheadline:
      "Visual storyteller, video producer, and performance marketer scaling brands through creative direction, paid social & search ads, influencer marketing, and AI-assisted content.",
    kpis: [
      { value: 1, prefix: "+", suffix: "", label: "Years of\nExperience" },
      { value: "Many", prefix: "", suffix: "", label: "International\nPaid Ads" },
      { value: "100's of", prefix: "", suffix: "", label: "Video Reels\n& Edits" },
      { value: 496, prefix: "", suffix: "K+", label: "Peak Monthly\nVideo Views" },
    ],
    pillars: [
      {
        id: "strategy",
        theme: "coral",
        title: "CONTENT STRATEGY &\nCREATIVE DIRECTION",
        description:
          "Scriptwriting, storyboarding, brand communication & multi-platform campaign planning.",
        scrollTarget: "creative-studio",
        tabTarget: "strategy",
        icon: "layers",
      },
      {
        id: "marketing",
        theme: "lime",
        title: "CONTENT CREATION &\nDIGITAL MARKETING",
        description:
          "Short & long-form video production, graphic design, Meta & Google Ads, email & influencer campaigns.",
        scrollTarget: "reels",
        tabTarget: "all",
        icon: "grid",
      },
    ],
  },

  // Brand & Newsroom Trust Marquee + Collaborator Highlights
  trustBrands: [
    { name: "New Dawn Innovations", tag: "35+ Countries · Marketing Exec" },
    { name: "SKANS School System", tag: "Marketing Officer · Video & Ads" },
    { name: "HUM News", tag: "National Newsroom · Digital Reels" },
    { name: "PTV World", tag: "Current Affairs · Broadcast" },
    { name: "Pakistan Observer", tag: "Digital & App Media" },
    { name: "SZABIST Islamabad", tag: "B.S. Media Sciences" },
  ],

  testimonials: [
    {
      quote:
        "Azman bridges creative production and performance marketing seamlessly—taking a campaign from script and shoot straight into high-converting Meta Ads.",
      author: "Institutional Campaign Collaboration",
      role: "Marketing & Admissions Growth · SKANS School",
      badge: "Video + Paid Ads",
    },
    {
      quote:
        "Fast newsroom turnaround with sharp editorial instincts. Consistently delivered clean short-form reels and breaking digital updates under live deadlines.",
      author: "Digital Newsroom Desk",
      role: "Broadcast & Digital Media · HUM News / PTV",
      badge: "Newsroom Speed",
    },
    {
      quote:
        "Reliable across 35+ international markets—balancing influencer outreach, Meta Ads testing, YouTube SEO, and email segmentation in one workflow.",
      author: "Global Growth Team",
      role: "International Campaigns · New Dawn Innovations",
      badge: "35+ Countries",
    },
  ],

  // Clear Service & Retainer Packages for Clients
  services: [
    {
      id: "svc-reels",
      title: "Short-Form Video & Reels Retainer",
      tag: "Most Popular",
      accent: "coral",
      summary:
        "End-to-end vertical video production engineered for hook retention, shares, and brand authority on Instagram, TikTok, and YouTube Shorts.",
      deliverables: [
        "Scripting, 3-second hook ideation & storyboarding",
        "Premiere Pro, CapCut & DaVinci Resolve color grading",
        "Kinetic captions, sound design & 9:16 + 16:9 exports",
      ],
      inquiryType: "Freelance / Video & UGC",
      briefPrefill:
        "Hi Azman, I'm interested in your Short-Form Video & Reels Retainer. Here's a quick overview of my brand and monthly reel volume:",
    },
    {
      id: "svc-ads",
      title: "Paid Social & Google Ads Growth",
      tag: "ROI Focused",
      accent: "lime",
      summary:
        "Full-funnel Meta Ads Manager & Google Ads campaigns pairing scroll-stopping video creatives with disciplined audience & budget optimization.",
      deliverables: [
        "Meta Business Suite & Google Ads campaign setup",
        "Creative A/B testing (hooks, formats & CTAs)",
        "Weekly reach, CPL, CTR & ROAS optimization",
      ],
      inquiryType: "Paid Ads & Growth",
      briefPrefill:
        "Hi Azman, I'd like to book your Paid Social & Google Ads Growth package. My target market and monthly ad budget are:",
    },
    {
      id: "svc-smm",
      title: "Full-Stack Social Media Management",
      tag: "All-in-One",
      accent: "neutral",
      summary:
        "Complete multi-platform brand presence—content calendars, Canva/Illustrator visuals, YouTube SEO, influencer outreach, and email marketing.",
      deliverables: [
        "Instagram, Facebook, LinkedIn & YouTube management",
        "YouTube SEO titles, descriptions & CTR thumbnails",
        "Influencer outreach & segmented email campaigns",
      ],
      inquiryType: "Social Media Management",
      briefPrefill:
        "Hi Azman, I'm looking for Full-Stack Social Media Management for my brand. Here are our active channels and goals:",
    },
  ],

  // Real Instagram & Meta Insights Achievement Proof Cards
  achievements: [
    {
      id: "viewership-peak",
      title: "Viewership",
      metric: "496.5K Views",
      metricSub: "29 Sep – 28 Oct",
      headline: "496.5K+ monthly views (~500K peak) across 69 published assets",
      context:
        "Instagram Insights · Short-Form Reels & Video · Retention-focused pacing, kinetic captions, and trend-aligned storytelling drove nearly half a million monthly views.",
      platform: "Instagram Professional Dashboard",
      format: "Monthly Reach & Viewership",
      screenshot: "assets/media/achievements/viewership-496k.jpg",
      breakdown: {
        summary:
          "Built a high-velocity monthly content calendar of 69 published assets combining crisp editorial pacing, sound design, and culturally resonant hooks.",
        highlights: [
          "Delivered 496,500+ verified views between 29 Sep and 28 Oct.",
          "Engineered fast-cut narrative structures in Premiere Pro & CapCut for strong completion rates.",
          "Paired consistent organic publishing with selective paid boosts on top-performing reels.",
        ],
        stats: [
          { label: "30-Day Views", value: "496.5K" },
          { label: "Content Shared", value: "69 Posts" },
          { label: "Window", value: "Sep 29 – Oct 28" },
        ],
      },
    },
    {
      id: "followers-growth",
      title: "Followers",
      metric: "+499 Net",
      metricSub: "+54.7% Growth",
      headline: "Added +553 follows (+499 net followers) in 30 days",
      context:
        "Instagram Audience Insights · Grew account by +54.7% in October (Oct 10 – Nov 8) with strong 25–44 decision-maker audience demographics.",
      platform: "Instagram Audience Dashboard",
      format: "Organic + Paid Growth",
      screenshot: "assets/media/achievements/followers-499.jpg",
      breakdown: {
        summary:
          "Turned viral video impressions into durable community growth with repeatable brand formats and clear profile conversion pathways.",
        highlights: [
          "Generated +553 total follows (+499 net new followers) within 30 days, lifting total followers by +54.7%.",
          "Attracted high-value parent & adult demographics (73% aged 25–44).",
          "Tracked retention and follow-per-reach metrics weekly to double down on winning topics.",
        ],
        stats: [
          { label: "Total Follows", value: "+553" },
          { label: "Net Growth", value: "+499 (+54.7%)" },
          { label: "Core Age Group", value: "25–44 (73%)" },
        ],
      },
    },
    {
      id: "meta-ads-scale",
      title: "Meta Ads & Viral Reel",
      metric: "99.9K Views",
      metricSub: "Single 9s Reel · 300K / 6K Monthly",
      headline: "99,899 views on a single 9s reel · 300K views on PKR 6K monthly budget",
      context:
        "Meta Ads Manager · 55,814 Reach, 1,511 Interactions, 1.2K Likes & 266 Shares on one 9-second creative; scaled across campaigns to 300K views on a PKR 6K monthly budget.",
      platform: "Meta Ads Manager & Reels Insights",
      format: "High-ROI Paid Video",
      screenshot: "assets/media/achievements/meta-ads-99k.jpg",
      breakdown: {
        summary:
          "Planned, edited, and managed high-efficiency Meta Ads video campaigns engineered for maximum qualified reach under a lean PKR 6,000 monthly budget.",
        highlights: [
          "Single 9-second reel captured 99,899 views, 55,814 reach, 1,200+ likes, and 266 shares.",
          "Scaled full campaign performance to 300,000+ views on a PKR 6,000 monthly budget.",
          "Tested 3-second visual hooks and custom/lookalike audiences inside Meta Business Suite.",
        ],
        stats: [
          { label: "Single Reel Views", value: "99,899" },
          { label: "Monthly Budget", value: "PKR 6K / mo" },
          { label: "Campaign Scale", value: "300K Views" },
        ],
      },
    },
    {
      id: "followed-per-ad",
      title: "Followed",
      metric: "187 Follows",
      metricSub: "Single Ad Record",
      headline: "Highest followers gained per single ad (187 direct follows)",
      context:
        "Paid Social Acquisition · 18,667 views, 11,630 reach, 440 interactions, and 187 direct profile follows from a single high-converting ad creative.",
      platform: "Meta Business Suite Insights",
      format: "Single-Ad Conversion",
      screenshot: "assets/media/achievements/followed-187.jpg",
      breakdown: {
        summary:
          "Crafted a standout single-ad creative combining high-value messaging with clean visual direction, setting the account's best follower acquisition rate per ad.",
        highlights: [
          "Converted 187 direct profile follows from 11,630 reach on a single paid ad.",
          "Generated 440 total interactions (359 likes, 24 shares, 22 comments, 21 saves).",
          "Lowered cost-per-follower by tightening interest targeting and mobile-first framing.",
        ],
        stats: [
          { label: "Direct Follows", value: "187" },
          { label: "Views / Reach", value: "18.6K / 11.6K" },
          { label: "Interactions", value: "440" },
        ],
      },
    },
  ],

  // All 15 Real Playable Videos (Optimized H.264 MP4 + Instant Poster Thumbnails)
  videos: [
    {
      id: "dd-admission-ad",
      category: "motion",
      categoryLabel: "Paid Ad & Motion",
      client: "SKANS School",
      title: "Admissions Open — iMessage Hook Ad Reel",
      duration: "0:18",
      badge: "Featured Ad",
      featured: true,
      videoUrl: "assets/media/videos/dd-admission-ad.mp4",
      posterUrl: "assets/media/posters/dd-admission-ad.jpg",
      tools: ["Premiere Pro", "Motion UI", "Meta Ads"],
      description:
        "Scroll-stopping paid social ad opening with a relatable iMessage parent inquiry hook, engineered for immediate thumb-stop retention and admissions inquiries.",
    },
    {
      id: "ndi-reel-1",
      category: "ndi",
      categoryLabel: "NDI Global",
      client: "New Dawn Innovations",
      title: "Cozy Morning Pour — Floral Kettle Reel",
      duration: "0:22",
      badge: "35+ Countries",
      featured: true,
      videoUrl: "assets/media/videos/ndi-reel-1.mp4",
      posterUrl: "assets/media/posters/ndi-reel-1.jpg",
      tools: ["Premiere Pro", "Color Grading", "Instagram Reels"],
      description:
        "Warm aesthetic lifestyle reel crafted for international audiences across 35+ countries—pairing cozy morning lighting, smooth pours, and delicate serif overlays to showcase floral kitchenware.",
    },
    {
      id: "skans-back-to-school",
      category: "skans",
      categoryLabel: "SKANS Campus",
      client: "SKANS School",
      title: "Back to the Squad — Campus Transition Reel",
      duration: "0:25",
      badge: "Campus Hit",
      featured: true,
      videoUrl: "assets/media/videos/skans-back-to-school.mp4",
      posterUrl: "assets/media/posters/skans-back-to-school.jpg",
      tools: ["Directing", "Filming", "CapCut & Premiere Pro"],
      description:
        "High-energy back-to-school campus reel blending rhythmic beat-synced cuts, student charisma, and punchy on-screen captions.",
    },
    {
      id: "skans-maam-samara",
      category: "skans",
      categoryLabel: "SKANS Campus",
      client: "SKANS School",
      title: "Studio Interview — Ma'am Samara Ep. 3.2",
      duration: "0:59",
      badge: "Hosted Edit",
      featured: true,
      videoUrl: "assets/media/videos/skans-maam-samara.mp4",
      posterUrl: "assets/media/posters/skans-maam-samara.jpg",
      tools: ["On-Camera Host", "Studio Lighting", "Premiere Pro"],
      description:
        "Full-cycle studio interview production—hosted, directed, and edited into a tight sub-60-second vertical episode built for high completion rates.",
    },
    {
      id: "ndi-reel-2",
      category: "ndi",
      categoryLabel: "NDI Global",
      client: "New Dawn Innovations",
      title: "Candlelit Autumn Kitchen — IGC Product Reel",
      duration: "0:28",
      badge: "IGC Edit",
      videoUrl: "assets/media/videos/ndi-reel-2.mp4",
      posterUrl: "assets/media/posters/ndi-reel-2.jpg",
      tools: ["DaVinci Resolve", "Sound Design", "Instagram"],
      description:
        "Sensory kitchen preparation sequence designed for organic saves and shares, highlighting artisan tableware and warm seasonal styling.",
    },
    {
      id: "ndi-reel-3",
      category: "ndi",
      categoryLabel: "NDI Global",
      client: "New Dawn Innovations",
      title: "Warm Morning Ritual — Floral Toaster Story",
      duration: "0:46",
      badge: "Storytelling",
      videoUrl: "assets/media/videos/ndi-reel-3.mp4",
      posterUrl: "assets/media/posters/ndi-reel-3.jpg",
      tools: ["Premiere Pro", "Pacing", "Influencer IGC"],
      description:
        "Longer-form vertical product story transforming creator footage into a cozy, aspirational morning routine narrative.",
    },
    {
      id: "ndi-reel-4",
      category: "ndi",
      categoryLabel: "NDI Global",
      client: "New Dawn Innovations",
      title: "Moody Product Spotlight — Botanical Toaster",
      duration: "0:20",
      badge: "Product Ad",
      videoUrl: "assets/media/videos/ndi-reel-4.mp4",
      posterUrl: "assets/media/posters/ndi-reel-4.jpg",
      tools: ["Color Grading", "Premiere Pro", "Meta Ads"],
      description:
        "Cinematic close-up product showcase utilizing rich shadows and tactile detail shots to elevate perceived brand value.",
    },
    {
      id: "ndi-reel-5",
      category: "ndi",
      categoryLabel: "NDI Global",
      client: "New Dawn Innovations",
      title: "Whimsical Tea Table — Editorial Montage",
      duration: "0:19",
      badge: "Aesthetic",
      videoUrl: "assets/media/videos/ndi-reel-5.mp4",
      posterUrl: "assets/media/posters/ndi-reel-5.jpg",
      tools: ["CapCut", "Typography", "IG Reels"],
      description:
        "Editorial slow-living montage with delicate hook copy tailored for high-affinity lifestyle audiences across international markets.",
    },
    {
      id: "ndi-reel-6",
      category: "ndi",
      categoryLabel: "NDI Global",
      client: "New Dawn Innovations",
      title: "Cozy Autumn Window — Atmospheric Brand Reel",
      duration: "0:14",
      badge: "Short Loop",
      videoUrl: "assets/media/videos/ndi-reel-6.mp4",
      posterUrl: "assets/media/posters/ndi-reel-6.jpg",
      tools: ["Premiere Pro", "Reel Loops", "IG Growth"],
      description:
        "Ultra-tight 14-second looping brand mood piece engineered to maximize replay ratio and organic algorithm discovery.",
    },
    {
      id: "skans-contrast-campus",
      category: "skans",
      categoryLabel: "SKANS Campus",
      client: "SKANS School",
      title: "7:00 AM vs 8:00 AM — Split-Screen Contrast",
      duration: "0:28",
      badge: "Creative Cut",
      videoUrl: "assets/media/videos/skans-contrast-campus.mp4",
      posterUrl: "assets/media/posters/skans-contrast-campus.jpg",
      tools: ["Split-Screen Edit", "Premiere Pro", "Directing"],
      description:
        "Clever top/bottom split-screen storytelling contrasting quiet early-morning hallways against the burst of student energy at 8:00 AM.",
    },
    {
      id: "skans-lava-activity",
      category: "skans",
      categoryLabel: "SKANS Campus",
      client: "SKANS School",
      title: "Glowing Lava Lamp — Hands-On STEM Reel",
      duration: "0:29",
      badge: "Visual Hook",
      videoUrl: "assets/media/videos/skans-lava-activity.mp4",
      posterUrl: "assets/media/posters/skans-lava-activity.jpg",
      tools: ["Low-Light Filming", "Color Grade", "CapCut"],
      description:
        "High-contrast darkroom science experiment shot and edited for instant visual curiosity and parent engagement.",
    },
    {
      id: "skans-experiences-vs-ai",
      category: "skans",
      categoryLabel: "SKANS Campus",
      client: "SKANS School",
      title: "School Experiences vs. AI — Narrative Short",
      duration: "0:50",
      badge: "Featured Reel",
      featured: true,
      videoUrl: "assets/media/videos/skans-experiences-vs-ai.mp4",
      posterUrl: "assets/media/posters/skans-experiences-vs-ai.jpg",
      tools: ["Scriptwriting", "Storyboarding", "Premiere Pro"],
      description:
        "Concept-driven narrative reel contrasting real human classroom connection against artificial intelligence—scripted, filmed, and edited end to end.",
    },
    {
      id: "skans-road-closures",
      category: "skans",
      categoryLabel: "SKANS Campus",
      client: "SKANS School",
      title: "Road Closures & Campus Update — Field Reel",
      duration: "1:06",
      badge: "Field Shoot",
      videoUrl: "assets/media/videos/skans-road-closures.mp4",
      posterUrl: "assets/media/posters/skans-road-closures.jpg",
      tools: ["Field Production", "Voiceover", "Premiere Pro"],
      description:
        "Timely community-focused on-location video turning a local road-closure challenge into clear, engaging parent communication.",
    },
    {
      id: "dd-end-screen",
      category: "motion",
      categoryLabel: "Paid Ad & Motion",
      client: "Brand Motion",
      title: "Kinetic Glitch Logo Reveal — End Screen",
      duration: "0:11",
      badge: "Motion GFX",
      videoUrl: "assets/media/videos/dd-end-screen.mp4",
      posterUrl: "assets/media/posters/dd-end-screen.jpg",
      tools: ["Motion Graphics", "Sound Design", "Premiere Pro"],
      description:
        "High-energy animated end screen with glitch transitions and punchy brand reveal for consistent video outro branding.",
    },
    {
      id: "dd-outro-2",
      category: "motion",
      categoryLabel: "Paid Ad & Motion",
      client: "SKANS Schools",
      title: "Clean Institutional Brand Outro 2.0",
      duration: "0:04",
      badge: "Logo Sting",
      videoUrl: "assets/media/videos/dd-outro-2.mp4",
      posterUrl: "assets/media/posters/dd-outro-2.jpg",
      tools: ["Logo Animation", "Illustrator", "Premiere Pro"],
      description:
        "Crisp 4-second animated brand outro designed for rapid drop-in across vertical reels and institutional promos.",
    },
  ],

  // Creative Direction (3 slides) + Marketing Strategy (4 slides) + Intro Story Card (1) = 8 Brand Slides
  strategyDecks: [
    {
      id: "intro-card",
      deck: "Introduction",
      slideNum: "INTRO",
      title: "Meet Azman — Storyteller & Performance Marketer",
      caption:
        "Bridging high-impact creative production (Premiere Pro, DaVinci Resolve) with data-driven Meta Ads, Google Ads, and YouTube SEO.",
      image: "assets/media/intro/introduction.jpg",
    },
    {
      id: "cd-01",
      deck: "Creative Direction",
      slideNum: "01 / 03",
      title: "Core Positioning — The Full-Stack Creative Marketer",
      caption:
        "Bridging aesthetic visual storytelling with hard performance metrics to drive both brand loyalty and bottom-line growth.",
      image: "assets/media/strategy/cd-01.jpg",
    },
    {
      id: "cd-02",
      deck: "Creative Direction",
      slideNum: "02 / 03",
      title: "Three Content Pillars",
      caption:
        "Creative Production & BTS · Performance Marketing & ROI Case Studies · Brand Identity & Graphic Design.",
      image: "assets/media/strategy/cd-02.jpg",
    },
    {
      id: "cd-03",
      deck: "Creative Direction",
      slideNum: "03 / 03",
      title: "Visual Style, Voice & Content Formats",
      caption:
        "Bold charcoal & burnt orange aesthetic, sharp data-informed voice, 30–60s kinetic Reels, and striking carousels.",
      image: "assets/media/strategy/cd-03.jpg",
    },
    {
      id: "ms-01",
      deck: "Marketing Strategy",
      slideNum: "01 / 04",
      title: "The 5-Step Growth Framework",
      caption:
        "Audit & Insight → Positioning & Goals → Creative & Content → Paid/Organic Distribution → Measure & Optimize.",
      image: "assets/media/strategy/ms-01.jpg",
    },
    {
      id: "ms-02",
      deck: "Marketing Strategy",
      slideNum: "02 / 04",
      title: "Full-Funnel Plan — One Audience, Four Stages",
      caption:
        "Awareness (Reels & Meta reach) → Consideration (Carousels & retargeting) → Conversion (Leads & Search) → Retention (LTV & lookalikes).",
      image: "assets/media/strategy/ms-02.jpg",
    },
    {
      id: "ms-03",
      deck: "Marketing Strategy",
      slideNum: "03 / 04",
      title: "Channel Playbook — Right Tool for Each Job",
      caption:
        "Meta Ads Manager, Google Ads, YouTube SEO, and Organic Short-Form governed by a strict one-variable creative testing rule.",
      image: "assets/media/strategy/ms-03.jpg",
    },
    {
      id: "ms-04",
      deck: "Marketing Strategy",
      slideNum: "04 / 04",
      title: "Measure & Scale — Data Decides Next Steps",
      caption:
        "Weekly testing cadence across Reach, CTR, CPC, CPL, Conversion Rate, and ROAS—scaling winners and cutting waste.",
      image: "assets/media/strategy/ms-04.jpg",
    },
  ],

  // All 5 Digital Designs & Brand Graphics
  designs: [
    {
      id: "design-robotics",
      title: "Admissions Open — Robotics Achievement Campaign",
      category: "Admissions Poster",
      client: "SKANS Schools",
      image: "assets/media/designs/admissions-robotics.jpg",
      caption:
        "High-converting student spotlight poster celebrating 4th Position at EEECI Robotics Competition to drive admissions trust.",
    },
    {
      id: "design-aecha",
      title: "AECHS Campus — SSC-II High Achievers Board",
      category: "Results Graphics",
      client: "SKANS School System",
      image: "assets/media/designs/aecha-result.jpg",
      caption:
        "Structured multi-portrait celebratory social poster highlighting board exam top scorers with crisp visual hierarchy.",
    },
    {
      id: "design-fathers-day",
      title: "Happy Father's Day — Brand Tribute Visual",
      category: "Seasonal Social",
      client: "SKANS Group",
      image: "assets/media/designs/fathers-day.jpg",
      caption:
        "Custom illustrated vector silhouette tribute uniting all five SKANS institutional sub-brands in a clean footer lockup.",
    },
    {
      id: "design-quote",
      title: "Editorial Quote Card — Branded Watermark Series",
      category: "Social Template",
      client: "SKANS Schools",
      image: "assets/media/designs/skans-quote.jpg",
      caption:
        "Clean repeatable typography template built for consistent organic engagement and high save rates on Instagram & Facebook.",
    },
    {
      id: "design-logo",
      title: "SKANS Schools — Refined Emblem & Brand Lockup",
      category: "Logo & Identity",
      client: "SKANS Schools",
      image: "assets/media/designs/skans-logo.png",
      darkCanvas: true,
      caption:
        "Clean circular navy-and-gold digital emblem formatted for social avatars, video outros, and digital campaign lockups.",
    },
  ],

  // All 14 High-Res Event & Campus Photography Shots
  photography: [
    { id: "photo-01", title: "Curiosity Behind the Stack", tag: "Portrait", image: "assets/media/photography/photo-01.jpg", aspect: "portrait" },
    { id: "photo-02", title: "Digital Admissions Desk", tag: "Editorial", image: "assets/media/photography/photo-02.jpg", aspect: "landscape" },
    { id: "photo-03", title: "Focused Classroom Moment", tag: "Candid", image: "assets/media/photography/photo-03.jpg", aspect: "landscape" },
    { id: "photo-04", title: "Through the Play Tunnel", tag: "Brand Frame", image: "assets/media/photography/photo-04.jpg", aspect: "portrait" },
    { id: "photo-05", title: "Montessori Building Joy", tag: "Campus Life", image: "assets/media/photography/photo-05.jpg", aspect: "landscape" },
    { id: "photo-06", title: "Framed in Discovery", tag: "Creative Angle", image: "assets/media/photography/photo-06.jpg", aspect: "portrait" },
    { id: "photo-07", title: "Hands-On Biology Lab", tag: "STEM Feature", image: "assets/media/photography/photo-07.jpg", aspect: "landscape" },
    { id: "photo-08", title: "Natural Light Study", tag: "Portrait", image: "assets/media/photography/photo-08.jpg", aspect: "portrait" },
    { id: "photo-09", title: "Playground Energy", tag: "Action Shot", image: "assets/media/photography/photo-09.jpg", aspect: "portrait" },
    { id: "photo-10", title: "Senior Classroom Focus", tag: "Editorial", image: "assets/media/photography/photo-10.jpg", aspect: "portrait" },
    { id: "photo-11", title: "Green Day Celebration", tag: "Event Media", image: "assets/media/photography/photo-11.jpg", aspect: "landscape" },
    { id: "photo-12", title: "Warm Studio Expression", tag: "Close-Up", image: "assets/media/photography/photo-12.jpg", aspect: "portrait" },
    { id: "photo-13", title: "Ready to Learn", tag: "Campus Story", image: "assets/media/photography/photo-13.jpg", aspect: "landscape" },
    { id: "photo-14", title: "Collaborative Classroom", tag: "Group Shot", image: "assets/media/photography/photo-14.jpg", aspect: "landscape" },
  ],

  experience: [
    {
      company: "New Dawn Innovations",
      role: "Marketing Executive",
      period: "Dec 2026 – Present",
      current: true,
      location: "International · 35+ Countries",
      summary:
        "Develop and execute international digital marketing strategies across 35+ countries, aligning campaigns with regional audiences, market requirements, and brand objectives.",
      bullets: [
        "Plan and manage Meta advertising campaigns targeting multiple international markets, focusing on brand awareness, audience reach, engagement, and campaign performance.",
        "Plan, develop, and execute email marketing campaigns to strengthen audience engagement, nurture leads, and support conversions.",
        "Lead influencer outreach, initiate partnership discussions, negotiate potential collaborations, and manage ongoing communication to establish strategic brand partnerships.",
      ],
      tags: ["35+ Countries", "International Meta Ads", "Influencer Partnerships", "Email Marketing", "YouTube SEO"],
    },
    {
      company: "SKANS School",
      role: "Marketing Officer",
      period: "Mar 2026 – Dec 2026",
      current: false,
      location: "Rawalpindi / Islamabad",
      summary:
        "Directed multi-platform social media strategy, full-cycle video production, event media coverage, graphic design, and paid acquisition across Meta & Google Ads.",
      bullets: [
        "Executed multi-platform social media strategy across Facebook, Instagram, and LinkedIn to grow brand visibility and engagement.",
        "Managed end-to-end video production—scripting, storyboarding, directing, filming, and editing both short-form reels and long-form institutional content.",
        "Handled on-site event photography & videography, designed cohesive digital posters and web assets, and scaled reach via Meta Business Suite and Google Ads.",
      ],
      tags: ["Video Direction & Editing", "Meta Business Suite", "Google Ads", "Graphic Design", "Event Media"],
    },
    {
      company: "HUM News (News Department)",
      role: "Digital Media Intern",
      period: "May 2025 – Jul 2025",
      current: false,
      location: "Islamabad",
      summary:
        "Produced fast-turnaround digital news stories, short-form reels, and breaking coverage inside a high-velocity national newsroom.",
      bullets: [
        "Published engaging digital news content across online and social channels under real-time newsroom deadlines.",
        "Edited short-form news videos and reels while crafting sharp headlines, captions, and scripts aligned with digital editorial standards.",
        "Coordinated closely with reporters and desk editors to support timely updates and live breaking news coverage.",
      ],
      tags: ["Short-Form News Reels", "Breaking News", "Scriptwriting", "Digital Publishing"],
    },
    {
      company: "Pakistan Observer",
      role: "Digital Media & App Development (Project-Based)",
      period: "Sep 2024 – Oct 2024",
      current: false,
      location: "Islamabad",
      summary:
        "Produced and visually optimized digital news assets tailored for web platforms and app-based news distribution.",
      bullets: [
        "Produced and edited engaging digital news content tailored specifically for web and mobile platforms.",
        "Optimized visual content presentation to strengthen audience retention and engagement.",
        "Supported coordination and timely content delivery across app-based news channels.",
      ],
      tags: ["Mobile News Content", "Visual Optimization", "App Content Coordination"],
    },
    {
      company: "Pakistan Television Corporation (PTV)",
      role: "Intern — Current Affairs & PTV World",
      period: "Jul 2024 – Aug 2024",
      current: false,
      location: "Islamabad",
      summary:
        "Contributed to broadcast journalism, editorial verification, and current affairs program production at Pakistan's national broadcaster.",
      bullets: [
        "Assisted with broadcast news reporting, scriptwriting, and segment editing for Current Affairs & PTV World.",
        "Conducted editorial fact-checking and daily trend tracking to support live broadcast accuracy.",
        "Supported program producers with studio coordination and show production preparation.",
      ],
      tags: ["Broadcast Journalism", "Fact-Checking", "Program Production", "Trend Tracking"],
    },
    {
      company: "NUST",
      role: "Data Entry Specialist Intern",
      period: "Aug 2020",
      current: false,
      location: "Islamabad",
      summary:
        "Managed structured institutional data entry, digital record organization, and confidential reporting workflows.",
      bullets: [
        "Executed high-accuracy structured data entry and systematic reporting.",
        "Organized digital records and maintained strict data confidentiality standards.",
      ],
      tags: ["Data Organization", "Reporting", "Confidentiality"],
    },
  ],

  tools: [
    { name: "Adobe Premiere Pro", subtitle: "Video Editing & Post-Production", category: "video", badge: "Pr", bg: "#1F143A", fg: "#9999FF", border: "rgba(153, 153, 255, 0.35)" },
    { name: "CapCut", subtitle: "Short-Form Reels & Motion Cuts", category: "video", badge: "CC", bg: "#17181C", fg: "#FFFFFF", border: "rgba(255, 255, 255, 0.22)", iconType: "capcut" },
    { name: "DaVinci Resolve", subtitle: "Color Grading & Cinema Editing", category: "video", badge: "DR", bg: "#161B26", fg: "#5CE1E6", border: "rgba(92, 225, 230, 0.3)", iconType: "davinci" },
    { name: "Adobe Photoshop", subtitle: "Photo Retouching & Thumbnails", category: "design", badge: "Ps", bg: "#001E36", fg: "#31A8FF", border: "rgba(49, 168, 255, 0.35)" },
    { name: "Adobe Illustrator", subtitle: "Vector Graphics & Brand Assets", category: "design", badge: "Ai", bg: "#330000", fg: "#FF9A00", border: "rgba(255, 154, 0, 0.35)" },
    { name: "Canva", subtitle: "Social Carousels & Ad Creatives", category: "design", badge: "Cv", bg: "#0D2B38", fg: "#00C4CC", border: "rgba(0, 196, 204, 0.35)", iconType: "canva" },
    { name: "Meta Business Suite", subtitle: "Social Publishing & Insights", category: "ads", badge: "MB", bg: "#0F1E3A", fg: "#0082FB", border: "rgba(0, 130, 251, 0.35)", iconType: "meta" },
    { name: "Meta Ads Manager", subtitle: "Paid Social Scaling & Funnels", category: "ads", badge: "MA", bg: "#112240", fg: "#4EA1FF", border: "rgba(78, 161, 255, 0.35)", iconType: "adsmanager" },
    { name: "Google Ads", subtitle: "Search, Display & Video Campaigns", category: "ads", badge: "GA", bg: "#1B222C", fg: "#FBBC04", border: "rgba(251, 188, 4, 0.35)", iconType: "googleads" },
    { name: "YouTube Studio", subtitle: "YouTube SEO, Retention & Analytics", category: "ads", badge: "YT", bg: "#2D0E0E", fg: "#FF3B30", border: "rgba(255, 59, 48, 0.35)", iconType: "youtube" },
    { name: "ChatGPT & AI Writing", subtitle: "Script Ideation & Copy Assistance", category: "ai", badge: "AI", bg: "#122922", fg: "#10A37F", border: "rgba(16, 163, 127, 0.35)", iconType: "aiwrite" },
    { name: "AI Video Generation", subtitle: "AI B-Roll & Concept Visuals", category: "ai", badge: "AV", bg: "#2B1810", fg: "#F46C38", border: "rgba(244, 108, 56, 0.4)", iconType: "aivideo" },
    { name: "Dropbox", subtitle: "IGC Library & Media Asset Vaults", category: "ai", badge: "DB", bg: "#0D2042", fg: "#0061FF", border: "rgba(0, 97, 255, 0.35)", iconType: "dropbox" },
    { name: "Google Workspace", subtitle: "Docs, Sheets, Drive & Collaboration", category: "ai", badge: "GW", bg: "#1D241E", fg: "#34A853", border: "rgba(52, 168, 83, 0.35)", iconType: "workspace" },
    { name: "Microsoft Office", subtitle: "Decks, Reports & Content Calendars", category: "ai", badge: "MS", bg: "#2B1612", fg: "#EB3C00", border: "rgba(235, 60, 0, 0.35)", iconType: "office" },
  ],

  education: [
    {
      institution: "SZABIST University, Islamabad",
      degree: "Bachelor of Media Sciences",
      period: "2020 – 2024",
      focus: "Film, Video Production, Broadcast Journalism, Advertising & Digital Media",
      featured: true,
    },
    {
      institution: "The City School, Gulshan Campus, Karachi",
      degree: "A Levels — Commerce",
      period: "2018 – 2020",
      focus: "Business Strategy, Economics & Commercial Foundations",
      featured: false,
    },
    {
      institution: "The City School, Muzaffarabad",
      degree: "O Levels — Sciences",
      period: "2015 – 2016",
      focus: "Analytical Thinking & Core Sciences",
      featured: false,
    },
  ],

  inquiryTypes: [
    "Full-Time / Role",
    "Freelance / Video & UGC",
    "Paid Ads & Growth",
    "Social Media Management",
  ],
};
