// data/portfolioData.ts
// Single source of truth for Raj Mehra (Raaz Mehra)'s verified portfolio data

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: "Mobile Apps" | "SaaS & Web" | "AI & 3D" | "Full Stack" | "Next.js";
  platform: "Mobile Application" | "Web" | "Android" | "Web & Mobile" | "Cross-Platform";
  status: "Live" | "Development" | "Concept";
  role?: string;
  featured: boolean;
  image: string;
  visualDisclaimer?: string;
  overview: string;
  challenge?: string;
  solution?: string;
  architecture?: string[];
  objectives: string[];
  features: string[];
  technologies: string[];
  liveLink?: string;
  githubLink?: string;
  playStoreLink?: string;
}

export interface EducationItem {
  degree: string;
  specialization: string;
  status: string;
  period: string;
  institution: string;
  location: string;
  focus: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  techStack: string[];
  href: string;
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

export interface ProcessStep {
  number: string;
  step: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  datePublished: string;
  dateModified: string;
  excerpt: string;
  coverImage?: string;
  technologies: string[];
  keyTakeaways: string[];
  content: {
    heading: string;
    body: string[];
  }[];
}

export const PERSONAL_INFO = {
  primaryName: "Raj Mehra",
  alternateName: "Raaz Mehra",
  name: "Raj Mehra",
  brandDisplay: "Raj Mehra (Raaz Mehra)",
  title: "Full Stack Developer & App Developer",
  heroGreeting: "Hi, I'm Raj Mehra",
  heroAlternate: "Also Known as Raaz Mehra",
  heroHeadline: "Full Stack Developer & App Developer",
  heroSupporting:
    "I build modern websites, powerful web applications and mobile experiences with a focus on performance, usability and innovative technology.",
  roles: [
    "Full Stack Developer",
    "App Developer",
    "Web Developer",
    "Mobile Application Developer",
    "React Native Developer",
    "Next.js Developer",
    "UI/UX Developer",
    "Backend Developer",
    "Digital Solutions Specialist",
  ],
  academicFocus: "Artificial Intelligence & Machine Learning (M.Tech Pursuing)",
  bio: "Raj Mehra, professionally known as Raaz Mehra, is an independent Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India. He focuses on building modern web applications, full-stack software solutions and mobile applications, with an academic specialization in Artificial Intelligence and Machine Learning.",
  aboutIntro:
    "Raj Mehra, professionally known as Raaz Mehra, is an independent Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India. He focuses on building modern web applications, full-stack software solutions and mobile applications, with an academic specialization in Artificial Intelligence and Machine Learning.",
  aboutExtended: [
    "My practical development background began with foundational Computer Science principles, systems programming, and algorithms in C and C++, which instilled a steady focus on clean code, architectural efficiency, and reliability.",
    "Today, I build end-to-end applications across the modern JavaScript and TypeScript ecosystem — crafting responsive interfaces with React 19, Next.js 16, and Tailwind CSS, mobile apps with React Native and Expo Router, and scalable APIs with Node.js, Express, MongoDB, and PostgreSQL.",
    "Alongside independent web and mobile software development, I am currently pursuing a Master of Technology (M.Tech) in Computer Science and Engineering specializing in Artificial Intelligence & Machine Learning at AKS University, Satna, Madhya Pradesh — continuously bridging applied software engineering with graduate AI/ML study.",
  ],
  philosophy:
    "Engineering rigor meets clean, user-centric craftsmanship. Software should not just work reliably — it should load fast, feel intuitive, and scale gracefully.",
  goals:
    "Partnering with founders, local enterprises, innovative businesses, and digital agencies to design, build, and deploy production-ready digital products that make a tangible impact.",
  interests: [
    "Next.js App Router & Server Architecture",
    "Cross-Platform Native Engineering (React Native & Expo)",
    "Real-Time 3D Web Graphics & Three.js",
    "High-Concurrency Web Systems & Caching",
    "Local Digital Transformation for Businesses in Seoni & Central India",
  ],
  location: "Seoni, Madhya Pradesh, India",
  pinCode: "480661",
  timezone: "IST (UTC+5:30)",
  availability: "Available for Project Engagements & Full-Time Roles",
  statusBadge: "Available for New Projects",
  email: "nagiyaraj.725@gmail.com",
  phone: "+91 7509291446",
  whatsappUrl:
    "https://wa.me/917509291446?text=Hello%20Raj%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
  githubUrl: "https://github.com/Rajmehra725",
  linkedinUrl: "https://www.linkedin.com/in/raj-mehra-181a80233/",
  instagramUrl: "https://www.instagram.com/itzzzme_raazzz/",
  resumeUrl: "/resume.pdf",
  profileImage: "/images/raj-mehra-profile-portrait.webp",
  profileSquareImage: "/images/raj-mehra-profile-square.webp",
  profileLandscapeImage: "/images/raj-mehra-profile-landscape.webp",
  siteUrl: "https://theraazprofile.vercel.app",
};

// 8 Required Services
export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "website-dev",
    slug: "web-development",
    number: "01",
    title: "Website Development",
    iconName: "Globe",
    shortDesc: "High-performance, modern, and accessible websites built with Next.js, React, and Tailwind CSS.",
    fullDesc:
      "Architecting responsive, lightning-fast web experiences leveraging Next.js App Router, React 19, and modern CSS. Every website is built with clean typography, responsive fluid grids, accessible semantics, and sub-second load times.",
    deliverables: [
      "Custom responsive web architectures",
      "Tailwind CSS styling & fluid animations",
      "Sub-second Core Web Vitals optimization",
      "Semantic HTML5 & full screen-reader accessibility",
    ],
    techStack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
    href: "/web-development",
  },
  {
    id: "fullstack-dev",
    slug: "full-stack-development",
    number: "02",
    title: "Full Stack Development",
    iconName: "Layers",
    shortDesc: "End-to-end full stack web platforms combining intuitive frontends with secure backend architectures.",
    fullDesc:
      "Bridging intuitive client interfaces with robust data flows. Experienced across the full development lifecycle: schema modeling, business logic, authentication, database transactions, and reactive state management.",
    deliverables: [
      "End-to-end web product engineering",
      "JWT & session-based security protocols",
      "Relational and document database integration",
      "Secure RESTful APIs and server actions",
    ],
    techStack: ["React", "Next.js", "Node.js", "Express", "MongoDB", "PostgreSQL"],
    href: "/full-stack-development",
  },
  {
    id: "app-dev",
    slug: "app-development",
    number: "03",
    title: "Mobile App Development",
    iconName: "Smartphone",
    shortDesc: "Cross-platform mobile applications for Android and iOS using React Native and Expo.",
    fullDesc:
      "Building high-retention mobile apps with smooth 60 FPS performance. From role-based education systems like DeepEdu to news apps with offline caching, delivering fluid mobile experiences that feel truly native.",
    deliverables: [
      "React Native & Expo cross-platform apps",
      "Native gesture handling & fluid UI animations",
      "Offline caching, async storage & push notifications",
      "Production-ready Android APK and AAB bundles",
    ],
    techStack: ["React Native", "Expo Router", "Android SDK", "Reanimated", "Paper UI"],
    href: "/app-development",
  },
  {
    id: "uiux-dev",
    slug: "ui-ux-development",
    number: "04",
    title: "UI/UX Development",
    iconName: "Palette",
    shortDesc: "Clean, intuitive user interfaces and design systems engineered for effortless user journeys.",
    fullDesc:
      "Translating user requirements and visual concepts into responsive, pixel-perfect code. Creating coherent design tokens, reusable UI component libraries, and ergonomic mobile layouts that maximize engagement and usability.",
    deliverables: [
      "Design systems & Tailwind component tokens",
      "Responsive layout engineering for all screens",
      "Micro-interactions & touch feedback",
      "Accessibility-first user journeys (WCAG compliance)",
    ],
    techStack: ["Tailwind CSS", "Framer Motion", "Figma", "Design Tokens", "Lucide Icons"],
    href: "/services#uiux-dev",
  },
  {
    id: "backend-dev",
    slug: "backend-development",
    number: "05",
    title: "Backend Development",
    iconName: "Server",
    shortDesc: "Scalable server architectures, microservices, and database models built for high reliability.",
    fullDesc:
      "Engineering robust server-side applications using Node.js and Express. Designing predictable schemas, indexing queries for low latency, implementing role-based access control, and handling asynchronous task workflows.",
    deliverables: [
      "Node.js & Express server architectures",
      "MongoDB & PostgreSQL schema design",
      "Role-Based Access Control (RBAC) security",
      "Data validation, rate limiting & error handling",
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "PostgreSQL", "JWT"],
    href: "/services#backend-dev",
  },
  {
    id: "api-integration",
    slug: "api-integration",
    number: "06",
    title: "API Integration",
    iconName: "Cpu",
    shortDesc: "Connecting external services, payment gateways, authentication providers, and third-party APIs.",
    fullDesc:
      "Connecting web and mobile applications with external platforms. Implementing secure webhooks, payment processing, transactional messaging, social authentication, and cloud storage providers with comprehensive error boundaries.",
    deliverables: [
      "Third-party REST & GraphQL API integrations",
      "Webhook listeners with signature verification",
      "Payment gateway integration (Stripe, Razorpay)",
      "Cloud storage & media upload pipelines",
    ],
    techStack: ["REST APIs", "Webhooks", "Axios", "Fetch API", "OAuth", "Cloud Services"],
    href: "/services#api-integration",
  },
  {
    id: "website-optimization",
    slug: "website-optimization",
    number: "07",
    title: "Website Optimization",
    iconName: "Zap",
    shortDesc: "Performance auditing, asset compression, bundle shrinking, and Core Web Vitals speed boosts.",
    fullDesc:
      "Analyzing and transforming sluggish websites into blazing-fast digital experiences. Eliminating render-blocking resources, modernizing image formats to WebP, tuning JavaScript bundle sizes, and optimizing browser rendering.",
    deliverables: [
      "JavaScript bundle profiling & code splitting",
      "Next.js Turbopack & SSR caching tuning",
      "Image & asset pipeline modernization (WebP/AVIF)",
      "Lighthouse 95+ score targeted optimization",
    ],
    techStack: ["Next.js Turbopack", "Bundle Analyzer", "Lighthouse", "Web Vitals", "WebP"],
    href: "/services#website-optimization",
  },
  {
    id: "seo-digital-solutions",
    slug: "seo-digital-solutions",
    number: "08",
    title: "SEO and Digital Solutions",
    iconName: "TrendingUp",
    shortDesc: "Technical SEO, local search optimization for Seoni and MP, structured JSON-LD schemas, and discoverability.",
    fullDesc:
      "Engineering search-engine-dominant websites with structured JSON-LD schemas, automated XML sitemaps, open-graph metadata, semantic HTML, and localized search positioning to ensure real visibility on Google and modern AI engines.",
    deliverables: [
      "Technical SEO & Core Web Vitals optimization",
      "Structured JSON-LD schema (Person, Service, Article)",
      "Local SEO targeting Seoni & Madhya Pradesh",
      "Open Graph & Twitter social card configuration",
    ],
    techStack: ["Next.js Metadata API", "JSON-LD", "Google Search Console", "Semantic HTML5"],
    href: "/services#seo-digital-solutions",
  },
];

