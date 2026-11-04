# RAAZ MEHRA — MASTER KEYWORD & SEARCH INTENT STRATEGY

**Brand:** RAAZ MEHRA  
**Domain:** `https://theraazprofile.vercel.app`  
**Primary Location:** Seoni, Madhya Pradesh, India (480661)  
**Timezone:** IST (UTC+5:30)  

---

## 1. Search Intent Clusters & Keyword Mapping

| Cluster / Intent Type | Target Keyword Queries | Target URL | Primary H1 & Title Tag | Schema Type |
|---|---|---|---|---|
| **Personal Entity / Brand Authority** | `Raaz Mehra`, `Raaz Mehra Software Engineer`, `Raaz Mehra Developer`, `Raaz Mehra Portfolio`, `Raj Mehra` | `https://theraazprofile.vercel.app/` | **Title:** Raaz Mehra — Creative Developer & Full Stack Architect<br>**H1:** BUILDING DIGITAL EXPERIENCES THAT FEEL DIFFERENT. | `Person`, `ProfilePage`, `WebSite` |
| **Local Authority — Seoni, MP** | `Software Engineer in Seoni`, `Software Developer in Seoni`, `Best Software Engineer in Seoni`, `Web Developer in Seoni`, `App Developer in Seoni`, `Full Stack Developer in Seoni`, `Website Development Seoni`, `Software Developer Madhya Pradesh` | `https://theraazprofile.vercel.app/software-engineer-seoni` | **Title:** Software Engineer & Web Developer in Seoni, Madhya Pradesh \| Raaz Mehra<br>**H1:** Software Engineer & Web Developer in Seoni, Madhya Pradesh. | `Person`, `ProfessionalService`, `LocalBusiness`, `BreadcrumbList` |
| **Technical Case Studies / Projects** | `DeepEdu School Management`, `Star News Networks App`, `Jan Connect BJP`, `BABY AI Three.js`, `Raaz Universe Next.js` | `https://theraazprofile.vercel.app/projects` | **Title:** Verified Projects & Production Case Studies \| Raaz Mehra<br>**H1:** Verified Projects & Case Studies. | `CollectionPage`, `CreativeWork` |
| **Technical Content Authority / Insights** | `Multi-Role SaaS Architecture Next.js`, `High-Throughput Digital News Next.js SSR`, `Real-Time 3D WebGL Three.js React` | `https://theraazprofile.vercel.app/insights` | **Title:** Engineering Insights & Software Architecture Hub \| Raaz Mehra<br>**H1:** Engineering Insights & Technical Deconstructions. | `CollectionPage`, `TechArticle` |
| **Commercial Digital Services** | `Website Development Services`, `Mobile App Development React Native`, `Full Stack Web Development`, `UI/UX Design Systems` | `https://theraazprofile.vercel.app/services` | **Title:** Specialized Development & Digital Services \| Raaz Mehra<br>**H1:** Specialized Development & Digital Services. | `Service`, `OfferCatalog` |
| **Career & Academic Credentials** | `Raaz Mehra Experience`, `Raaz Mehra Education`, `Raaz Mehra Timeline`, `Raaz Mehra Skills` | `https://theraazprofile.vercel.app/about` | **Title:** About Story & Engineering Manifesto \| Raaz Mehra<br>**H1:** "Where engineering rigor meets sensory delight." | `AboutPage`, `Person` |
| **Direct Contact & Inquiries** | `Hire Raaz Mehra`, `Contact Raaz Mehra`, `Raaz Mehra WhatsApp`, `Raaz Mehra Email` | `https://theraazprofile.vercel.app/contact` | **Title:** Contact & Start a Conversation \| Raaz Mehra<br>**H1:** HAVE AN IDEA? LET'S BUILD SOMETHING EXTRAORDINARY. | `ContactPage` |

---

## 2. Cannibalization Prevention Matrix

To prevent internal keyword competition between the homepage and dedicated landing pages:

1. **Brand Entity Searches** (`Raaz Mehra`, `Raaz Mehra Software Engineer`):  
   - Canonicalized and anchored directly to `/`.  
   - All internal pages link back to `/` using the branded anchor text `"RAAZ MEHRA"`.

2. **Local Seoni Queries** (`Software Engineer in Seoni`, `Web Developer in Seoni`, `Website Development Seoni`):  
   - Handled exclusively by the dedicated landing page `/software-engineer-seoni`.  
   - Avoids diluting the homepage's global creative developer positioning while capturing local high-intent organic search volume.

3. **In-Depth Architectural Queries** (`Next.js multi-tenant SaaS`, `Three.js 60fps WebGL`):  
   - Routed to `/insights` and specific anchored technical deep-dives (`/insights#architecting-multi-role-saas-deepedu`), which carry rich `TechArticle` schema.

---

## 3. Structured Data Architecture (JSON-LD)

- **Root Layout (`app/layout.tsx`)**:
  - `Person`: Full name, alternate name ("Raj Mehra"), job title, verified social `sameAs` array (GitHub, LinkedIn, Instagram), address (Seoni, Madhya Pradesh, India), and verified skills.
  - `WebSite`: Publisher linkage, canonical URL.
- **Local SEO Page (`app/software-engineer-seoni/page.tsx`)**:
  - `ProfessionalService`: Geocoordinates (22.0867°N, 79.5435°E), `areaServed` (Seoni, Madhya Pradesh, Central India, India), phone number, email, and service availability.
  - `BreadcrumbList`: `Home > Software Engineer in Seoni`.
- **Insights Hub (`app/insights/page.tsx`)**:
  - `CollectionPage` with multiple `TechArticle` objects with accurate `datePublished`, `dateModified`, and author credentials.
