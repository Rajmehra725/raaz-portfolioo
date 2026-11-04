# Google Search Console, Google Business Profile & Search Engine Setup Guide

**Owner:** Raaz Mehra (Raj Mehra)  
**Website:** `https://theraazprofile.vercel.app`  
**Primary Location:** Seoni, Madhya Pradesh, India (Pin: 480661)  

---

## 1. Google Search Console Verification

To establish domain authority and monitor indexing on Google:

### Step 1: Add Property in Search Console
1. Navigate to [Google Search Console](https://search.google.com/search-console).
2. Click **Add Property**.
3. Select **URL prefix** and input: `https://theraazprofile.vercel.app`.

### Step 2: Verification via Next.js Metadata (Recommended)
1. Choose **HTML Tag** method in Search Console.
2. Copy the verification code string (e.g. `google-site-verification=abc123xyz...`).
3. In `app/layout.tsx`, add the verification tag inside `metadata.verification`:
```typescript
export const metadata: Metadata = {
  // ... existing metadata
  verification: {
    google: "YOUR_GOOGLE_VERIFICATION_CODE",
    other: {
      "msvalidate.01": "YOUR_BING_VERIFICATION_CODE",
    },
  },
};
```
4. Deploy the update to Vercel and click **Verify** in Google Search Console.

### Step 3: Submit XML Sitemap
1. In the Search Console sidebar, click **Sitemaps**.
2. Under "Add a new sitemap", input: `sitemap.xml`.
3. Click **Submit**.
4. Confirm status changes to **Success** and all 8 URLs are discovered:
   - `/`
   - `/software-engineer-seoni`
   - `/projects`
   - `/insights`
   - `/services`
   - `/about`
   - `/contact`
   - `/privacy`

---

## 2. Google Business Profile (GBP) Evaluation for Seoni, MP

### Eligibility Assessment
- **Qualification:** Under Google Business Profile guidelines, professionals who provide services to clients at their location or remotely within a specific geographic territory qualify as a **Service-Area Business (SAB)**.
- **Office Location Policy:** If Raaz Mehra operates from a private residential studio in Seoni and does not maintain public walk-in commercial storefront signage, **hide the street address** and configure Seoni as the **Service Area**. This complies 100% with Google's Quality Guidelines and prevents profile suspension.

### Recommended Profile Configuration:
1. **Business Name:** Raaz Mehra — Software Engineer
2. **Primary Category:** `Software Company` or `Web Designer`
3. **Secondary Categories:**
   - `Computer Consultant`
   - `Internet Marketing Service`
4. **Service Areas:**
   - Seoni, Madhya Pradesh, India
   - Chhindwara, Madhya Pradesh, India
   - Jabalpur, Madhya Pradesh, India
   - Nagpur, Maharashtra, India (Central India Corridor)
5. **Contact Phone:** `+91 7509291446`
6. **Website URL:** `https://theraazprofile.vercel.app/software-engineer-seoni`
7. **Appointment Link:** `https://wa.me/917509291446`
8. **Business Description:**  
   *"Raaz Mehra is a professional software engineer and full-stack developer in Seoni, Madhya Pradesh. Specializing in high-performance web development, Next.js architecture, Android mobile apps with React Native, and institutional SaaS platforms."*

---

## 3. Bing Webmaster Tools & IndexNow

1. Visit [Bing Webmaster Tools](https://www.bing.com/webmasters).
2. Choose **Import from Google Search Console** for instant 1-click verification.
3. Verify that `/sitemap.xml` is recognized.

---

## 4. Monthly SEO & Core Web Vitals Maintenance Checklist

| Week | Action Item | Tool / Verification |
|---|---|---|
| **Week 1** | Inspect Index Coverage & Crawl Errors | Google Search Console > Pages > "Not indexed" check |
| **Week 2** | Core Web Vitals Field Metrics Audit | PageSpeed Insights & Chrome UX Report (LCP < 2.5s, INP < 200ms, CLS < 0.1) |
| **Week 3** | Review Keyword Query Impressions & CTR | GSC Performance > Queries filter for "Seoni", "Raaz Mehra" |
| **Week 4** | Schema Markup Validation | Test URLs on [schema.org Validator](https://validator.schema.org/) |
| **Ongoing** | Publish Original Project / Architecture Case Studies | Add new articles to `app/insights/page.tsx` and projects to `data/portfolioData.ts` |