// Skills & Technologies across 6 Verified Categories
export const SKILLS_DATA: SkillCategory[] = [
  {
    category: "Frontend Development",
    description: "Component-driven, responsive UI engineering with real-time motion and clean semantics.",
    skills: [
      { name: "React 19 / 18", focus: "Concurrent Rendering & Server Components", iconKey: "react" },
      { name: "Next.js 16 (App Router)", focus: "Server Actions, Turbopack, SSR, Static Generation", iconKey: "nextjs" },
      { name: "TypeScript", focus: "Strict Type Safety, Interfaces, Generics", iconKey: "typescript" },
      { name: "Tailwind CSS 4", focus: "Modern Utility Tokens, Fluid Layouts, Dark Mode", iconKey: "tailwind" },
      { name: "JavaScript (ES6+)", focus: "Asynchronous Event Loop, DOM API, Promises", iconKey: "javascript" },
      { name: "HTML5 & Semantic Markup", focus: "Accessible Structure, ARIA Standards, a11y", iconKey: "html" },
    ],
  },
  {
    category: "Backend Development",
    description: "Scalable server architectures, secure APIs, and performant data processing.",
    skills: [
      { name: "Node.js", focus: "Asynchronous Event Loop, Microservices, Streams", iconKey: "nodejs" },
      { name: "Express.js", focus: "RESTful Endpoints, Middleware Pipelines, Routing", iconKey: "express" },
      { name: "RESTful API Design", focus: "Predictable Schemas, Status Codes, Contracts", iconKey: "api" },
      { name: "Authentication & Security", focus: "JWT, Bcrypt, Role-Based Access Control", iconKey: "security" },
      { name: "API Integration", focus: "Webhooks, Payment Gateways, Third-Party APIs", iconKey: "integration" },
      { name: "C / C++ Foundations", focus: "Computer Science Principles, Memory Fundamentals", iconKey: "cpp" },
    ],
  },
  {
    category: "Mobile App Development",
    description: "Cross-platform mobile apps for Android and iOS devices.",
    skills: [
      { name: "React Native", focus: "Native Bridge, Platform Modules, Cross-Platform UI", iconKey: "react" },
      { name: "Expo & Expo Router", focus: "File-based Routing, EAS Builds, Native APIs", iconKey: "expo" },
      { name: "React Native Reanimated", focus: "60 FPS Fluid Mobile Gestures and Animations", iconKey: "animation" },
      { name: "Android App Build & Deployment", focus: "APK & AAB Production Bundles", iconKey: "android" },
      { name: "Mobile UI Ergonomics", focus: "Touch-First Interactions, Haptics, Adaptive Layout", iconKey: "mobile" },
      { name: "Offline Data Storage", focus: "AsyncStorage, Local Caching, Network State Sync", iconKey: "storage" },
    ],
  },
  {
    category: "Databases",
    description: "Data modeling, document storage, schema indexing, and transactional integrity.",
    skills: [
      { name: "MongoDB", focus: "Document Store, Aggregations, Collections, Indexing", iconKey: "mongodb" },
      { name: "Mongoose ODM", focus: "Schema Validation, Middleware, Virtuals, Relations", iconKey: "mongoose" },
      { name: "PostgreSQL Foundations", focus: "Relational Queries, Foreign Keys, SQL Standards", iconKey: "postgres" },
      { name: "Database Indexing", focus: "Query Optimization, Low-Latency Lookups", iconKey: "indexing" },
    ],
  },
  {
    category: "Tools and Platforms",
    description: "Production workflow tools, version control, build systems, and cloud distribution.",
    skills: [
      { name: "Git & GitHub", focus: "Branching, Collaboration, Pull Requests, Version History", iconKey: "git" },
      { name: "Vercel & Render", focus: "Continuous Deployment, Edge CDN, Serverless Functions", iconKey: "vercel" },
      { name: "VS Code & Turbopack", focus: "Modern Developer Tooling, Fast Refresh, Debugging", iconKey: "vscode" },
      { name: "Postman", focus: "API Testing, Environment Variables, Contract Verification", iconKey: "postman" },
      { name: "Linux / Shell", focus: "Terminal Scripting, Automation, Server Environment", iconKey: "terminal" },
      { name: "npm / pnpm", focus: "Package Management, Dependency Hygiene, Bundling", iconKey: "npm" },
    ],
  },
  {
    category: "Design and Animation",
    description: "Sensory visual systems, fluid motion, and 3D web interactive elements.",
    skills: [
      { name: "Framer Motion", focus: "Physics-based Spring Animations, Gestures, Page Transitions", iconKey: "framer" },
      { name: "Three.js / WebGL", focus: "Interactive 3D Meshes, Shaders, Lighting, Orbit Controls", iconKey: "threejs" },
      { name: "Figma", focus: "Layout Wireframing, Component Prototyping, Design Systems", iconKey: "figma" },
      { name: "Responsive Typography", focus: "Visual Hierarchy, Font Loading, Layout Balance", iconKey: "typography" },
      { name: "Micro-Interactions", focus: "Button States, Loading Skeletons, Tactile Feedback", iconKey: "interactive" },
    ],
  },
];

