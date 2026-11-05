// data/portfolioData.ts
// Single source of truth for Raaz Mehra's verified portfolio data

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: "Mobile Apps" | "SaaS & Web" | "AI & 3D" | "Full Stack" | "Next.js";
  platform: "Mobile Application" | "Web" | "Android" | "Web & Mobile" | "Cross-Platform";
  status: "Live" | "Development" | "Concept";
  featured: boolean;
  image: string;
  overview: string;
  objectives: string[];
  features: string[];
  technologies: string[];
  liveLink?: string;
  githubLink?: string;
  playStoreLink?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  techStack: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: { name: string; focus: string; iconKey: string }[];
}

export interface TimelineItem {
  period: string;
  title: string;
  role: string;
  organization?: string;
  description: string;
  highlights: string[];
}

export const PERSONAL_INFO = {
  name: "Raj Mehra (Raaz Mehra)",
  primaryName: "Raj Mehra",
  professionalName: "Raaz Mehra",
  legalName: "Raj Mehra",
  handle: "raaz",
  brand: "Raj Mehra (Raaz Mehra)",
  title: "Full Stack Developer & App Developer",
  roles: [
    "Full Stack Developer",
    "App Developer",
    "Web Developer",
    "Mobile Application Developer",
    "React Native Developer",
    "Next.js Developer",
    "Creative Developer",
    "UI/UX Developer",
    "Digital Solutions Developer",
    "Software Developer",
  ],
  headline: "BUILDING MODERN WEBSITES, MOBILE APPLICATIONS & DIGITAL EXPERIENCES.",
  supportingText:
    "I'm Raj Mehra (Raaz Mehra) — a full stack developer and app developer building robust digital products, high-performance web systems, and cross-platform mobile apps.",
  tagline: "Building Modern Websites, Mobile Applications & Digital Experiences.",
  bio: "Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India. Specializing in modern web applications, React Native mobile apps, Next.js architecture, and immersive digital experiences. From building multi-role school SaaS platforms like DeepEdu to engineering high-traffic media ecosystems for Star News Networks, I design and build production-ready digital solutions.",
  aboutExtended: [
    "I am a creative developer and software engineer based in India, specializing in modern JavaScript/TypeScript ecosystems, immersive 3D WebGL interactions, and cross-platform native engineering.",
    "My creative philosophy marries high-fashion editorial aesthetics with rock-solid architectural principles: type safety, 60 FPS fluidity, zero unnecessary bloat, and sensory digital storytelling.",
    "From conceptualizing full-stack SaaS platforms like DeepEdu to architecting high-traffic digital news ecosystems for Star News Networks, I push the web forward by building digital experiences that feel distinctly different.",
  ],
  philosophy: "Where engineering rigor meets sensory delight. Code is not simply functional logic — it is tactile, responsive, and emotional.",
  goals: "Partnering with forward-thinking founders, creative agencies, and visionary brands worldwide to engineer flagship digital products and immersive web experiences.",
  interests: [
    "3D WebGL & Real-Time Shaders",
    "Spatial Computing & Micro-Interactions",
    "High-Concurrency Full-Stack Architecture",
    "Conversational 3D AI Companions",
    "Mobile Native Performance (Expo / React Native)",
  ],
  location: "Seoni, Madhya Pradesh, India",
  timezone: "IST (UTC+5:30)",
  availability: "Available for High-Impact Roles & Projects",
  statusBadge: "Available for High-Impact Projects",
  email: "nagiyaraj.725@gmail.com",
  phone: "+91 7509291446",
  whatsappUrl:
    "https://wa.me/917509291446?text=Hello%20Raaz%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
  githubUrl: "https://github.com/Rajmehra725",
  linkedinUrl: "https://www.linkedin.com/in/raj-mehra-181a80233/",
  instagramUrl: "https://www.instagram.com/itzzzme_raazzz/",
  resumeUrl: "/resume.pdf",
  profileImage: "/profile.webp",
};

