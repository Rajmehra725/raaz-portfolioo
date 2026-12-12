// data/biographyData.ts
// Bilingual documentary biography data for Raj Mehra (Raj Dehariya / Raaz Mehra)
// Strictly grounded in verified autobiographical facts provided by the owner.

export type BiographyLocale = "en" | "hi";

export const BIOGRAPHY_CONFIG = {
  // Chapter 8 (Personal Challenges) is hidden from the public version by default.
  // Enable only after explicit owner approval by setting NEXT_PUBLIC_BIOGRAPHY_SHOW_CH8="true".
  showPersonalChallengesChapter: process.env.NEXT_PUBLIC_BIOGRAPHY_SHOW_CH8 === "true",
  siteUrl: "https://theraazprofile.vercel.app",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
};

export const VERIFIED_BIOGRAPHY_IDENTITY = {
  primaryName: "Raj Mehra",
  alternateNames: ["Raj Dehariya", "Raaz Mehra"],
  githubUrl: "https://github.com/Rajmehra725",
  // Preserving already-verified public profiles from existing portfolio configuration
  linkedinUrl: "https://www.linkedin.com/in/raj-mehra-181a80233/",
  instagramUrl: "https://www.instagram.com/itzzzme_raazzz/",
  en: {
    name: "Raj Mehra",
    alternateLine: "Also known as Raj Dehariya and Raaz Mehra",
    profession: "Software Engineer | Full Stack Developer | App Developer",
    education: "B.Tech in Computer Science and Engineering, AKS University, Satna — Completed",
    birth: "16 June 2003 — Born at a Government Hospital in Seoni district, Madhya Pradesh, India",
    hometown: "Village Bakodi, Seoni district, Madhya Pradesh, India",
    fatherName: "Mahajan Dehariya",
    family: "Father, mother, one brother, and three sisters",
    locationShort: "Seoni, Madhya Pradesh, India",
  },
  hi: {
    name: "राज मेहरा (Raj Mehra)",
    alternateLine: "अन्य नाम: राज देहरिया (Raj Dehariya) और राज़ मेहरा (Raaz Mehra)",
    profession: "सॉफ्टवेयर इंजीनियर | फुल स्टैक डेवलपर | ऐप डेवलपर",
    education: "B.Tech (कंप्यूटर साइंस एंड इंजीनियरिंग), AKS विश्वविद्यालय, सतना — पूर्ण",
    birth: "16 जून 2003 — शासकीय अस्पताल, सिवनी जिला, मध्य प्रदेश, भारत",
    hometown: "ग्राम बकोडी, सिवनी जिला, मध्य प्रदेश, भारत",
    fatherName: "महाजन देहरिया",
    family: "माता-पिता, एक भाई और तीन बहनें",
    locationShort: "सिवनी, मध्य प्रदेश, भारत",
  },
};

export interface BiographyProjectCard {
  id: string;
  name: string;
  roleOrType: string;
  description: string;
  image: string;
  imageAlt: string;
  isActualScreenshot: boolean;
  visualBadge: string;
  verificationNote: string;
  portfolioSlug?: string;
}

export interface BiographyChapter {
  id: string;
  number: number;
  displayCode: string;
  timelineLabel: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  bullets?: string[];
  dialogueHighlight?: {
    label: string;
    exchanges: { speaker: string; text: string }[];
  };
  pullQuote?: string;
  noteDisclosure?: string;
  visual: {
    src: string;
    alt: string;
    caption: string;
    isIllustrativeAi: boolean;
  };
  projectCards?: BiographyProjectCard[];
  isPrivateDefaultHidden?: boolean;
}

export interface BiographyFaqItem {
  question: string;
  answer: string;
}

export interface BiographyLocaleContent {
  meta: {
    title: string;
    description: string;
    keywords: string[];
    canonical: string;
  };
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    supportingLine: string;
    ctaLabel: string;
    localeSwitchLabel: string;
    localeSwitchHref: string;
  };
  aeoBlock: {
    heading: string;
    summary: string;
    factsTitle: string;
    facts: { label: string; value: string }[];
  };
  tocTitle: string;
  timelineTitle: string;
  chapters: BiographyChapter[];
  closing: {
    quote: string;
    name: string;
    alternateNames: string;
    profession: string;
  };
  faqHeading: string;
  faqSubheading: string;
  faqs: BiographyFaqItem[];
  navLabels: {
    previousChapter: string;
    nextChapter: string;
    chapterPrefix: string;
    illustrativeLabel: string;
    screenshotLabel: string;
    explorePortfolioTitle: string;
    links: { label: string; href: string }[];
  };
}