// The 6-Step Development Workflow
export const PROCESS_DATA: ProcessStep[] = [
  {
    number: "01",
    step: "Discovery",
    title: "Understanding Requirements",
    description:
      "Deeply analyzing the project vision, target audience, technical constraints, business objectives, and desired feature set through structured dialogue.",
    deliverables: ["Project scope breakdown", "Technical requirement specification", "Architecture feasibility assessment"],
  },
  {
    number: "02",
    step: "Strategy",
    title: "Planning and Architecture",
    description:
      "Selecting the right tech stack, defining database schemas, mapping API endpoints, establishing project milestones, and architecting data flows.",
    deliverables: ["Database schema design", "API contract blueprints", "Milestone roadmap & delivery timeline"],
  },
  {
    number: "03",
    step: "Design",
    title: "UI/UX Design",
    description:
      "Crafting intuitive user interfaces, wireframes, design tokens, responsive layout grids, and interactive prototypes tailored for seamless navigation.",
    deliverables: ["Responsive UI component mockups", "Color palettes & typography hierarchy", "User flow diagrams"],
  },
  {
    number: "04",
    step: "Engineering",
    title: "Development",
    description:
      "Writing clean, modular, and type-safe code using Next.js, React Native, Node.js, and TypeScript, following modern industry best practices.",
    deliverables: ["Frontend & backend implementation", "Database integration", "State management & API routing"],
  },
  {
    number: "05",
    step: "Verification",
    title: "Testing & Optimization",
    description:
      "Conducting thorough cross-browser verification, mobile responsiveness checks, performance audits, security validation, and form testing.",
    deliverables: ["Cross-device compatibility checks", "Core Web Vitals & speed audit", "Bug fixes and code refinement"],
  },
  {
    number: "06",
    step: "Launch",
    title: "Deployment and Support",
    description:
      "Deploying the production build to cloud platforms (Vercel, Render, App stores), configuring domain routing, SSL, SEO metadata, and post-launch stability.",
    deliverables: ["Production live deployment", "Search engine submission & sitemaps", "Handover documentation & support"],
  },
];