export const VERIFIED_STATS = [
  { value: "20+", label: "Verified Projects", suffix: "Delivered & Maintained" },
  { value: "3+", label: "Platforms Mastered", suffix: "Web, Android & iOS" },
  { value: "60 FPS", label: "Animation Standard", suffix: "Three.js & Motion" },
  { value: "100%", label: "Direct Access", suffix: "WhatsApp & Direct Mail" },
];

export const VERIFIED_PROJECTS: ProjectItem[] = [
  {
    id: "deepedu",
    title: "DeepEdu",
    tagline: "Comprehensive Multi-Role School Management SaaS & Mobile Platform",
    category: "Mobile Apps",
    platform: "Mobile Application",
    status: "Development",
    featured: true,
    image: "/images/Roomy.png",
    overview:
      "DeepEdu is an enterprise-grade school management solution engineered to unify principals, teachers, parents, and students in one seamless, cohesive digital ecosystem. Designed with role-based access control and high-speed data delivery.",
    objectives: [
      "Streamline daily institutional administration, attendance, fees, and homework assignments.",
      "Eliminate communication silos between school leadership, teaching staff, and guardians.",
      "Provide modern, friction-free mobile accessibility for parents and teachers on Android and iOS.",
    ],
    features: [
      "Multi-role security architecture (Super Admin, Principal, Teacher, Student & Parent portals).",
      "Real-time attendance tracking with instant notification dispatch.",
      "Fee management and academic record tracking modules.",
      "Homework management with assignment submissions and gradebook analytics.",
      "Built with Expo Router, React Native Reanimated, and fluid glass UI styling.",
    ],
    technologies: [
      "React Native",
      "Expo Router",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Reanimated",
    ],
    githubLink: "https://github.com/Rajmehra725",
  },
  {
    id: "star-news-website",
    title: "Star News Networks Website",
    tagline: "High-Performance Digital News & Media Web Platform",
    category: "SaaS & Web",
    platform: "Web",
    status: "Live",
    featured: true,
    image: "/images/Ajax.png",
    overview:
      "A fast, modern digital news publishing platform built for Star News Networks. Delivers breaking news, categorized regional journalism, rich multimedia streaming, and responsive editorial presentation.",
    objectives: [
      "Deliver instant page loads and optimized Core Web Vitals for high-traffic media consumption.",
      "Provide clean typographic hierarchy for effortless reading across mobile, tablet and desktop.",
      "Integrate RESTful content feeds with dynamic category sorting and live search.",
    ],
    features: [
      "Responsive news feed with breaking news tickers and categorized sections.",
      "High-performance server-side rendering for optimal SEO and rapid indexation.",
      "Multimedia embedding support for video reports and photojournalism galleries.",
      "Clean, distraction-free reading experience with adaptive dark/light contrast.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST API", "Node.js"],
    liveLink: "https://theraazprofile.vercel.app/",
    githubLink: "https://github.com/Rajmehra725",
  },
  {
    id: "star-news-app",
    title: "Star News Networks App",
    tagline: "Native Mobile News Reader with Real-Time Updates",
    category: "Mobile Apps",
    platform: "Android",
    status: "Live",
    featured: true,
    image: "/images/Lyf.png",
    overview:
      "A dedicated Android mobile application built for Star News Networks consumers. Features an editorial feed, category filtration, text-to-speech audio updates, and smooth native gestures.",
    objectives: [
      "Empower users on Android devices with quick-glance breaking news updates.",
      "Provide low-latency feeds with offline caching and audio news features.",
    ],
    features: [
      "Personalized news feed categories (Regional, National, Politics, Sports, Tech).",
      "Native push notification support for urgent news alerts.",
      "Built with Expo, React Navigation, React Native Paper, and Reanimated.",
      "Integrated audio read-aloud capabilities for hands-free news consumption.",
    ],
    technologies: [
      "React Native",
      "Expo",
      "Android SDK",
      "Paper UI",
      "Reanimated",
      "Axios",
    ],
    githubLink: "https://github.com/Rajmehra725",
  },
  {
    id: "jan-connect",
    title: "Jan Connect (BJP)",
    tagline: "Civic Engagement, Community Grievance & Public Outreach Platform",
    category: "Full Stack",
    platform: "Web & Mobile",
    status: "Live",
    featured: true,
    image: "/images/Gatex.png",
    overview:
      "A civic engagement web application connecting citizens with constituency representatives. Features geographical mapping, structured grievance reporting, and public progress tracking.",
    objectives: [
      "Bridge communication between local citizens and elected representatives.",
      "Offer transparent grievance logging and milestone status tracking.",
    ],
    features: [
      "Interactive constituency map integration using Leaflet & OpenStreetMap.",
      "Citizen grievance submission with photographic attachment and category tagging.",
      "Responsive admin dashboard for grievance status updates and announcements.",
      "Built with Next.js 16, React 19, Shadcn UI, and modern Tailwind CSS.",
    ],
    technologies: ["Next.js", "React 19", "Leaflet", "Tailwind CSS", "Zod", "TypeScript"],
    githubLink: "https://github.com/Rajmehra725",
  },
  {
    id: "baby-ai",
    title: "BABY AI (Sara)",
    tagline: "Next-Gen 3D Interactive AI Character & Voice Companion",
    category: "AI & 3D",
    platform: "Web",
    status: "Development",
    featured: true,
    image: "/images/Roomy.png",
    overview:
      "An experimental 3D interactive AI companion named Sara. Integrates real-time WebGL rendering with conversational intelligence and state-driven character animations.",
    objectives: [
      "Pioneer lifelike web-based 3D character interactions in the browser without plugins.",
      "Synchronize voice and conversational response states with visual avatar reactions.",
    ],
    features: [
      "Real-time Three.js 3D character rendering with dynamic lighting and camera orbits.",
      "Interactive state machine managing idle, listening, thinking, and speaking expressions.",
      "Lightweight WebGL shaders delivering fluid 60 FPS performance on standard hardware.",
    ],
    technologies: ["Three.js", "React", "TypeScript", "Vite", "WebGL Shaders"],
    githubLink: "https://github.com/Rajmehra725",
  },
  {
    id: "raaz-universe",
    title: "Raaz Universe",
    tagline: "Futuristic Multi-Feature Digital Universe & Showcase Portal",
    category: "Next.js",
    platform: "Web",
    status: "Live",
    featured: false,
    image: "https://raaz-universe.vercel.app/static/media/RaazUniverse.1dccccd885161f410ead.png",
    overview:
      "A futuristic multi-feature web application demonstrating cutting-edge UI/UX concepts, custom animation workflows, and creative modular components.",
    objectives: ["Create an immersive portal showcasing experimental web design patterns."],
    features: [
      "Deep space theme with interactive cursor effects.",
      "Modular components with responsive cards and smooth routing.",
      "Integrated audio and visual cues.",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    liveLink: "https://raaz-universe.vercel.app/",
    githubLink: "https://github.com/Rajmehra725/raaz-universe",
  },
  {
    id: "giar-website",
    title: "GIAR Website",
    tagline: "Official Academic Research Institute Digital Portal",
    category: "Next.js",
    platform: "Web",
    status: "Live",
    featured: false,
    image: "https://raaz-universe.vercel.app/static/media/OfficialGiar.558827572cebcec31d9c.png",
    overview:
      "Official institutional web platform for the Goldsmith Institute of Advanced Research. Presents academic publications, research departments, and faculty credentials.",
    objectives: ["Deliver a prestigious, accessible web presence for academic research."],
    features: [
      "Publication catalog and researcher directories.",
      "Clean corporate typography and high accessibility standards.",
    ],
    technologies: ["Next.js", "React", "CSS Modules", "Vercel"],
    liveLink: "https://giar.vercel.app/",
    githubLink: "https://github.com/Rajmehra725/giar",
  },
  {
    id: "roomy",
    title: "Roomy",
    tagline: "Interactive Real Estate & Property Discovery Platform",
    category: "Next.js",
    platform: "Web",
    status: "Live",
    featured: false,
    image: "/images/Roomy.png",
    overview:
      "An animated, responsive real-estate discovery website featuring property listings, high-resolution visual previews, and location-filtered search filters.",
    objectives: ["Offer an intuitive, elegant browsing experience for property seekers."],
    features: [
      "Filter properties by city, price range, and property category.",
      "Responsive card grid with fluid hover interactions and image preview modals.",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    liveLink: "https://roomy-ghar.vercel.app/",
    githubLink: "https://github.com/Rajmehra725/Roomy",
  },
  {
    id: "todos-system",
    title: "Todos Enterprise System",
    tagline: "Full-Stack Task & Productivity Management Tool",
    category: "Full Stack",
    platform: "Web",
    status: "Live",
    featured: false,
    image: "/images/Todos.png",
    overview:
      "Comprehensive task management tool built using the MERN stack with JWT authentication, real-time status updates, and categorical task filters.",
    objectives: ["Demonstrate full CRUD operations, secure auth, and clean state synchronization."],
    features: [
      "JWT-authenticated user sessions.",
      "Full task lifecycle (Create, Read, Update, Delete, Priority).",
      "Responsive mobile and desktop UI.",
    ],
    technologies: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
    liveLink: "https://to-do-frontend-olive.vercel.app/todos",
    githubLink: "https://github.com/Rajmehra725/ToDo-Frontend",
  },
  {
    id: "radharani",
    title: "Radharani Barsana",
    tagline: "Devotional Cultural & Audio-Visual Digital Web Experience",
    category: "Next.js",
    platform: "Web",
    status: "Live",
    featured: false,
    image: "/images/Radharani.png",
    overview:
      "A serene devotional application celebrating spiritual literature, audio bhajans, and temple imagery with ambient lighting and peaceful aesthetics.",
    objectives: ["Create an immersive, respectful digital sanctuary for devotional media."],
    features: ["Audio streaming player with playback controls.", "Curated photo gallery and poetic verses."],
    technologies: ["Next.js", "React", "Tailwind CSS"],
    liveLink: "https://radharani.vercel.app/",
    githubLink: "https://github.com/Rajmehra725/Radharani",
  },
  {
    id: "ajax-form",
    title: "Ajax Interactive Form",
    tagline: "Asynchronous Form Processing & Real-Time Todo Validation",
    category: "Full Stack",
    platform: "Web",
    status: "Live",
    featured: false,
    image: "/images/Ajax.png",
    overview:
      "Demonstrating deep foundational JavaScript mechanics: zero-reload asynchronous submissions, client-side validation, and instant DOM updates.",
    objectives: ["Provide instant feedback and asynchronous data handling without full-page refreshes."],
    features: ["Vanilla JS asynchronous fetch patterns.", "Live input validation and error feedback."],
    technologies: ["JavaScript", "HTML5", "CSS3", "DOM API"],
    liveLink: "https://ajax-form.vercel.app/",
    githubLink: "https://github.com/Rajmehra725/Ajax-Form-",
  },
  {
    id: "raaz-gatex",
    title: "Raaz Gatex",
    tagline: "Creative Editorial Blog & Project Collaboration System",
    category: "Next.js",
    platform: "Web",
    status: "Live",
    featured: false,
    image: "/images/Gatex.png",
    overview:
      "A blog and editorial portal built for tech tutorials, engineering post-mortems, and open-source project documentation.",
    objectives: ["Deliver clean readability and rich code snippet highlighting."],
    features: ["Markdown content parsing.", "Dark-themed tech blog presentation."],
    technologies: ["Next.js", "React", "Tailwind CSS"],
    liveLink: "https://raazgatex.vercel.app/",
    githubLink: "https://github.com/Rajmehra725/blogwithraaz",
  },
];

// The 8 specified services
export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "website-dev",
    number: "01",
    title: "Website Development",
    iconName: "Globe",
    shortDesc: "High-performance, editorial modern web applications with sub-second response times.",
    fullDesc:
      "Architecting responsive, lightning-fast web experiences leveraging Next.js App Router, React 19, and Tailwind CSS. Every interface is built with micro-interactions, responsive fluid grids, and accessible semantics.",
    deliverables: [
      "Custom responsive web architectures",
      "Tailwind CSS & Framer Motion animation systems",
      "Sub-second Core Web Vitals optimization",
      "Semantic HTML5 & full screen-reader accessibility",
    ],
    techStack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "app-dev",
    number: "02",
    title: "Mobile App Development",
    iconName: "Smartphone",
    shortDesc: "Native and cross-platform mobile apps built with React Native and Expo.",
    fullDesc:
      "Building high-retention Android and cross-platform mobile applications. From role-based education systems like DeepEdu to news apps with offline caching, delivering fluid 60 FPS mobile experiences.",
    deliverables: [
      "React Native & Expo cross-platform apps",
      "Native gesture handling & Reanimated workflows",
      "Offline caching, async storage & push notifications",
      "Optimized production APK / AAB bundles",
    ],
    techStack: ["React Native", "Expo Router", "Android SDK", "Reanimated", "Paper UI"],
  },
  {
    id: "fullstack-dev",
    number: "03",
    title: "Full Stack Development",
    iconName: "Layers",
    shortDesc: "End-to-end full-stack architectures marrying intuitive UIs with rock-solid backends.",
    fullDesc:
      "Bridging intuitive client interfaces with robust data flows. Experienced across the full development lifecycle: schema modeling, business logic, asynchronous task queues, and performant state synchronization.",
    deliverables: [
      "End-to-end web product engineering",
      "State management & reactive data caching",
      "Microservice and monolithic web architectures",
      "Security best practices & token authorization",
    ],
    techStack: ["React", "Next.js", "Node.js", "Express", "MongoDB", "PostgreSQL"],
  },
  {
    id: "uiux-design",
    number: "04",
    title: "UI/UX Design",
    iconName: "Palette",
    shortDesc: "Sensory, editorial design systems that elevate products into unforgettable brand experiences.",
    fullDesc:
      "Designing high-craft user interfaces with cinematic pacing, thoughtful typography, and micro-interactions. Creating coherent component libraries and interactive prototypes that bridge the gap between design vision and engineered reality.",
    deliverables: [
      "Editorial typography & spatial layout design",
      "Interactive 3D prototypes & micro-interactions",
      "Design systems & Tailwind component tokens",
      "Accessibility-first user journeys & ergonomics",
    ],
    techStack: ["Figma", "Design Systems", "Tailwind CSS", "Framer Motion", "Three.js"],
  },
  {
    id: "ecommerce-dev",
    number: "05",
    title: "E-commerce Development",
    iconName: "ShoppingBag",
    shortDesc: "Conversion-optimized, seamless digital storefronts engineered for scale.",
    fullDesc:
      "Building modern e-commerce storefronts with fast checkouts, dynamic inventory synchronization, and rich product presentation. Engineered for frictionless buyer journeys, mobile-first responsiveness, and secure payment integrations.",
    deliverables: [
      "Modern headless commerce storefronts",
      "Frictionless cart, checkout & payment workflows",
      "Dynamic catalog filters & instant search",
      "Inventory & analytics tracking integrations",
    ],
    techStack: ["Next.js", "Stripe API", "Node.js", "MongoDB", "Tailwind CSS"],
  },
  {
    id: "seo-marketing",
    number: "06",
    title: "SEO and Digital Marketing",
    iconName: "TrendingUp",
    shortDesc: "Search visibility strategies and programmatic SEO architecture for maximum discovery.",
    fullDesc:
      "Engineering search-engine-dominant websites with structured JSON-LD schemas, automated sitemaps, open-graph cards, and lighthouse-optimized metadata. Ensuring your product reaches target audiences organically.",
    deliverables: [
      "Technical SEO & Core Web Vitals optimization",
      "Semantic HTML5 & Open Graph social sharing",
      "Dynamic XML sitemap & robots configuration",
      "Content structure & schema markup (JSON-LD)",
    ],
    techStack: ["Next.js Metadata", "JSON-LD", "Google Search Console", "Lighthouse", "OpenGraph"],
  },
  {
    id: "social-media",
    number: "07",
    title: "Social Media Management",
    iconName: "Share2",
    shortDesc: "Strategic digital content engineering, brand storytelling, and audience engagement.",
    fullDesc:
      "Designing cohesive digital narratives, social identity assets, and viral engineering showcases that build community and command attention across modern developer and tech ecosystems.",
    deliverables: [
      "Visual identity & social brand alignment",
      "Content curation & product release showcases",
      "Community engagement & outreach strategies",
      "Performance metrics & audience growth tracking",
    ],
    techStack: ["Content Strategy", "Brand Design", "Visual Media", "Analytics"],
  },
  {
    id: "website-optimization",
    number: "08",
    title: "Website Optimization",
    iconName: "Zap",
    shortDesc: "Performance auditing, asset compression, bundle shrinking, and sub-second speed boosts.",
    fullDesc:
      "Analyzing and transforming sluggish websites into blazing-fast machines. Eliminating render-blocking scripts, optimizing image formats to modern WebP/AVIF, tuning WebGL shaders, and guaranteeing 95+ Lighthouse scores.",
    deliverables: [
      "JavaScript bundle profiling & code splitting",
      "Image & asset pipeline modernization",
      "WebGL shader & 3D canvas frame-rate tuning",
      "Server caching & Edge CDN distribution",
    ],
    techStack: ["Next.js Turbopack", "Bundle Analyzer", "Lighthouse", "Web Vitals", "WebP/AVIF"],
  },
];