const ENGLISH_CONTENT: BiographyLocaleContent = {
  meta: {
    title: "Raj Mehra Biography – Life Story, Education & Software Engineering Journey",
    description:
      "Official cinematic biography of Raj Mehra, also known as Raj Dehariya and Raaz Mehra — Software Engineer, Full Stack Developer, and App Developer from Bakodi, Seoni district, Madhya Pradesh, India.",
    keywords: [
      "Raj Mehra",
      "Raj Mehra biography",
      "Raj Dehariya",
      "Raaz Mehra",
      "Raj Mehra software engineer",
      "Raj Mehra Seoni",
      "Raj Mehra Madhya Pradesh",
      "AKS University Satna B.Tech CSE",
      "Bakodi Seoni",
    ],
    canonical: "https://theraazprofile.vercel.app/biography/en",
  },
  breadcrumbHome: "Home",
  breadcrumbCurrent: "Biography (English)",
  hero: {
    eyebrow: "OFFICIAL BIOGRAPHY DOCUMENTARY EDITION",
    title: "THE STORY OF RAJ MEHRA",
    subtitle: "From Bakodi to the World of Technology",
    supportingLine: "The Journey of a Dreamer, Creator & Software Engineer",
    ctaLabel: "Begin the Journey",
    localeSwitchLabel: "हिंदी में पढ़ें (Hindi)",
    localeSwitchHref: "/biography/hi",
  },
  aeoBlock: {
    heading: "Who is Raj Mehra?",
    summary:
      "Raj Mehra — also known as Raj Dehariya and Raaz Mehra — is an Indian Software Engineer, Full Stack Developer, and App Developer born on 16 June 2003 in Seoni district, Madhya Pradesh, India, and raised in the village of Bakodi. He completed his B.Tech in Computer Science and Engineering from AKS University, Satna, taught at Sunflower Public School, Payli Khurd (2024–2026), and builds web and mobile software focused on real-world problems including Star News Networks, the DeepEdu software concept, SmileyX, and Raaz digital tools.",
    factsTitle: "Verified Identity & Profile Record",
    facts: [
      { label: "Primary Name", value: "Raj Mehra" },
      { label: "Also Known As", value: "Raj Dehariya • Raaz Mehra (Same Person)" },
      { label: "Profession", value: "Software Engineer | Full Stack Developer | App Developer" },
      { label: "Date & Place of Birth", value: "16 June 2003 • Government Hospital, Seoni district, MP" },
      { label: "Native Village", value: "Bakodi, Seoni district, Madhya Pradesh, India" },
      { label: "Father's Name", value: "Mahajan Dehariya" },
      { label: "Education", value: "B.Tech in CSE, AKS University, Satna (Completed)" },
      { label: "GitHub", value: "github.com/Rajmehra725" },
    ],
  },
  tocTitle: "Story Chapters",
  timelineTitle: "Life & Engineering Timeline",
  chapters: [
    {
      id: "chapter-1",
      number: 1,
      displayCode: "CHAPTER 01",
      timelineLabel: "Childhood • Bakodi",
      title: "Where the Story Began",
      subtitle: "Roots in Bakodi village, Seoni district, Madhya Pradesh",
      paragraphs: [
        "My story began in a small village called Bakodi in Seoni district, Madhya Pradesh, India. I was born in a government hospital in Seoni district, and from the very beginning, life was grounded in simplicity, warmth, and everyday curiosity.",
        "I grew up in a modest, supportive family alongside my father, Mahajan Dehariya, my mother, one brother, and three sisters. I spent my childhood years in Bakodi until Class 8, surrounded by village lanes, open fields, and a close-knit community.",
        "Those early years were filled with balance — enjoying both my studies and hours spent outdoors. I played traditional and neighbourhood games including Gilli Danda, Cricket, Hide and Seek, Gutta, Khippi, and Carrom.",
        "From a very young age, I found a natural interest in mathematics. My teachers considered me a sincere student, and I was fortunate to grow up surrounded by affection from my teachers, family, and friends.",
      ],
      bullets: [
        "Gilli Danda & Cricket",
        "Hide and Seek & Gutta",
        "Khippi & Carrom",
        "Early interest in Mathematics",
      ],
      pullQuote: "Simple beginnings in Bakodi taught curiosity, patience, and joy in learning.",
      visual: {
        src: "/images/biography/ch1-bakodi-village.svg",
        alt: "Illustrative sunrise over a peaceful rural village path and green fields representing Bakodi in Seoni district, Madhya Pradesh",
        caption: "Illustrative visual: Sunrise over rural Madhya Pradesh village paths and green fields (Bakodi, Seoni).",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-2",
      number: 2,
      displayCode: "CHAPTER 02",
      timelineLabel: "School Years • Class 1–12",
      title: "School Days and Teachers",
      subtitle: "From Bakodi to Seoni and Bakhari",
      paragraphs: [
        "My foundational schooling from Class 1 to Class 8 took place in my village. Those classrooms shaped my daily discipline and strengthened my curiosity for numbers and logic.",
        "For Class 9 and Class 10, I studied at Excellence School in Seoni, stepping into a broader academic environment. Later, I completed Class 12 with Mathematics from Bakhari.",
        "Throughout school, my favourite subjects were Mathematics and Computer. Subjects like Physics and Chemistry felt challenging at times, yet my teachers stood beside me, encouraged my efforts, and helped me steadily improve.",
        "My school years remain among the brightest and most memorable chapters of my life.",
      ],
      bullets: [
        "Class 1–8: Village school, Bakodi",
        "Class 9–10: Excellence School, Seoni",
        "Class 12 (Mathematics): Bakhari",
        "Favourite subjects: Mathematics and Computer",
      ],
      visual: {
        src: "/images/biography/ch2-school-math.svg",
        alt: "Illustrative Indian classroom with a mathematics blackboard, wooden desks, notebooks, and warm morning sunlight",
        caption: "Illustrative visual: Mathematics blackboard and warm sunlit Indian classroom.",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-3",
      number: 3,
      displayCode: "CHAPTER 03",
      timelineLabel: "First Computer Spark",
      title: "The Childhood Dream of Becoming a Hacker",
      subtitle: "Curiosity, technology, and a memorable classroom moment",
      paragraphs: [
        "Even as a child, I was deeply fascinated by how mobile phones and computers worked. The very first time I used a computer was at school — and that single experience sparked a lasting curiosity about technology.",
        "Like many curious young learners trying to understand the hidden world behind screens, I once imagined becoming a hacker — not out of mischief, but out of awe for the power of computing.",
        "One classroom conversation from those days became a signature memory that still brings a smile whenever I recall it:",
      ],
      dialogueHighlight: {
        label: "A Memorable Classroom Moment",
        exchanges: [
          {
            speaker: "Teacher",
            text: "A teacher asked students what they wanted to become. Some answered Doctor, Police Officer, and Army. Then the teacher turned to me and asked: \"Raj, what do you want to become?\"",
          },
          {
            speaker: "Raj Mehra",
            text: "\"Sir, Hacker.\"",
          },
          {
            speaker: "Teacher & Raj",
            text: "The teacher wondered what that meant. I explained with humour: \"Sir, someone who can steal your sleep without even asking you.\" (Original Hindi: \"Sir, ye wahi hai jo aapse bina puchhe aapki neend uda le.\")",
          },
        ],
      },
      pullQuote: "\"Sir, someone who can steal your sleep without even asking you.\" — Childhood humour from pure curiosity about how computers work.",
      visual: {
        src: "/images/biography/ch3-hacker-dream.svg",
        alt: "Illustrative atmospheric school computer lab with vintage monitor and soft green learning terminal glow",
        caption: "Illustrative visual: Atmospheric school computer terminal symbolizing early technological curiosity and ethical learning.",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-4",
      number: 4,
      displayCode: "CHAPTER 04",
      timelineLabel: "Engineering Year 1",
      title: "The First Technical Project",
      subtitle: "Stepping into practical building with Face Detection",
      paragraphs: [
        "During the first year of my engineering studies, I built my first hands-on technical project focused on Face Detection.",
        "It marked an important transition — moving from simply being fascinated by computers to actively exploring how practical software systems are constructed through code and experimentation.",
      ],
      noteDisclosure:
        "Transparency note: The exact programming language and technical implementation details of this first-year academic Face Detection exploration are not recorded as verified specifications and are intentionally left uninvented.",
      visual: {
        src: "/images/biography/ch4-face-detection.svg",
        alt: "Illustrative computer science monitor showing an abstract wireframe detection bounding interface with zero personal biometric data",
        caption: "Illustrative visual: Abstract geometric face-detection boundary interface in an engineering lab.",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-5",
      number: 5,
      displayCode: "CHAPTER 05",
      timelineLabel: "B.Tech CSE • AKS University",
      title: "AKS University: Engineering and Growth",
      subtitle: "Completing B.Tech in Computer Science and Engineering at Satna",
      paragraphs: [
        "I pursued and completed my Bachelor of Technology (B.Tech) in Computer Science and Engineering at AKS University, Satna.",
        "My college years were deeply meaningful and memorable. The academic environment, faculty guidance, and daily exploration helped shape my understanding of software engineering.",
        "Learning how to write software seriously did not come without hesitation. My biggest challenge in learning coding was teaching myself to truly believe that I could do it. With confidence, curiosity, passion for learning, and consistent practice, that barrier gradually gave way to momentum.",
      ],
      pullQuote: "\"First, believe that you can do it. Then keep learning and practising.\"",
      visual: {
        src: "/images/biography/ch5-university-coding.svg",
        alt: "Illustrative engineering college computer laboratory with workstations and warm light symbolizing programming study",
        caption: "Illustrative visual: Generic engineering university coding laboratory environment.",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-6",
      number: 6,
      displayCode: "CHAPTER 06",
      timelineLabel: "2024 – 2026 • Teaching",
      title: "Sunflower Public School: A Life-Changing Experience",
      subtitle: "Teaching in Payli Khurd and discovering the seed of DeepEdu",
      paragraphs: [
        "From 2024 to 2026, I worked as a teacher at Sunflower Public School in Payli Khurd. I consider those years among the most rewarding and transformative experiences of my life.",
        "Standing inside real classrooms and observing day-to-day school operations gave me firsthand perspective on the operational challenges institutions face every single day:",
        "Seeing these recurring administrative bottlenecks sparked a persistent question inside me: \"Can technology make these everyday school tasks easier?\" That question directly inspired the concept behind DeepEdu.",
      ],
      bullets: [
        "Attendance management",
        "Homework management",
        "Fee management",
        "Maintaining school records and files",
        "Organizing everyday school activities",
      ],
      pullQuote: "\"Can technology make these everyday school tasks easier?\" — The personal realization that sparked the DeepEdu idea.",
      visual: {
        src: "/images/biography/ch6-sunflower-school.svg",
        alt: "Illustrative visual showing traditional school attendance registers and record books transitioning toward a modern digital workflow dashboard concept",
        caption: "Illustrative visual: Paper attendance and record registers inspiring the digital workflow concept of DeepEdu.",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-7",
      number: 7,
      displayCode: "CHAPTER 07",
      timelineLabel: "Engineering & Creations",
      title: "From Observing Problems to Building Software",
      subtitle: "Turning everyday bottlenecks into web and mobile applications",
      paragraphs: [
        "My philosophy as a Software Engineer, Full Stack Developer, and App Developer begins with real problems experienced in everyday life — whether delivering news smoothly on mobile, organizing school administration, connecting communication workflows, or crafting practical digital utilities.",
        "Each project below represents a real step in my technical journey:",
      ],
      visual: {
        src: "/images/biography/ch7-developer-workspace.svg",
        alt: "Illustrative software developer workspace with dual monitor code layout and mobile application mockup stand",
        caption: "Illustrative visual: Full-stack and mobile development workspace.",
        isIllustrativeAi: true,
      },
      projectCards: [
        {
          id: "star-news",
          name: "Star News Networks",
          roleOrType: "First Professional Client Project • Android App & Website",
          description:
            "My first professional client project, where I worked on both an Android mobile application and a news portal website.",
          image: "/images/biography/ch7-starnews-concept.svg",
          imageAlt: "Illustrative concept visual representing the Star News Networks web platform and Android news app",
          isActualScreenshot: false,
          visualBadge: "Illustrative Concept Visual",
          verificationNote: "First client engagement spanning mobile and web delivery (no unverified traffic metrics claimed).",
          portfolioSlug: "star-news-website",
        },
        {
          id: "deepedu",
          name: "DeepEdu",
          roleOrType: "School Management Software Concept",
          description:
            "A school management software idea inspired directly by the attendance, homework, fee, and record-keeping challenges I observed while working as a teacher.",
          image: "/images/biography/ch7-deepedu-concept.svg",
          imageAlt: "Illustrative concept visual depicting DeepEdu school administration workflow modules",
          isActualScreenshot: false,
          visualBadge: "Illustrative Concept Visual",
          verificationNote: "Concept & architecture inspired by 2024–2026 school workflows; not represented as an already-deployed school SaaS network.",
          portfolioSlug: "deepedu",
        },
        {
          id: "smileyx",
          name: "SmileyX",
          roleOrType: "Messaging & Communication Application Project",
          description:
            "An application project centered around digital messaging and real-time communication workflows.",
          image: "/images/biography/ch7-smileyx-concept.svg",
          imageAlt: "Illustrative concept visual for the SmileyX messaging and communication application",
          isActualScreenshot: false,
          visualBadge: "Illustrative Concept Visual",
          verificationNote: "Illustrative representation — concept application interface (no live production claims invented).",
        },
        {
          id: "raaz",
          name: "Raaz (Digital Tools & Web)",
          roleOrType: "Digital Tools & Web Projects",
          description:
            "A suite of digital tools and web experiences focused on practical, accessible software utilities on the web.",
          image: "/images/Gatex.png",
          imageAlt: "Actual repository screenshot of the RaazGateX web application included in the portfolio repository",
          isActualScreenshot: true,
          visualBadge: "Repository Screenshot (RaazGateX)",
          verificationNote: "Verified local repository screenshot from Raaz web projects.",
          portfolioSlug: "raaz-gatex",
        },
      ],
    },
    {
      id: "chapter-8",
      number: 8,
      displayCode: "CHAPTER 08",
      timelineLabel: "Quiet Reflection",
      title: "Personal Challenges",
      subtitle: "Navigating emotional distance with dignity",
      isPrivateDefaultHidden: true,
      paragraphs: [
        "Alongside studies and building software, life also brought a difficult emotional chapter when someone close to me became distant.",
        "That period tested my emotional resilience in quiet, personal ways. Rather than letting adversity define my path, it taught me stillness, patience, and how to keep moving forward with self-respect.",
      ],
      visual: {
        src: "/images/biography/ch8-quiet-reflection.svg",
        alt: "Illustrative twilight road with a distant solitary silhouette walking away under soft dusk light",
        caption: "Illustrative visual: Quiet road at dusk representing quiet reflection and moving forward.",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-9",
      number: 9,
      displayCode: "CHAPTER 09",
      timelineLabel: "Principles & Values",
      title: "Inspiration and Personal Values",
      subtitle: "Role models, inner strength, and a guiding principle",
      paragraphs: [
        "My values and determination draw deep inspiration from two towering figures in Indian history: Dr. Bhimrao Ambedkar and Chhatrapati Shivaji Maharaj — symbols of knowledge, constitutional dignity, courage, and self-reliance.",
        "When I look inward, I recognize self-confidence as my greatest strength — the quiet assurance that helps me step into unfamiliar codebases and solve difficult problems. At the same time, one personal trait I openly view as a vulnerability is that I find it difficult to hold hatred toward anyone.",
        "If I distill one lifelong principle from everything I have witnessed, it is simple: \"Sangati best honi chahiye\" — the company we keep and the people we surround ourselves with deeply shape who we become.",
      ],
      bullets: [
        "Inspired by: Dr. Bhimrao Ambedkar & Chhatrapati Shivaji Maharaj",
        "Greatest Strength: Self-Confidence",
        "Personal Reflection: Finds it difficult to hate anyone",
        "Core Principle: \"Sangati best honi chahiye\"",
      ],
      pullQuote: "\"Sangati best honi chahiye.\" — The company and people we surround ourselves with matter.",
      visual: {
        src: "/images/biography/ch9-values-inspiration.svg",
        alt: "Illustrative respectful still-life featuring study books, brass lamp, and classical stone arch architecture bathed in warm light",
        caption: "Illustrative visual: Study volumes and timeless stone arches symbolizing wisdom, courage, and values.",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-10",
      number: 10,
      displayCode: "CHAPTER 10",
      timelineLabel: "Horizon Ahead",
      title: "The Future I Want to Build",
      subtitle: "Creating meaningful products and employment opportunities",
      paragraphs: [
        "Looking five to ten years ahead, my central ambition is not merely personal success — it is reaching a position where I can create meaningful employment opportunities for many people.",
        "I want to build thoughtful software products that genuinely simplify everyday life for ordinary people.",
        "Everything I continue to learn rests on a straightforward personal code:",
      ],
      bullets: [
        "Keep learning technology continuously.",
        "Keep practising with consistency.",
        "Fix bugs instead of giving up.",
        "Do not abandon work just because it becomes difficult.",
        "Failure should create learning — never fear.",
      ],
      pullQuote: "\"The journey is not finished. There is still much to learn, many problems to solve and many ideas waiting to become reality.\"",
      visual: {
        src: "/images/biography/ch10-future-vision.svg",
        alt: "Illustrative panoramic dawn horizon with golden interconnected structural light nodes symbolizing growth and building future opportunities",
        caption: "Illustrative visual: Dawn horizon representing lifelong engineering curiosity and building future opportunities.",
        isIllustrativeAi: true,
      },
    },
  ],
  closing: {
    quote:
      "The journey is not finished. There is still much to learn, many problems to solve and many ideas waiting to become reality.",
    name: "Raj Mehra",
    alternateNames: "Also known as Raj Dehariya and Raaz Mehra",
    profession: "Software Engineer | Full Stack Developer | App Developer",
  },
  faqHeading: "Factual Biography Questions & Answers",
  faqSubheading: "Direct verified answers grounded strictly in the biography of Raj Mehra (Raj Dehariya / Raaz Mehra).",
  faqs: [
    {
      question: "Who is Raj Mehra?",
      answer:
        "Raj Mehra (also known as Raj Dehariya and Raaz Mehra) is an Indian Software Engineer, Full Stack Developer, and App Developer from Bakodi village in Seoni district, Madhya Pradesh. He completed his B.Tech in Computer Science and Engineering at AKS University, Satna, and builds web applications and mobile apps focused on everyday problem-solving.",
    },
    {
      question: "Is Raj Mehra also known as Raj Dehariya?",
      answer:
        "Yes. Raj Mehra and Raj Dehariya refer to the exact same person. Both names identify the same software engineer and developer from Seoni district, Madhya Pradesh.",
    },
    {
      question: "Is Raaz Mehra the same person as Raj Mehra?",
      answer:
        "Yes. Raaz Mehra is another widely used professional name for Raj Mehra. Raj Mehra, Raj Dehariya, and Raaz Mehra all refer to the same individual.",
    },
    {
      question: "Where is Raj Mehra from?",
      answer:
        "Raj Mehra is from Bakodi village in Seoni district, Madhya Pradesh, India. He was born on 16 June 2003 at a government hospital in Seoni district.",
    },
    {
      question: "What did Raj Mehra study?",
      answer:
        "After studying Class 1 to 8 in his village, Class 9–10 at Excellence School in Seoni, and Class 12 with Mathematics from Bakhari, Raj Mehra completed his B.Tech in Computer Science and Engineering.",
    },
    {
      question: "Which university did Raj Mehra graduate from?",
      answer:
        "Raj Mehra completed his B.Tech degree in Computer Science and Engineering from AKS University, Satna, Madhya Pradesh, India.",
    },
    {
      question: "What software projects has Raj Mehra worked on?",
      answer:
        "Raj Mehra has worked on Star News Networks (Android app and news website), the DeepEdu school management software concept, the SmileyX messaging and communication application project, and Raaz digital tools and web experiences.",
    },
    {
      question: "What inspired the idea of DeepEdu?",
      answer:
        "While working as a teacher at Sunflower Public School, Payli Khurd from 2024 to 2026, Raj Mehra observed everyday challenges in attendance management, homework, fee records, filing systems, and daily activities — inspiring the question of how software could simplify school workflows and sparking the DeepEdu idea.",
    },
    {
      question: "What was Raj Mehra's first professional client project?",
      answer:
        "Star News Networks was Raj Mehra's first professional client project, where he worked on both an Android mobile application and a website for a digital news platform.",
    },
    {
      question: "What is Raj Mehra's professional ambition?",
      answer:
        "Over the next 5 to 10 years, Raj Mehra aims to build software products that make everyday life easier for people and reach a position where he can provide meaningful employment opportunities to many others.",
    },
  ],
  navLabels: {
    previousChapter: "Previous Chapter",
    nextChapter: "Next Chapter",
    chapterPrefix: "Chapter",
    illustrativeLabel: "Illustrative AI/Conceptual Visual — Not a real photograph",
    screenshotLabel: "Actual Repository Screenshot",
    explorePortfolioTitle: "Continue Exploring Raj Mehra's Official Work",
    links: [
      { label: "About", href: "/about-raj-mehra" },
      { label: "Photo Gallery", href: "/gallery" },
      { label: "Career & Education", href: "/#experience" },
      { label: "Projects", href: "/projects" },
      { label: "Services", href: "/services" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
};

const HINDI_CONTENT: BiographyLocaleContent = {
  meta: {
    title: "राज मेहरा की जीवनी – बचपन, शिक्षा और सॉफ्टवेयर इंजीनियर बनने का सफर",
    description:
      "राज मेहरा (राज देहरिया और राज़ मेहरा) की आधिकारिक जीवनी — ग्राम बकोडी, सिवनी (मध्य प्रदेश) से सॉफ्टवेयर इंजीनियर, फुल स्टैक और ऐप डेवलपर बनने तक की वास्तविक जीवन यात्रा।",
    keywords: [
      "राज मेहरा",
      "राज मेहरा की जीवनी",
      "राज मेहरा सॉफ्टवेयर इंजीनियर",
      "राज देहरिया",
      "राज़ मेहरा",
      "राज मेहरा सिवनी",
      "राज मेहरा सीवनी",
      "बकोडी सिवनी मध्य प्रदेश",
      "AKS विश्वविद्यालय सतना",
    ],
    canonical: "https://theraazprofile.vercel.app/biography/hi",
  },
  breadcrumbHome: "मुख्य पृष्ठ",
  breadcrumbCurrent: "जीवनी (हिंदी)",
  hero: {
    eyebrow: "आधिकारिक जीवन-यात्रा वृत्तचित्र संस्करण",
    title: "THE STORY OF RAJ MEHRA",
    subtitle: "बकोडी से तकनीक की दुनिया तक का सफर",
    supportingLine: "एक सपने देखने वाले, सृजनकर्ता और सॉफ्टवेयर इंजीनियर की सच्ची कहानी",
    ctaLabel: "सफर शुरू करें",
    localeSwitchLabel: "Read in English",
    localeSwitchHref: "/biography/en",
  },
  aeoBlock: {
    heading: "राज मेहरा कौन हैं?",
    summary:
      "राज मेहरा — जिन्हें राज देहरिया (Raj Dehariya) और राज़ मेहरा (Raaz Mehra) के नाम से भी जाना जाता है — एक भारतीय सॉफ्टवेयर इंजीनियर, फुल स्टैक डेवलपर और ऐप डेवलपर हैं। उनका जन्म 16 जून 2003 को मध्य प्रदेश के सिवनी जिले के एक शासकीय अस्पताल में हुआ और उनका बचपन सिवनी जिले के बकोडी गाँव में बीता। उन्होंने AKS विश्वविद्यालय, सतना से कंप्यूटर साइंस एंड इंजीनियरिंग में B.Tech की डिग्री पूर्ण की है। 2024 से 2026 तक उन्होंने सनफ्लावर पब्लिक स्कूल, पायली खुर्द में शिक्षक के रूप में कार्य किया, जहाँ से उन्हें DeepEdu सॉफ्टवेयर आइडिया की प्रेरणा मिली। वे वास्तविक समस्याओं के समाधान के लिए Star News Networks, DeepEdu, SmileyX और Raaz वेब व मोबाइल प्रोजेक्ट्स पर कार्य कर रहे हैं।",
    factsTitle: "सत्यापित व्यक्तिगत परिचय एवं विवरण",
    facts: [
      { label: "मुख्य नाम", value: "राज मेहरा (Raj Mehra)" },
      { label: "अन्य प्रचलित नाम", value: "राज देहरिया • राज़ मेहरा (एक ही व्यक्ति)" },
      { label: "पेशा / भूमिका", value: "सॉफ्टवेयर इंजीनियर | फुल स्टैक डेवलपर | ऐप डेवलपर" },
      { label: "जन्म तिथि व स्थान", value: "16 जून 2003 • शासकीय अस्पताल, सिवनी जिला, मध्य प्रदेश" },
      { label: "पैतृक ग्राम", value: "ग्राम बकोडी, जिला सिवनी, मध्य प्रदेश, भारत" },
      { label: "पिता का नाम", value: "श्री महाजन देहरिया" },
      { label: "उच्च शिक्षा", value: "B.Tech (कंप्यूटर साइंस एंड इंजीनियरिंग), AKS विश्वविद्यालय, सतना — पूर्ण" },
      { label: "गिटहब (GitHub)", value: "github.com/Rajmehra725" },
    ],
  },
  tocTitle: "कहानी के अध्याय",
  timelineTitle: "जीवन और इंजीनियरिंग समयरेखा",
  chapters: [
    {
      id: "chapter-1",
      number: 1,
      displayCode: "अध्याय 01",
      timelineLabel: "बचपन • ग्राम बकोडी",
      title: "जहाँ से कहानी शुरू हुई",
      subtitle: "ग्राम बकोडी, सिवनी जिला (मध्य प्रदेश) की जड़ें",
      paragraphs: [
        "मेरी कहानी मध्य प्रदेश के सिवनी जिले के बकोडी नामक एक छोटे से गाँव से शुरू होती है। मेरा जन्म सिवनी जिले के एक शासकीय अस्पताल में हुआ। मेरा बचपन सादगी, अपनापन और जानने की ललक से भरा रहा।",
        "मैं एक सादे और स्नेही परिवार में पला-बढ़ा — मेरे पिता श्री महाजन देहरिया, मेरी माताजी, एक भाई और तीन बहनें हमारे परिवार का हिस्सा हैं। कक्षा 8 तक मेरा बचपन गाँव बकोडी की गलियों, हरे-भरे खेतों और आत्मीय माहौल में ही बीता।",
        "बचपन में पढ़ाई और खेल दोनों में मेरी गहरी रुचि थी। मैं अपने दोस्तों के साथ गिल्ली डंडा, क्रिकेट, लुका-छिपी (Hide and Seek), गुट्टा, खिप्पी और कैरम जैसे खेल खूब खेला करता था।",
        "शुरुआती दिनों से ही गणित विषय मुझे बहुत पसंद था। मेरे शिक्षक मुझे एक अच्छा विद्यार्थी मानते थे, और मैं अपने शिक्षकों, परिवार व मित्रों के स्नेह के बीच बड़ा हुआ।",
      ],
      bullets: [
        "गिल्ली डंडा और क्रिकेट",
        "लुका-छिपी और गुट्टा",
        "खिप्पी और कैरम",
        "बचपन से ही गणित में विशेष रुचि",
      ],
      pullQuote: "बकोडी के सरल परिवेश ने मुझे जिज्ञासा, धैर्य और सीखने का सच्चा आनंद सिखाया।",
      visual: {
        src: "/images/biography/ch1-bakodi-village.svg",
        alt: "सिवनी जिले के बकोडी गाँव के शांत खेतों और पगडंडी पर सूर्योदय का काल्पनिक चित्रण",
        caption: "प्रतीकात्मक दृश्य (Illustrative AI visual): सिवनी के ग्रामीण परिवेश और खेतों में उगता सूर्योदय — यह वास्तविक फ़ोटो नहीं है।",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-2",
      number: 2,
      displayCode: "अध्याय 02",
      timelineLabel: "स्कूली दिन • कक्षा 1–12",
      title: "स्कूल के दिन और शिक्षक",
      subtitle: "बकोडी से सिवनी और बखारी तक की शिक्षा यात्रा",
      paragraphs: [
        "कक्षा 1 से कक्षा 8 तक की मेरी शुरुआती पढ़ाई गाँव में ही हुई। उन्हीं कक्षाओं ने मेरे भीतर अनुशासन, तर्क और सीखने की मजबूत नींव रखी।",
        "इसके बाद मैंने कक्षा 10 तक की पढ़ाई सिवनी के एक्सीलेंस स्कूल (Excellence School) से की। फिर मैंने बखारी से गणित विषय के साथ कक्षा 12 की परीक्षा उत्तीर्ण की।",
        "स्कूल के दिनों में गणित (Mathematics) और कंप्यूटर मेरे सबसे पसंदीदा विषय थे। भौतिक विज्ञान (Physics) और रसायन विज्ञान (Chemistry) कई बार कठिन महसूस होते थे, लेकिन मेरे शिक्षकों ने हमेशा मेरा साथ दिया और मुझे बेहतर होने के लिए प्रेरित किया।",
        "मेरा स्कूली जीवन बेहद सुंदर और अविस्मरणीय अनुभवों से भरा रहा।",
      ],
      bullets: [
        "कक्षा 1 से 8: ग्राम बकोडी",
        "कक्षा 9 व 10: एक्सीलेंस स्कूल, सिवनी",
        "कक्षा 12 (गणित): बखारी",
        "पसंदीदा विषय: गणित और कंप्यूटर",
      ],
      visual: {
        src: "/images/biography/ch2-school-math.svg",
        alt: "गणित के सूत्रों से भरे ब्लैकबोर्ड और सुबह की धूप वाली भारतीय कक्षा का प्रतीकात्मक चित्रण",
        caption: "प्रतीकात्मक दृश्य (Illustrative AI visual): गणित के ब्लैकबोर्ड और किताबों से सजी एक भारतीय कक्षा।",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-3",
      number: 3,
      displayCode: "अध्याय 03",
      timelineLabel: "पहला कंप्यूटर अनुभव",
      title: "बचपन में 'हैकर' बनने का सपना",
      subtitle: "कंप्यूटर से पहला जुड़ाव और कक्षा का एक मज़ेदार किस्सा",
      paragraphs: [
        "बचपन से ही मुझे कंप्यूटर और मोबाइल फ़ोन की दुनिया अपनी ओर आकर्षित करती थी। मैंने पहली बार कंप्यूटर अपने स्कूल में ही चलाया था — और वही पल तकनीक के प्रति मेरी गहरी जिज्ञासा की शुरुआत बना।",
        "उस उम्र में जब मुझे पता चला कि कंप्यूटर के भीतर एक पूरी दुनिया काम करती है, तो मैंने कभी 'हैकर' बनने का सपना देखा था — किसी गलत इरादे से नहीं, बल्कि यह समझने के कौतूहल से कि ये मशीनें आखिर काम कैसे करती हैं।",
        "उस दौर की कक्षा का एक वास्तविक संवाद आज भी मेरे जीवन के सबसे यादगार पलों में से एक है:",
      ],
      dialogueHighlight: {
        label: "बचपन की कक्षा का अविस्मरणीय संवाद",
        exchanges: [
          {
            speaker: "शिक्षक",
            text: "एक दिन शिक्षक ने छात्रों से पूछा कि वे बड़े होकर क्या बनना चाहते हैं। किसी ने डॉक्टर कहा, किसी ने पुलिस अधिकारी और किसी ने आर्मी। फिर शिक्षक ने मुझसे पूछा: \"राज, तुम क्या बनना चाहते हो?\"",
          },
          {
            speaker: "राज मेहरा",
            text: "\"सर, हैकर।\"",
          },
          {
            speaker: "शिक्षक व राज",
            text: "शिक्षक हैरान हुए कि इसका क्या अर्थ है। तब मैंने मुस्कुराते हुए मज़ाकिया अंदाज़ में कहा: \"सर, ये वही है जो आपसे बिना पूछे आपकी नींद उड़ा ले।\"",
          },
        ],
      },
      pullQuote: "\"सर, ये वही है जो आपसे बिना पूछे आपकी नींद उड़ा ले।\" — बचपन की मासूम जिज्ञासा और हँसी से भरा एक सच्चा पल।",
      visual: {
        src: "/images/biography/ch3-hacker-dream.svg",
        alt: "स्कूल की पुरानी कंप्यूटर प्रयोगशाला में हरे टर्मिनल की रोशनी का प्रतीकात्मक चित्रण",
        caption: "प्रतीकात्मक दृश्य (Illustrative AI visual): शुरुआती तकनीकी जिज्ञासा और सीखने के उत्साह को दर्शाती कंप्यूटर लैब।",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-4",
      number: 4,
      displayCode: "अध्याय 04",
      timelineLabel: "इंजीनियरिंग प्रथम वर्ष",
      title: "पहला तकनीकी प्रोजेक्ट",
      subtitle: "Face Detection प्रोजेक्ट के साथ व्यावहारिक तकनीक में पहला कदम",
      paragraphs: [
        "अपने इंजीनियरिंग सफर के प्रथम वर्ष (First Year) में मैंने एक 'Face Detection' (चेहरा पहचानने वाला) प्रोजेक्ट तैयार किया।",
        "किताबी पढ़ाई से निकलकर कुछ व्यावहारिक बनाने और सॉफ्टवेयर को खुद अनुभव करने की दिशा में यह मेरा शुरुआती और महत्वपूर्ण कदम था।",
      ],
      noteDisclosure:
        "पारदर्शिता टिप्पणी: प्रथम वर्ष के इस तकनीकी प्रयास की सटीक प्रोग्रामिंग भाषा और आंतरिक कोड संरचना वर्तमान में प्रमाणित नहीं है, इसलिए किसी काल्पनिक तकनीकी विवरण को जोड़ा नहीं गया है।",
      visual: {
        src: "/images/biography/ch4-face-detection.svg",
        alt: "कंप्यूटर स्क्रीन पर बिना किसी वास्तविक व्यक्ति के चेहरे के काल्पनिक वायरफ़्रेम फ़ेस डिटेक्शन इंटरफ़ेस का चित्रण",
        caption: "प्रतीकात्मक दृश्य (Illustrative AI visual): ज्यामितीय वायरफ़्रेम आधारित फ़ेस डिटेक्शन अवधारणा (कोई वास्तविक बायोमेट्रिक डेटा नहीं)।",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-5",
      number: 5,
      displayCode: "अध्याय 05",
      timelineLabel: "B.Tech CSE • AKS विश्वविद्यालय",
      title: "AKS विश्वविद्यालय: इंजीनियरिंग और विकास",
      subtitle: "सतना से कंप्यूटर साइंस एंड इंजीनियरिंग में B.Tech पूर्ण",
      paragraphs: [
        "मैंने AKS विश्वविद्यालय (AKS University), सतना से कंप्यूटर साइंस एंड इंजीनियरिंग (CSE) में अपना B.Tech पूरा किया।",
        "मेरा कॉलेज का समय बेहद विशेष और यादगार रहा। विश्वविद्यालय के वातावरण और शिक्षकों के मार्गदर्शन ने मुझे सॉफ्टवेयर विकास की गंभीर समझ की ओर आगे बढ़ाया।",
        "कोडिंग सीखते समय मेरी सबसे बड़ी चुनौती किसी भाषा का सिंटैक्स नहीं थी — बल्कि खुद को यह विश्वास दिलाना था कि \"हाँ, मैं भी यह कर सकता हूँ।\" आत्मविश्वास, जिज्ञासा, सीखने के जुनून और निरंतर अभ्यास ने मुझे हर कदम आगे बढ़ाया।",
      ],
      pullQuote: "\"पहले यह विश्वास करो कि तुम कर सकते हो। फिर लगातार सीखते और अभ्यास करते रहो।\"",
      visual: {
        src: "/images/biography/ch5-university-coding.svg",
        alt: "एक भारतीय इंजीनियरिंग कॉलेज की कंप्यूटर प्रयोगशाला में प्रोग्रामिंग सीखते हुए माहौल का प्रतीकात्मक चित्रण",
        caption: "प्रतीकात्मक दृश्य (Illustrative AI visual): इंजीनियरिंग विश्वविद्यालय की सामान्य कोडिंग प्रयोगशाला।",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-6",
      number: 6,
      displayCode: "अध्याय 06",
      timelineLabel: "2024 – 2026 • शिक्षण अनुभव",
      title: "सनफ्लावर पब्लिक स्कूल: जीवन बदलने वाला अनुभव",
      subtitle: "पायली खुर्द में शिक्षण और DeepEdu विचार का जन्म",
      paragraphs: [
        "वर्ष 2024 से 2026 तक मैंने सनफ्लावर पब्लिक स्कूल (Sunflower Public School), पायली खुर्द में एक शिक्षक के रूप में काम किया। मैं इस दौर को अपने जीवन के सबसे बेहतरीन और सार्थक अनुभवों में से एक मानता हूँ।",
        "कक्षा और विद्यालय प्रबंधन का हिस्सा बनकर मैंने स्कूलों की वास्तविक रोज़मर्रा की चुनौतियों को बेहद करीब से देखा और महसूस किया:",
        "इन्हीं व्यावहारिक अनुभवों ने मेरे मन में एक गहरा प्रश्न पैदा किया — \"क्या तकनीक स्कूल के इन रोज़मर्रा के कामों को आसान बना सकती है?\" और इसी सोच ने आगे चलकर DeepEdu के विचार को जन्म दिया।",
      ],
      bullets: [
        "उपस्थिति प्रबंधन (Attendance Management)",
        "गृहकार्य प्रबंधन (Homework Management)",
        "शुल्क प्रबंधन (Fee Management)",
        "स्कूल रिकॉर्ड और फाइलों को संभालना",
        "दैनिक विद्यालयी गतिविधियों का व्यवस्थित संचालन",
      ],
      pullQuote: "\"क्या तकनीक स्कूल के इन रोज़मर्रा के कामों को आसान बना सकती है?\" — यहीं से DeepEdu के विचार का जन्म हुआ।",
      visual: {
        src: "/images/biography/ch6-sunflower-school.svg",
        alt: "हाथ से लिखे उपस्थिति रजिस्टरों से आधुनिक स्कूल प्रबंधन डैशबोर्ड की ओर संक्रमण दर्शाता प्रतीकात्मक चित्रण",
        caption: "प्रतीकात्मक दृश्य (Illustrative AI visual): कागज़ी रजिस्टरों की जटिलताओं से डिजिटल स्कूल प्रबंधन विचार की ओर।",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-7",
      number: 7,
      displayCode: "अध्याय 07",
      timelineLabel: "सॉफ्टवेयर निर्माण",
      title: "समस्याओं को देखने से सॉफ्टवेयर बनाने तक",
      subtitle: "वास्तविक आवश्यकताओं से जन्मे वेब और मोबाइल प्रोजेक्ट्स",
      paragraphs: [
        "सॉफ्टवेयर डेवलपमेंट के प्रति मेरा दृष्टिकोण हमेशा वास्तविक समस्याओं को हल करने पर आधारित रहा है — चाहे बात समाचार मंच के लिए वेब और ऐप बनाने की हो, स्कूल प्रशासन की कठिनाइयों को सरल करने की हो, या संवाद और उपयोगी डिजिटल टूल्स के निर्माण की।",
        "मेरे प्रमुख प्रोजेक्ट्स और तकनीकी पहल:",
      ],
      visual: {
        src: "/images/biography/ch7-developer-workspace.svg",
        alt: "कोड एडिटर और मोबाइल ऐप मॉकअप के साथ सॉफ्टवेयर डेवलपर कार्यक्षेत्र का प्रतीकात्मक चित्रण",
        caption: "प्रतीकात्मक दृश्य (Illustrative AI visual): फुल-स्टैक और मोबाइल ऐप इंजीनियरिंग कार्यक्षेत्र।",
        isIllustrativeAi: true,
      },
      projectCards: [
        {
          id: "star-news",
          name: "Star News Networks",
          roleOrType: "पहला व्यावसायिक क्लाइंट प्रोजेक्ट • Android ऐप और वेबसाइट",
          description:
            "यह मेरा पहला व्यावसायिक क्लाइंट प्रोजेक्ट था, जिसमें मैंने एक समाचार मंच के लिए Android ऐप और वेबसाइट दोनों पर कार्य किया।",
          image: "/images/biography/ch7-starnews-concept.svg",
          imageAlt: "Star News Networks वेबसाइट और Android न्यूज़ ऐप के लिए प्रतीकात्मक कॉन्सेप्ट दृश्य",
          isActualScreenshot: false,
          visualBadge: "प्रतीकात्मक कॉन्सेप्ट चित्र (Illustrative Concept)",
          verificationNote: "पहला क्लाइंट कार्य — समाचार पोर्टल वेबसाइट व Android ऐप विकास।",
          portfolioSlug: "star-news-website",
        },
        {
          id: "deepedu",
          name: "DeepEdu",
          roleOrType: "स्कूल प्रबंधन सॉफ्टवेयर विचार",
          description:
            "शिक्षक के रूप में स्वयं देखी गई प्रशासनिक कठिनाइयों से प्रेरित एक स्कूल प्रबंधन सॉफ्टवेयर अवधारणा, जिसका उद्देश्य विद्यालय के दैनिक कार्यों को सरल बनाना है।",
          image: "/images/biography/ch7-deepedu-concept.svg",
          imageAlt: "DeepEdu स्कूल प्रबंधन डैशबोर्ड अवधारणा को दर्शाता प्रतीकात्मक चित्र",
          isActualScreenshot: false,
          visualBadge: "प्रतीकात्मक कॉन्सेप्ट चित्र (Illustrative Concept)",
          verificationNote: "2024–2026 के शिक्षण अनुभव से प्रेरित सॉफ्टवेयर विचार और प्रारूप।",
          portfolioSlug: "deepedu",
        },
        {
          id: "smileyx",
          name: "SmileyX",
          roleOrType: "मैसेजिंग एवं कम्युनिकेशन एप्लिकेशन प्रोजेक्ट",
          description:
            "तेज़ और सहज डिजिटल संदेश तथा संवाद अनुभव पर केंद्रित एक कम्युनिकेशन एप्लिकेशन प्रोजेक्ट।",
          image: "/images/biography/ch7-smileyx-concept.svg",
          imageAlt: "SmileyX मैसेजिंग एप्लिकेशन के लिए प्रतीकात्मक कॉन्सेप्ट चित्र",
          isActualScreenshot: false,
          visualBadge: "प्रतीकात्मक कॉन्सेप्ट चित्र (Illustrative Concept)",
          verificationNote: "केवल अवधारणा चित्र — कोई काल्पनिक दावा नहीं।",
        },
        {
          id: "raaz",
          name: "Raaz (डिजिटल टूल्स एवं वेब)",
          roleOrType: "डिजिटल टूल्स और वेब प्रोजेक्ट",
          description:
            "उपयोगी डिजिटल अनुभवों और आधुनिक वेब उपयोगिताओं पर केंद्रित डिजिटल टूल्स व वेब प्रोजेक्ट्स।",
          image: "/images/Gatex.png",
          imageAlt: "पोर्टफोलियो रिपॉजिटरी में मौजूद RaazGateX वेब एप्लिकेशन का वास्तविक स्क्रीनशॉट",
          isActualScreenshot: true,
          visualBadge: "रिपॉजिटरी स्क्रीनशॉट (RaazGateX)",
          verificationNote: "मौजूदा प्रोजेक्ट रिपॉजिटरी का वास्तविक स्क्रीनशॉट।",
          portfolioSlug: "raaz-gatex",
        },
      ],
    },
    {
      id: "chapter-8",
      number: 8,
      displayCode: "अध्याय 08",
      timelineLabel: "निजी चिंतन",
      title: "व्यक्तिगत चुनौतियाँ",
      subtitle: "भावनात्मक कठिन दौर से संयमित सीख",
      isPrivateDefaultHidden: true,
      paragraphs: [
        "जीवन के सफर में एक ऐसा कठिन समय भी आया, जब कोई व्यक्ति मुझसे दूर हो गया। वह अनुभव भावनात्मक रूप से बहुत कठिन था।",
        "उस खामोश समय ने मुझे मानसिक रूप से संभलना, अपनी भावनाओं को मर्यादा में रखना और विपरीत परिस्थितियों में भी अपने लक्ष्य के प्रति शांत भाव से आगे बढ़ते रहना सिखाया।",
      ],
      visual: {
        src: "/images/biography/ch8-quiet-reflection.svg",
        alt: "शाम के धुंधलके में शांत सड़क और दूर जाती एक आकृति का संयत प्रतीकात्मक दृश्य",
        caption: "प्रतीकात्मक दृश्य (Illustrative AI visual): गोधूलि बेला में शांत पथ और आत्म-चिंतन।",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-9",
      number: 9,
      displayCode: "अध्याय 09",
      timelineLabel: "आदर्श एवं मूल्य",
      title: "प्रेरणा और जीवन मूल्य",
      subtitle: "महान आदर्श, आत्मविश्वास और जीवन की एक अनमोल सीख",
      paragraphs: [
        "मेरे विचारों, संघर्ष और आत्मसम्मान को दो महान विभूतियों से प्रेरणा मिलती है — डॉ. भीमराव अंबेडकर और छत्रपति शिवाजी महाराज। ज्ञान, संविधान, न्याय और साहस के ये आदर्श मेरे जीवन का मार्गदर्शन करते हैं।",
        "मैं आत्मविश्वास (Self-Confidence) को अपनी सबसे बड़ी ताकत मानता हूँ — यही विश्वास मुझे नई तकनीकों को सीखने और जटिल समस्याओं से जूझने की शक्ति देता है। वहीं यदि अपनी एक कमज़ोरी पहचानूँ, तो मेरे लिए किसी से नफ़रत करना बहुत कठिन होता है।",
        "अपने अब तक के अनुभवों से मैंने जीवन की एक अत्यंत महत्वपूर्ण सीख पाई है: \"संगति अच्छी होनी चाहिए (Sangati best honi chahiye)।\" हम जिन लोगों के साथ रहते हैं, उनकी सोच और संगति हमारे व्यक्तित्व व भविष्य को गढ़ती है।",
      ],
      bullets: [
        "प्रेरणा स्रोत: डॉ. भीमराव अंबेडकर और छत्रपति शिवाजी महाराज",
        "सबसे बड़ी ताकत: आत्मविश्वास",
        "स्वयं की पहचानी गई कमज़ोरी: किसी से नफ़रत कर पाना कठिन होना",
        "जीवन मंत्र: \"संगति अच्छी होनी चाहिए\"",
      ],
      pullQuote: "\"संगति अच्छी होनी चाहिए।\" — जीवन में हमारे साथ रहने वाले लोगों का प्रभाव अत्यंत महत्वपूर्ण होता है।",
      visual: {
        src: "/images/biography/ch9-values-inspiration.svg",
        alt: "पुस्तकों और ऐतिहासिक भारतीय मेहराबों के सुनहरे प्रकाश का सम्मानजनक प्रतीकात्मक चित्रण",
        caption: "प्रतीकात्मक दृश्य (Illustrative AI visual): ज्ञान, संविधान और ऐतिहासिक मूल्यों का सम्मानजनक प्रतीक।",
        isIllustrativeAi: true,
      },
    },
    {
      id: "chapter-10",
      number: 10,
      displayCode: "अध्याय 10",
      timelineLabel: "आने वाला कल",
      title: "वह भविष्य जो मैं बनाना चाहता हूँ",
      subtitle: "रोज़गार के अवसर सृजित करना और उपयोगी तकनीक का निर्माण",
      paragraphs: [
        "आने वाले 5 से 10 वर्षों में मेरी सबसे बड़ी आकांक्षा यह है कि मैं उस मुकाम तक पहुँच सकूँ जहाँ से मैं अनेक लोगों को रोज़गार के अवसर प्रदान कर सकूँ।",
        "मैं ऐसा उपयोगी उत्पाद और सॉफ्टवेयर बनाना चाहता हूँ जो आम लोगों के रोज़मर्रा के जीवन को सचमुच आसान बना सके।",
        "मेरा विश्वास इन सरल लेकिन अटल सिद्धांतों पर टिका है:",
      ],
      bullets: [
        "नई तकनीक को लगातार सीखते रहना।",
        "नियमित और ईमानदार अभ्यास जारी रखना।",
        "हार मानने के बजाय बग्स (कमियों) को ठीक करना।",
        "किसी काम को केवल इसलिए न छोड़ना क्योंकि वह कठिन है।",
        "असफलता से डरने के बजाय उससे सीखना।",
      ],
      pullQuote: "\"सफर अभी खत्म नहीं हुआ है। अभी बहुत कुछ सीखना बाकी है, कई समस्याओं को सुलझाना है और अनेक विचार वास्तविकता बनने की प्रतीक्षा कर रहे हैं।\"",
      visual: {
        src: "/images/biography/ch10-future-vision.svg",
        alt: "भोर के उगते प्रकाश में भविष्य के सृजन और अवसरों का प्रतीकात्मक क्षितिज",
        caption: "प्रतीकात्मक दृश्य (Illustrative AI visual): भविष्य की संभावनाओं और निरंतर विकास का क्षितिज।",
        isIllustrativeAi: true,
      },
    },
  ],
  closing: {
    quote:
      "सफर अभी खत्म नहीं हुआ है। अभी बहुत कुछ सीखना बाकी है, कई समस्याओं को सुलझाना है और अनेक विचार वास्तविकता बनने की प्रतीक्षा कर रहे हैं।",
    name: "राज मेहरा (Raj Mehra)",
    alternateNames: "अन्य नाम: राज देहरिया (Raj Dehariya) और राज़ मेहरा (Raaz Mehra)",
    profession: "सॉफ्टवेयर इंजीनियर | फुल स्टैक डेवलपर | ऐप डेवलपर",
  },
  faqHeading: "जीवनी से जुड़े प्रमुख तथ्य और प्रश्न (FAQ)",
  faqSubheading: "राज मेहरा (राज देहरिया / राज़ मेहरा) के जीवन, शिक्षा और कार्य से जुड़े सत्यापित उत्तर।",
  faqs: [
    {
      question: "राज मेहरा कौन हैं? (Who is Raj Mehra?)",
      answer:
        "राज मेहरा — जिन्हें राज देहरिया और राज़ मेहरा के नाम से भी जाना जाता है — मध्य प्रदेश के सिवनी जिले के ग्राम बकोडी से संबंध रखने वाले एक सॉफ्टवेयर इंजीनियर, फुल स्टैक डेवलपर और मोबाइल ऐप डेवलपर हैं। उन्होंने AKS विश्वविद्यालय, सतना से B.Tech CSE की डिग्री पूर्ण की है।",
    },
    {
      question: "क्या राज मेहरा और राज देहरिया एक ही व्यक्ति हैं?",
      answer:
        "हाँ। राज मेहरा और राज देहरिया बिल्कुल एक ही व्यक्ति के नाम हैं, जो सिवनी जिले के निवासी सॉफ्टवेयर इंजीनियर और डेवलपर हैं।",
    },
    {
      question: "क्या राज़ मेहरा (Raaz Mehra) और राज मेहरा एक ही हैं?",
      answer:
        "हाँ। राज़ मेहरा, राज मेहरा और राज देहरिया — ये तीनों नाम एक ही वास्तविक व्यक्ति को संदर्भित करते हैं।",
    },
    {
      question: "राज मेहरा कहाँ के रहने वाले हैं?",
      answer:
        "राज मेहरा मध्य प्रदेश, भारत के सिवनी जिले के ग्राम बकोडी के निवासी हैं। उनका जन्म 16 जून 2003 को सिवनी जिले के शासकीय अस्पताल में हुआ था।",
    },
    {
      question: "राज मेहरा ने क्या पढ़ाई की है?",
      answer:
        "उन्होंने कक्षा 1 से 8 तक गाँव बकोडी में, कक्षा 10 तक एक्सीलेंस स्कूल सिवनी में, कक्षा 12 गणित संकाय से बखारी में पढ़ाई की और उसके बाद कंप्यूटर साइंस एंड इंजीनियरिंग में B.Tech की डिग्री प्राप्त की।",
    },
    {
      question: "राज मेहरा ने किस विश्वविद्यालय से B.Tech किया है?",
      answer:
        "राज मेहरा ने मध्य प्रदेश के सतना स्थित AKS विश्वविद्यालय (AKS University, Satna) से कंप्यूटर साइंस एंड इंजीनियरिंग (CSE) में अपना B.Tech पूर्ण किया है।",
    },
    {
      question: "राज मेहरा ने किन सॉफ्टवेयर प्रोजेक्ट्स पर काम किया है?",
      answer:
        "उन्होंने Star News Networks (Android ऐप और वेबसाइट), DeepEdu (स्कूल प्रबंधन सॉफ्टवेयर अवधारणा), SmileyX (मैसेजिंग ऐप प्रोजेक्ट) और Raaz डिजिटल टूल्स व वेब प्रोजेक्ट्स पर काम किया है।",
    },
    {
      question: "DeepEdu सॉफ्टवेयर का विचार कहाँ से आया?",
      answer:
        "वर्ष 2024 से 2026 के बीच सनफ्लावर पब्लिक स्कूल, पायली खुर्द में शिक्षक के रूप में काम करते हुए उन्होंने उपस्थिति, गृहकार्य, शुल्क और रिकॉर्ड प्रबंधन की व्यावहारिक कठिनाइयाँ देखीं। वहीं से DeepEdu का विचार जन्मा।",
    },
    {
      question: "राज मेहरा का पहला व्यावसायिक क्लाइंट प्रोजेक्ट कौन-सा था?",
      answer:
        "Star News Networks राज मेहरा का पहला व्यावसायिक क्लाइंट प्रोजेक्ट था, जिसमें उन्होंने एक समाचार मंच के लिए Android ऐप और वेबसाइट दोनों पर कार्य किया।",
    },
    {
      question: "राज मेहरा का भविष्य का लक्ष्य क्या है?",
      answer:
        "आने वाले 5–10 वर्षों में राज मेहरा ऐसे उपयोगी सॉफ्टवेयर उत्पाद बनाना चाहते हैं जो लोगों का जीवन आसान बनाएँ, और उस मुकाम पर पहुँचना चाहते हैं जहाँ वे कई लोगों को रोज़गार के अवसर दे सकें।",
    },
  ],
  navLabels: {
    previousChapter: "पिछला अध्याय",
    nextChapter: "अगला अध्याय",
    chapterPrefix: "अध्याय",
    illustrativeLabel: "प्रतीकात्मक AI/कॉन्सेप्ट दृश्य — वास्तविक फ़ोटो नहीं",
    screenshotLabel: "वास्तविक रिपॉजिटरी स्क्रीनशॉट",
    explorePortfolioTitle: "राज मेहरा के कार्य और पोर्टफोलियो को आगे देखें",
    links: [
      { label: "परिचय (About)", href: "/about-raj-mehra" },
      { label: "फ़ोटो गैलरी (Gallery)", href: "/gallery" },
      { label: "शिक्षा एवं करियर (Education & Career)", href: "/#experience" },
      { label: "प्रोजेक्ट्स (Projects)", href: "/projects" },
      { label: "सेवाएँ (Services)", href: "/services" },
      { label: "तकनीकी ब्लॉग (Blog)", href: "/blog" },
      { label: "संपर्क करें (Contact)", href: "/contact" },
    ],
  },
};

export function getBiographyContent(locale: BiographyLocale): BiographyLocaleContent {
  const source = locale === "hi" ? HINDI_CONTENT : ENGLISH_CONTENT;
  const visibleChapters = source.chapters.filter((ch) =>
    ch.isPrivateDefaultHidden ? BIOGRAPHY_CONFIG.showPersonalChallengesChapter : true
  );

  return {
    ...source,
    chapters: visibleChapters,
  };
}