// Verified Projects with Rich Case Study Information
export const VERIFIED_PROJECTS: ProjectItem[] = [
  {
    id: "deepedu",
    slug: "deepedu",
    title: "DeepEdu",
    tagline: "Comprehensive Multi-Role School Management SaaS & Mobile Platform",
    category: "Mobile Apps",
    platform: "Mobile Application",
    status: "Development",
    role: "Full Stack & Mobile Application Developer",
    featured: true,
    image: "/images/Roomy.png",
    overview:
      "DeepEdu is an institutional school management platform engineered to unify principals, teachers, parents, and students into one synchronized digital ecosystem. Built with role-based access control, real-time notifications, and high-speed data delivery across web admin and cross-platform mobile apps.",
    challenge:
      "Traditional school administration relies on fragmented communication channels, delayed manual attendance records, and cumbersome fee tracking systems that isolate teachers, administrators, and parents.",
    solution:
      "Engineered a unified multi-role application architecture with strict Role-Based Access Control (RBAC), synchronized real-time attendance dispatches, and an intuitive parent-teacher mobile interface powered by React Native and Expo Router.",
    architecture: [
      "Role-Based Access Control middleware for Super Admin, Principal, Teacher, Parent, and Student portals.",
      "Expo Router for file-based native routing with fluid Reanimated screen transitions.",
      "Node.js & Express RESTful API backend handling transactional attendance and fee records.",
      "MongoDB database with indexed schemas for rapid institutional student queries.",
    ],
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
    slug: "star-news-website",
    title: "Star News Networks Website",
    tagline: "High-Performance Digital News & Media Web Platform",
    category: "SaaS & Web",
    platform: "Web",
    status: "Live",
    role: "Next.js Full Stack Developer",
    featured: true,
    image: "/images/Ajax.png",
    overview:
      "A fast, modern digital news publishing platform built for Star News Networks. Delivers breaking news, categorized regional journalism, rich multimedia streaming, and responsive editorial presentation with sub-second page rendering.",
    challenge:
      "News websites face intense traffic surges during breaking stories, requiring instant content rendering, seamless SEO indexation, and fast mobile loading without server crashes.",
    solution:
      "Leveraged Next.js Server-Side Rendering (SSR) and aggressive caching to achieve instant page transitions, optimized Core Web Vitals, and an uncluttered reading environment.",
    architecture: [
      "Next.js App Router for server-rendered editorial articles and dynamic category pages.",
      "RESTful API content integration with responsive breaking news ticker queues.",
      "Tailwind CSS utility tokens providing responsive typography and high-contrast dark reading modes.",
      "Vercel Edge Network deployment ensuring global low-latency content distribution.",
    ],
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
    slug: "star-news-app",
    title: "Star News Networks App",
    tagline: "Native Mobile News Reader with Real-Time Updates",
    category: "Mobile Apps",
    platform: "Android",
    status: "Live",
    role: "React Native Android App Developer",
    featured: true,
    image: "/images/Lyf.png",
    overview:
      "A dedicated Android mobile application built for Star News Networks readers. Features an editorial feed, category filtration, text-to-speech audio updates, and smooth native gestures.",
    challenge:
      "Mobile readers frequently consume news in variable network conditions and require quick-glance headlines, low data consumption, and fast offline resume capabilities.",
    solution:
      "Built a lightweight React Native application featuring local AsyncStorage caching, background headline fetches, and native Android audio synthesis for hands-free reading.",
    architecture: [
      "React Native framework with Expo runtime for native Android performance.",
      "React Native Paper component architecture for material ergonomics.",
      "Reanimated gesture pipelines for smooth swipe navigation.",
      "Axios API service layer with built-in retry mechanisms and cache fallbacks.",
    ],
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
    id: "smileyx",
    slug: "smileyx",
    title: "SmileyX (RaazChat Pro)",
    tagline: "Real-Time Messaging, Privacy Modes & Social Communication Platform",
    category: "Mobile Apps",
    platform: "Web & Mobile",
    status: "Development",
    role: "Full Stack & Mobile Application Developer",
    featured: true,
    image: "/images/biography/ch7-smileyx-concept.svg",
    visualDisclaimer: "Conceptual interface visual representing the verified SurveyCardApp & SurveyCardBackend modules.",
    overview:
      "SmileyX (RaazChat Pro) is a multi-module real-time messaging and community platform comprising an Expo Router / React Native mobile client (SurveyCardApp), a modular Node.js, Express 5, Socket.IO, and MongoDB backend (SurveyCardBackend), and a built-in web admin moderation dashboard.",
    challenge:
      "Modern messaging tools often trade off user presence privacy and expressive lightweight workflows for heavy, noisy interfaces, while lacking built-in community moderation controls.",
    solution:
      "Architected an event-driven communication engine using Socket.IO, REST API routes, Zod validation, and node-cron scheduling alongside native-first Expo mobile screens supporting ephemeral Secret Rooms, Ghost Mode privacy toggles, and scheduled Time Capsules.",
    architecture: [
      "Expo Router mobile application (SurveyCardApp) built with React Native, NativeWind, Reanimated, and Socket.IO client.",
      "Express 5 backend API (SurveyCardBackend) featuring JWT & OTP authentication, Helmet, CORS, and rate limiting.",
      "Real-time WebSocket event pipeline powered by Socket.IO for 1-on-1 chats, group rooms, read receipts, and reactions.",
      "MongoDB + Mongoose schemas with node-cron scheduled tasks for timed capsules and expiring story moments.",
    ],
    objectives: [
      "Provide seamless real-time messaging, groups, and community circles with user-controlled privacy states.",
      "Combine Expressive social modes (Moments, Feelings, Secret Rooms, Time Capsules) inside a single mobile architecture.",
      "Support server-side user governance and reporting through an integrated web admin dashboard.",
    ],
    features: [
      "Real-time 1-on-1 & Group Messaging with delivery/read receipts, replies, and reactions.",
      "Secret Rooms protected by 6-digit access codes with ephemeral message lifecycles.",
      "Ghost Mode privacy toggle hiding online presence, active status, and last-seen visibility.",
      "Time Capsules cron scheduler, 24-hour Moments & Feelings status sharing, and in-chat ChatPlay polls.",
    ],
    technologies: [
      "React Native",
      "Expo Router",
      "NativeWind",
      "Node.js",
      "Express 5",
      "Socket.IO",
      "MongoDB",
      "TypeScript",
    ],
    githubLink: "https://github.com/Rajmehra725",
  },
  {
    id: "jan-connect",
    slug: "jan-connect",
    title: "Jan Connect (BJP)",
    tagline: "Civic Engagement, Community Grievance & Public Outreach Platform",
    category: "Full Stack",
    platform: "Web & Mobile",
    status: "Live",
    featured: true,
    image: "/images/Gatex.png",
    overview:
      "A civic engagement web application connecting citizens with constituency representatives. Features geographical mapping, structured grievance reporting, and public progress tracking.",
    challenge:
      "Citizen grievance reporting is often delayed by bureaucratic paperwork, lack of location verification, and minimal transparency into resolution status.",
    solution:
      "Developed a direct digital portal where constituents can log geotagged grievances with photo evidence, view regional milestones, and track administrative progress transparently.",
    architecture: [
      "Next.js 16 with React 19 for modern full-stack server architecture.",
      "Leaflet & OpenStreetMap for client-side geospatial map rendering.",
      "Zod schema validation guaranteeing clean input sanitation.",
      "Tailwind CSS and accessible UI components for frictionless usability on low-end devices.",
    ],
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
    slug: "baby-ai",
    title: "BABY AI (Sara)",
    tagline: "Interactive 3D WebGL AI Character & Voice Companion",
    category: "AI & 3D",
    platform: "Web",
    status: "Development",
    featured: true,
    image: "/images/Roomy.png",
    overview:
      "An experimental 3D interactive AI companion named Sara. Integrates real-time WebGL rendering with conversational intelligence and state-driven character animations.",
    challenge:
      "Running real-time 3D interactive characters directly in standard web browsers often causes high CPU usage, stuttering frame rates, and large download sizes.",
    solution:
      "Engineered lightweight GLSL shaders and state-machine driven skeletal animation loops using Three.js, maintaining fluid 60 FPS performance without heavy plugins.",
    architecture: [
      "Three.js WebGL rendering canvas with optimized ambient and point lighting.",
      "Animation state machine synchronizing Idle, Listening, Thinking, and Speaking states.",
      "Custom GLSL vertex shaders providing ambient breathing and responsive camera tracking.",
      "React state synchronization managing conversational state and avatar feedback.",
    ],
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
    slug: "raaz-universe",
    title: "Raaz Universe",
    tagline: "Futuristic Multi-Feature Digital Universe & Showcase Portal",
    category: "Next.js",
    platform: "Web",
    status: "Live",
    featured: false,
    image: "/images/Lyf.png",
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
    slug: "giar-website",
    title: "GIAR Website",
    tagline: "Official Academic Research Institute Digital Portal",
    category: "Next.js",
    platform: "Web",
    status: "Live",
    featured: false,
    image: "/images/Ajax.png",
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
    slug: "roomy",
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
    slug: "todos-system",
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
    slug: "radharani",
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
    slug: "ajax-form",
    title: "Ajax Interactive Form",
    tagline: "Asynchronous Form Processing & Real-Time Todo Validation",
    category: "Full Stack",
    platform: "Web",
    status: "Live",
    featured: false,
    image: "/images/Ajax.png",
    overview:
      "Demonstrating foundational JavaScript mechanics: zero-reload asynchronous submissions, client-side validation, and instant DOM updates.",
    objectives: ["Provide instant feedback and asynchronous data handling without full-page refreshes."],
    features: ["Vanilla JS asynchronous fetch patterns.", "Live input validation and error feedback."],
    technologies: ["JavaScript", "HTML5", "CSS3", "DOM API"],
    liveLink: "https://ajax-form.vercel.app/",
    githubLink: "https://github.com/Rajmehra725/Ajax-Form-",
  },
  {
    id: "raaz-gatex",
    slug: "raaz-gatex",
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

// Verified Timeline & Experience (Factual, no invented company stats)
export const TIMELINE_EXPERIENCE: TimelineItem[] = [
  {
    period: "2024 – Present",
    title: "Full Stack Developer & App Developer",
    role: "Full-Stack Software Engineer & Mobile Developer",
    organization: "Independent Development & Client Projects",
    description:
      "Engineering full stack web applications, Android mobile apps, and SaaS platforms. Architected the DeepEdu school management system, the Star News digital web and mobile news ecosystem, and civic portals.",
    highlights: [
      "Engineered multi-role education platform (DeepEdu) utilizing React Native and Expo Router.",
      "Delivered live news web application and companion Android mobile app for Star News Networks.",
      "Built interactive civic grievance platform Jan Connect with geospatial Leaflet mapping.",
      "Engineered high-performance web solutions deployed across Vercel and Render.",
    ],
  },
  {
    period: "2023 – 2024",
    title: "Full-Stack Web & 3D Interactive Development",
    role: "Full-Stack JavaScript / TypeScript Developer",
    organization: "Software Project Development",
    description:
      "Focused on high-performance React architectures, Next.js server-side rendering, WebGL 3D experiments (BABY AI), secure RESTful APIs, and MongoDB schema design.",
    highlights: [
      "Designed real-estate platform Roomy with interactive filtering and responsive animations.",
      "Engineered institutional research web portal for Goldsmith Institute of Advanced Research.",
      "Delivered production-grade Todos task management system with authenticated REST APIs.",
      "Created interactive 3D character prototypes in the browser using Three.js and WebGL.",
    ],
  },
  {
    period: "2022 – 2023",
    title: "Computer Science Foundations & Systems Programming",
    role: "Computer Science & Programming Studies",
    organization: "Academic Curriculum & Systems Foundations",
    description:
      "Established foundational knowledge in Object-Oriented Programming, Data Structures, Algorithms, C, C++, and asynchronous JavaScript.",
    highlights: [
      "Mastered low-level memory concepts and algorithm design in C and C++.",
      "Transitioned into web standards, DOM manipulation, and asynchronous JavaScript.",
      "Created foundational interactive projects including asynchronous AJAX form handlers.",
    ],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: "Master of Technology (M.Tech) — Computer Science & Engineering",
    specialization: "Artificial Intelligence & Machine Learning",
    status: "Currently Pursuing",
    period: "Currently Pursuing",
    institution: "AKS University",
    location: "Satna, Madhya Pradesh",
    focus:
      "Graduate academic specialization in Artificial Intelligence, Machine Learning, intelligent computing models, and algorithmic problem-solving (academic focus distinct from deployed full-stack & mobile client engineering).",
  },
  {
    degree: "Bachelor of Technology (B.Tech) — Computer Science & Engineering",
    specialization: "Computer Science & Engineering",
    status: "Completed",
    period: "Completed",
    institution: "AKS University",
    location: "Satna, Madhya Pradesh",
    focus:
      "Data Structures, Algorithms, Database Management Systems, Operating Systems, Software Engineering, and Modern Web Technologies.",
  },
];

// Technical Blog Articles (Genuine, Original, In-Depth)
export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "architecting-multi-role-saas-deepedu",
    title: "Architecting Multi-Role Education SaaS Platforms: A Deep Dive into DeepEdu",
    subtitle: "How to engineer unified administrative web portals and cross-platform mobile apps with synchronized role-based security.",
    category: "Full Stack & Mobile",
    readTime: "8 min read",
    datePublished: "2024-10-15",
    dateModified: "2026-11-13",
    coverImage: "/images/Roomy.png",
    excerpt:
      "Building DeepEdu required solving a fundamental architectural challenge: orchestrating four distinct user personas (Super Admin, Principal, Teacher, Student/Parent) across high-speed Next.js web dashboards and React Native mobile apps without data divergence.",
    technologies: ["React Native", "Expo Router", "Next.js", "Node.js", "MongoDB", "RBAC"],
    keyTakeaways: [
      "Implementing declarative Role-Based Access Control (RBAC) at the middleware level.",
      "Synchronizing attendance notifications between Node.js socket queues and native push services.",
      "Optimizing offline-first state caching for parents in low-connectivity areas.",
    ],
    content: [
      {
        heading: "The Challenge of Multi-Role Institutional Systems",
        body: [
          "School management ecosystems are inherently complex because each stakeholder requires an entirely different operational perspective. Principals require broad aggregate reporting, teachers need rapid attendance and grade submission interfaces, and parents require real-time updates regarding their children.",
          "When designing DeepEdu, my primary objective was ensuring strict data isolation while maintaining a single cohesive database and API layer.",
        ],
      },
      {
        heading: "Role-Based Security at the API Layer",
        body: [
          "Security cannot rely solely on frontend route guards. In DeepEdu, every API endpoint is protected by token-verified middleware that checks user permissions against strict institutional role hierarchies.",
          "By implementing centralized middleware in Node.js and Express, permissions are evaluated before any database query executes, preventing unauthorized horizontal or vertical data access.",
        ],
      },
      {
        heading: "Cross-Platform Mobile Usability with Expo Router",
        body: [
          "For parents and teachers, mobile accessibility is critical. Using React Native with Expo Router allowed me to build a high-performance cross-platform application with file-based routing and smooth Reanimated screen transitions.",
          "To accommodate varying network conditions across regional schools, local storage caching ensures previously fetched schedules and attendance logs remain instantly visible even when disconnected.",
        ],
      },
    ],
  },
  {
    slug: "high-throughput-digital-news-star-news",
    title: "High-Throughput Digital News Architecture: Lessons from Star News Networks",
    subtitle: "Strategies for achieving sub-second LCP, zero-downtime editorial updates, and fluid mobile feeds under regional traffic spikes.",
    category: "Next.js & Performance",
    readTime: "6 min read",
    datePublished: "2024-11-20",
    dateModified: "2026-11-13",
    coverImage: "/images/Ajax.png",
    excerpt:
      "Digital news media is uniquely demanding: breaking news events trigger sudden surges in traffic while readers expect instantaneous page loads. Here is how I structured the Next.js SSR pipeline and REST cache boundaries for Star News Networks.",
    technologies: ["Next.js", "Server-Side Rendering", "Tailwind CSS", "REST API", "Android SDK"],
    keyTakeaways: [
      "Stale-while-revalidate caching patterns for breaking news tickers.",
      "Optimizing image payloads with WebP and responsive srcset generation.",
      "Maintaining 60 FPS mobile list rendering in the companion Android application.",
    ],
    content: [
      {
        heading: "Why Speed Dictates News Platform Retention",
        body: [
          "In digital journalism, reader retention drops steeply for every additional second a page takes to render. Furthermore, search engines heavily prioritize fast Core Web Vitals (Largest Contentful Paint, Cumulative Layout Shift).",
          "For Star News Networks, server-side rendering with Next.js was selected to ensure every article arrives fully formed from the edge network with proper OpenGraph metadata for instant social sharing.",
        ],
      },
      {
        heading: "Dynamic Caching and Breaking News Tickers",
        body: [
          "Breaking news requires an optimal balance: pages must be cached to survive sudden traffic spikes, but new headline bulletins must appear without manual cache purges.",
          "By utilizing incremental cache revalidation intervals and lightweight REST endpoints for live tickers, we achieved sub-second initial page loads while keeping editorial feeds up to date.",
        ],
      },
    ],
  },
  {
    slug: "realtime-3d-character-webgl-baby-ai",
    title: "Real-Time 3D Web Character Engineering: Integrating Three.js with Conversational UI",
    subtitle: "Pioneering browser-based interactive 3D character animation loops and voice state machines in BABY AI (Sara).",
    category: "Three.js & 3D Web",
    readTime: "7 min read",
    datePublished: "2025-02-10",
    dateModified: "2026-11-13",
    coverImage: "/images/Roomy.png",
    excerpt:
      "Interactive 3D on the web is traditionally plagued by heavyweight asset bundles and erratic frame rates. In developing BABY AI (Sara), I engineered a lightweight shader and animation state machine that runs smoothly at 60 FPS on standard hardware.",
    technologies: ["Three.js", "WebGL Shaders", "React", "State Machines", "TypeScript"],
    keyTakeaways: [
      "Designing state-driven character animations (Idle, Listening, Thinking, Speaking).",
      "Using custom GLSL vertex shaders for ambient breathing motions without CPU overhead.",
      "Managing memory lifecycle and WebGL context loss recovery in single-page apps.",
    ],
    content: [
      {
        heading: "Bringing Lifelike Avatars to the Browser",
        body: [
          "Modern web applications are increasingly moving beyond static flat layouts into spatial, interactive experiences. However, rendering 3D characters in the browser requires strict GPU optimization to prevent browser lag.",
          "For BABY AI, the goal was creating an intuitive character avatar that responds visually to conversational states — listening, thinking, and talking.",
        ],
      },
      {
        heading: "Optimizing the Render Loop and Shaders",
        body: [
          "Rather than recalculating skeletal positions on every JavaScript animation frame, custom GLSL vertex shaders offload micro-motions (such as breathing and subtle ambient sway) directly to the GPU.",
          "This ensures the CPU remains completely unblocked for processing speech synthesis, state transitions, and responsive user interactions.",
        ],
      },
    ],
  },
  {
    slug: "building-scalable-nextjs-web-applications",
    title: "Building Production-Ready Next.js Web Applications: Architecture and SEO",
    subtitle: "A practical guide to structuring Next.js 16 App Router projects for high performance, accessibility, and search engine discoverability.",
    category: "Web Development",
    readTime: "7 min read",
    datePublished: "2025-04-12",
    dateModified: "2026-11-13",
    coverImage: "/images/Gatex.png",
    excerpt:
      "Next.js App Router represents a paradigm shift in full-stack JavaScript. This article covers architectural best practices, metadata optimization, JSON-LD structured data, and performance tuning for production deployments.",
    technologies: ["Next.js", "React 19", "TypeScript", "Technical SEO", "JSON-LD"],
    keyTakeaways: [
      "Distinguishing Server Components from Client Components to minimize client JS bundles.",
      "Implementing dynamic Next.js Metadata API for canonical URLs and Open Graph tags.",
      "Injecting valid JSON-LD schemas for Google rich snippets without hydration errors.",
    ],
    content: [
      {
        heading: "The Foundation: Server-First Component Architecture",
        body: [
          "One of the most impactful architectural advantages of Next.js App Router is React Server Components (RSC). By keeping data-fetching and heavy rendering on the server, zero JavaScript bundle weight is sent to the client for purely presentational sections.",
          "Reserve client components ('use client') exclusively for interactive states like search inputs, accordion toggles, and modal dialogs.",
        ],
      },
      {
        heading: "Technical SEO and Structured Data",
        body: [
          "A great web application is ineffective if your target audience cannot find it. Incorporating dynamic metadata, canonical tags, and structured JSON-LD schemas ensures search engines and AI crawlers understand your content context precisely.",
          "Using clean semantic tags and verifying schema validity prevents common crawl issues and elevates discoverability.",
        ],
      },
    ],
  },
  {
    slug: "software-development-opportunities-seoni-mp",
    title: "Local Software Development & Digital Growth in Seoni, Madhya Pradesh",
    subtitle: "Why businesses, schools, and entrepreneurs in Seoni benefit from modern custom software, web platforms, and mobile apps.",
    category: "Local Tech & Seoni",
    readTime: "6 min read",
    datePublished: "2025-06-18",
    dateModified: "2026-11-13",
    coverImage: "/images/Todos.png",
    excerpt:
      "How digital transformation is empowering businesses in Seoni and across Madhya Pradesh: from custom billing and management software to modern e-commerce websites and Android applications.",
    technologies: ["Local SEO", "Software Development", "React Native", "Next.js", "Seoni MP"],
    keyTakeaways: [
      "Direct advantages of working with an experienced local developer in Seoni.",
      "Overcoming common digital hurdles for local educational institutions and retailers.",
      "Modernizing legacy processes with custom web and mobile software.",
    ],
    content: [
      {
        heading: "The Emerging Digital Ecosystem in Seoni",
        body: [
          "Seoni is a vibrant district in Madhya Pradesh with growing commercial and educational sectors. As digital adoption increases across India, local businesses, schools, healthcare providers, and retail stores require software tailored to their regional workflows.",
          "Off-the-shelf software often comes with expensive ongoing monthly licensing fees, complex bloated interfaces, and zero local support.",
        ],
      },
      {
        heading: "Custom Software Built for Regional Needs",
        body: [
          "Whether building an institutional school management system like DeepEdu, a digital news portal, or a customer ordering application, custom development ensures your software addresses exact local requirements.",
          "Working directly with a software engineer in Seoni eliminates agency middlemen, streamlines real-time communication in IST, and delivers scalable production code.",
        ],
      },
    ],
  },
  {
    slug: "exploring-ai-ml-foundations-mtech-cse",
    title: "Academic Exploration in Artificial Intelligence & Machine Learning During M.Tech CSE",
    subtitle: "Connecting practical full-stack software engineering with graduate AI and Machine Learning studies at AKS University, Satna.",
    category: "AI/ML & Learning",
    readTime: "6 min read",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    coverImage: "/images/raj-mehra-profile-landscape.webp",
    excerpt:
      "Pursuing a Master of Technology (M.Tech) in Computer Science & Engineering with an AI/ML specialization provides structured mathematical rigor behind modern software systems — bridging algorithmic thinking with full-stack engineering practice.",
    technologies: ["Artificial Intelligence", "Machine Learning", "Computer Science", "M.Tech CSE", "Systems Thinking"],
    keyTakeaways: [
      "Treating AI/ML as rigorous graduate study rather than buzzword marketing.",
      "How data pipelines, API latency, and backend storage foundations complement intelligent software design.",
      "Balancing full-stack application delivery with continuous graduate research at AKS University, Satna.",
    ],
    content: [
      {
        heading: "Why Strong Software Engineering Supports AI/ML Study",
        body: [
          "Across web applications built with Next.js and mobile platforms in React Native, understanding clean data flow, schema design, and reliable REST contracts builds the exact systems discipline needed when studying data-driven and intelligent computing models.",
          "Rather than viewing software engineering and Artificial Intelligence / Machine Learning as separate silos, my M.Tech CSE (AI/ML) studies at AKS University deepen the mathematical and algorithmic foundations behind software architecture.",
        ],
      },
      {
        heading: "Honest Positioning Between Study and Production Work",
        body: [
          "In personal engineering branding, accuracy matters: while my delivered client and production work spans full-stack web apps, Android news applications, and cross-platform SaaS backends, Artificial Intelligence and Machine Learning remain my active academic specialization as I pursue my M.Tech degree.",
          "Keeping continuous curiosity — understanding data structures, learning mechanics cleanly, and refining engineering fundamentals — remains the foundation for building more helpful tools in the future.",
        ],
      },
    ],
  },
];