// The 6 specified expertise categories
export const SKILLS_DATA: SkillCategory[] = [
  {
    category: "Frontend Development",
    description: "Component-driven, high-craft UI engineering with real-time 3D & motion.",
    skills: [
      { name: "React 19 / 18", focus: "Concurrent Mode & Server Components", iconKey: "react" },
      { name: "Next.js 16 (App Router)", focus: "Server Actions, Turbopack, SSR", iconKey: "nextjs" },
      { name: "TypeScript", focus: "Strict Type Safety & Interface Modeling", iconKey: "typescript" },
      { name: "Tailwind CSS 4", focus: "Modern Utility Tokens & Fluid Layouts", iconKey: "tailwind" },
      { name: "Three.js / WebGL", focus: "Interactive 3D, Particles & Shaders", iconKey: "threejs" },
      { name: "Framer Motion", focus: "Physics-based Gestures & Micro-Interactions", iconKey: "framer" },
    ],
  },
  {
    category: "Backend Development",
    description: "Scalable server architectures, secure APIs, and performant data pipelines.",
    skills: [
      { name: "Node.js", focus: "Asynchronous Event Loop & Services", iconKey: "nodejs" },
      { name: "Express.js", focus: "RESTful Endpoints & Middleware Pipelines", iconKey: "express" },
      { name: "RESTful API Design", focus: "Predictable Schemas & Clean Contracts", iconKey: "api" },
      { name: "Authentication & Security", focus: "JWT, Bcrypt, Role-Based Access Control", iconKey: "security" },
      { name: "API Integration", focus: "Webhooks, Payment Gateways & Third-Party APIs", iconKey: "integration" },
      { name: "C / C++ Foundations", focus: "Systems Understanding & Memory Concepts", iconKey: "cpp" },
    ],
  },
  {
    category: "Mobile App Development",
    description: "Cross-platform mobile apps for Android and iOS devices.",
    skills: [
      { name: "React Native", focus: "Native Bridge & Cross-Platform UI", iconKey: "react" },
      { name: "Expo & Expo Router", focus: "File-based Routing & Native Modules", iconKey: "expo" },
      { name: "React Native Reanimated", focus: "60 FPS Fluid Mobile Animations", iconKey: "animation" },
      { name: "Android App Build & Deployment", focus: "APK/AAB Production Bundles", iconKey: "android" },
      { name: "Mobile UI/UX Ergonomics", focus: "Touch-First Interactions & Gestures", iconKey: "mobile" },
    ],
  },
  {
    category: "UI/UX Design",
    description: "Editorial visual systems, typography, spatial layout and accessibility.",
    skills: [
      { name: "Editorial Typography", focus: "Hierarchy, Balance & Visual Pacing", iconKey: "typography" },
      { name: "3D Spatial Layouts", focus: "Depth, Parallax & Immersive Canvas", iconKey: "spatial" },
      { name: "Micro-Interactions", focus: "Sensory Feedback & Tactile States", iconKey: "interactive" },
      { name: "Design Systems", focus: "Scalable Tokens, Grids & Reusable Primitives", iconKey: "design" },
      { name: "Accessibility (a11y)", focus: "Screen Reader Support & Keyboard Nav", iconKey: "a11y" },
    ],
  },
  {
    category: "Databases",
    description: "Data modeling, document storage, and schema indexing.",
    skills: [
      { name: "MongoDB", focus: "Document Store, Aggregations & Schemas", iconKey: "mongodb" },
      { name: "Mongoose ODM", focus: "Validation, Middleware & Relations", iconKey: "mongoose" },
      { name: "Database Indexing", focus: "Query Optimization & Low-Latency Fetch", iconKey: "indexing" },
      { name: "PostgreSQL Foundations", focus: "Relational Queries & SQL Standards", iconKey: "postgres" },
    ],
  },
  {
    category: "Tools and Technologies",
    description: "Production workflow tools, version control, and cloud distribution.",
    skills: [
      { name: "Git & GitHub", focus: "Branching, Collaboration & Version History", iconKey: "git" },
      { name: "Vercel & Render", focus: "Continuous Deployment & Edge CDN", iconKey: "vercel" },
      { name: "VS Code & Turbopack", focus: "High-Speed Development Environment", iconKey: "vscode" },
      { name: "Postman", focus: "API Testing & Contract Verification", iconKey: "postman" },
      { name: "Linux / Shell", focus: "Scripting, Automation & Server Management", iconKey: "terminal" },
      { name: "npm / pnpm / yarn", focus: "Package Management & Dependency Hygiene", iconKey: "npm" },
    ],
  },
];