// Comprehensive FAQ Data for Answer Engine Optimization (AEO) & Search
export const FAQ_DATA = [
  {
    category: "Identity & Brand",
    question: "Who is Raj Mehra?",
    answer:
      "Raj Mehra is an independent Full Stack Developer and App Developer based in Seoni, Madhya Pradesh, India. He builds modern websites, scalable full-stack web applications, and cross-platform mobile apps for Android and iOS using Next.js, React, React Native, and Node.js.",
  },
  {
    category: "Identity & Brand",
    question: "Who is Raaz Mehra?",
    answer:
      "Raaz Mehra is the professional and alternate identity of Raj Mehra. Both names represent the same individual developer, software engineer, and creator of the portfolio at theraazprofile.vercel.app.",
  },
  {
    category: "Professional Services",
    question: "What does Raj Mehra do?",
    answer:
      "Raj Mehra designs, develops, and maintains digital software products. His primary services include modern website development, full-stack application development, mobile application development (Android/iOS), backend API engineering, website speed optimization, and technical SEO solutions.",
  },
  {
    category: "Skills & Specialization",
    question: "Is Raj Mehra a Full Stack Developer?",
    answer:
      "Yes. Raj Mehra specializes in full-stack JavaScript and TypeScript development, building responsive frontends with React 19, Next.js 16, and Tailwind CSS, alongside robust backend services with Node.js, Express, MongoDB, and PostgreSQL.",
  },
  {
    category: "Technology Stack",
    question: "What technologies does Raj Mehra use?",
    answer:
      "Raj Mehra specializes in TypeScript, Next.js 16 (App Router), React 19, React Native, Expo Router, Tailwind CSS, Node.js, Express, MongoDB, PostgreSQL, Three.js (WebGL), and Framer Motion.",
  },
  {
    category: "Services Offered",
    question: "What services does Raj Mehra offer?",
    answer:
      "Raj Mehra offers 8 primary services: 1) Website Development, 2) Full Stack Development, 3) Mobile App Development, 4) UI/UX Development, 5) Backend Development, 6) API Integration, 7) Website Optimization, and 8) SEO and Digital Solutions.",
  },
  {
    category: "Mobile Capabilities",
    question: "Does Raj Mehra develop mobile apps?",
    answer:
      "Yes. Raj Mehra develops native-grade cross-platform mobile applications for Android and iOS using React Native and Expo Router, including offline data caching, push notifications, and fluid 60 FPS gesture animations.",
  },
  {
    category: "Location & Coverage",
    question: "Where is Raj Mehra based?",
    answer:
      "Raj Mehra is based in Seoni, Madhya Pradesh, India (PIN Code: 480661). He works with clients in Seoni, across Madhya Pradesh and Central India, and collaborates remotely with clients across India and internationally in the IST timezone (UTC+5:30).",
  },
  {
    category: "Projects & Track Record",
    question: "What projects has Raj Mehra developed?",
    answer:
      "Verified projects engineered by Raj Mehra include DeepEdu (a multi-role school management SaaS and mobile platform), Star News Networks Website & Android App (a high-traffic digital news ecosystem), Jan Connect (a civic engagement and grievance tracking platform), and BABY AI (an interactive 3D WebGL conversational character companion).",
  },
  {
    category: "Hiring & Contact",
    question: "How can someone contact Raj Mehra?",
    answer:
      "You can contact Raj Mehra directly via WhatsApp at +91 7509291446, email nagiyaraj.725@gmail.com, or through the contact inquiry form on his official portfolio website at theraazprofile.vercel.app/contact.",
  },
];