export const TIMELINE_EXPERIENCE: TimelineItem[] = [
  {
    period: "2024 – Present",
    title: "Creative Developer & Full-Stack Builder",
    role: "Full-Stack Developer & SaaS Architect",
    organization: "Independent & Client Engagements",
    description:
      "Engineering end-to-end full stack web platforms, Android applications, and SaaS architectures. Architected DeepEdu school management system, Star News digital web & mobile ecosystem, and civic portals.",
    highlights: [
      "Engineered multi-role education platform (DeepEdu) utilizing React Native and Expo Router.",
      "Delivered live news web application and Android app for Star News Networks.",
      "Built interactive civic grievance platform Jan Connect with geospatial Leaflet mapping.",
      "Maintained 99%+ uptime across deployed Vercel and Render services.",
    ],
  },
  {
    period: "2023 – 2024",
    title: "Advanced Full-Stack Engineering & 3D Web",
    role: "Full-Stack JavaScript Developer",
    organization: "Project Development & Client Delivery",
    description:
      "Focused on high-performance React architectures, Next.js server-side rendering, WebGL character experiments (BABY AI), secure RESTful APIs, and MongoDB schema design.",
    highlights: [
      "Designed real-estate platform Roomy with interactive filtering and responsive animations.",
      "Engineered institutional research web portal for Goldsmith Institute of Advanced Research.",
      "Delivered production-grade Todos task management system with authenticated REST APIs.",
      "Pioneered real-time 3D character interactions in the browser using Three.js.",
    ],
  },
  {
    period: "2022 – 2023",
    title: "Core CS Foundations & Software Fundamentals",
    role: "Computer Science & Programming Apprentice",
    organization: "Academic & Systems Studies",
    description:
      "Established deep foundations in Object-Oriented Programming, Data Structures, Algorithms, C, C++, and modern asynchronous JavaScript.",
    highlights: [
      "Mastered low-level memory management and algorithm design in C and C++.",
      "Transitioned into web standards, DOM manipulation, and asynchronous event-driven JavaScript.",
      "Created foundational interactive projects including asynchronous AJAX form handlers.",
    ],
  },
];

export const EDUCATION_DATA = [
  {
    degree: "Bachelor of Technology in Computer Science & Engineering",
    period: "Verified CS Academic Curriculum",
    institution: "Engineering Institution, Madhya Pradesh, India",
    focus: "Data Structures, Algorithms, Database Management Systems, Software Engineering, Web Technologies.",
  },
];
