import type { ServiceItem } from "@/types";
import { navConfig } from "./navConfig";

const explicitServices: Record<string, ServiceItem> = {
  "it-solution-consulting": {
    slug: "it-solution-consulting",
    title: "IT Solution Consulting",
    category: "Consulting & Commerce",
    shortDesc:
      "Strategic technology architecture, AI readiness audits, startup MVP roadmapping, and build-vs-buy advisory for growing organizations.",
    heroHeadline: "IT Solution Consulting That Turns Complexity Into Clear Execution",
    heroSubtext:
      "Partner with senior full-stack architects to choose the right tech stack, design scalable databases, integrate AI safely, and eliminate costly engineering rework.",
    iconName: "Briefcase",
    accentColor: "blue",
    features: [
      {
        title: "Architecture & Stack Advisory",
        description:
          "Objective evaluation of Next.js, MERN, mobile, and cloud architectures matched to your budget and 3-year growth.",
      },
      {
        title: "AI Readiness & ROI Mapping",
        description:
          "Identify where AI assistants, automated grading, or RAG workflows genuinely save hours vs. where deterministic logic wins.",
      },
      {
        title: "Startup MVP Scoping & Sprints",
        description:
          "Cut 6-month wishlists into focused 4–6 week launchable MVPs with clear acceptance criteria and milestone budgets.",
      },
      {
        title: "EdTech & ERP Modernization",
        description:
          "Audit legacy school/institute software and plan zero-disruption migrations to AI-powered ERP and smart test portals.",
      },
      {
        title: "Security, RBAC & Compliance Audit",
        description:
          "Review API authentication, database constraints, rate limiting, and data privacy before production traffic hits.",
      },
      {
        title: "Vendor & Codebase Due Diligence",
        description:
          "Independent code quality reviews, performance bottleneck diagnostics, and VPS/cloud cost optimization.",
      },
    ],
    process: [
      { step: 1, title: "System & Business Audit", description: "Review existing workflows, pain points, and goals." },
      { step: 2, title: "Architecture Blueprint", description: "Deliver database schema, API contracts, and stack plan." },
      { step: 3, title: "Cost & Sprint Roadmap", description: "Break delivery into realistic 1–2 week milestones." },
      { step: 4, title: "Prototype / POC Validation", description: "Validate high-risk AI or integration flows early." },
      { step: 5, title: "Execution & Advisory", description: "Build with NodeX or guide your in-house engineering team." },
    ],
    techUsed: ["System Design", "Next.js", "Node.js", "MongoDB / PostgreSQL", "Gemini / LLM APIs", "Nginx / Docker"],
    faqs: [
      {
        q: "Who is IT Solution Consulting for?",
        a: "Founders planning a startup MVP, schools/institutes modernizing campus operations, and businesses needing senior architecture guidance before investing in full development.",
      },
      {
        q: "Can we hire NodeX for consulting only without full development?",
        a: "Yes. We deliver standalone architecture blueprints, database schemas, cost estimates, and codebase audits that your internal or external team can execute.",
      },
      {
        q: "How do you help with AI adoption?",
        a: "We map exact workflows—such as AI admission assistants, smart test evaluation, or customer support bots—define accuracy guardrails, and estimate API token costs upfront.",
      },
      {
        q: "How quickly can a consulting engagement start?",
        a: "Discovery sessions can begin within 48 hours, with a complete written architecture and roadmap delivered in 5 to 10 business days.",
      },
    ],
    metaTitle: "IT Solution Consulting & Architecture Advisory | NodeX Systems",
    metaDescription:
      "Senior IT solution consulting, AI readiness, MVP roadmapping, and EdTech/ERP modernization by NodeX Systems.",
  },
  "ai-school-erp": {
    slug: "ai-school-erp",
    title: "AI-Powered School ERP",
    category: "AI & EdTech Systems",
    shortDesc:
      "Unified AI-enabled campus ERP covering admissions, smart attendance, fee automation, timetables, and parent-teacher portals.",
    heroHeadline: "AI-Powered School ERP Built for Modern Campuses",
    heroSubtext:
      "Automate admissions, attendance, fee reminders, report cards, and parent communication in one fast, role-based platform.",
    iconName: "GraduationCap",
    accentColor: "red",
    features: [
      { title: "Automated Admissions & Kiosks", description: "Digital inquiry capture, campus kiosk assessments, and counsellor CRM." },
      { title: "Smart Attendance & Alerts", description: "QR/biometric attendance with instant WhatsApp/SMS parent notifications." },
      { title: "Fee & Ledger Automation", description: "Online fee portals, GST/receipt generation, and automated overdue reminders." },
      { title: "AI Timetable & Insights", description: "Conflict-free scheduling and early alerts for student attendance or grade drops." },
      { title: "Parent & Student Portals", description: "Mobile-ready access to homework, circulars, exam results, and transport." },
      { title: "Multi-Branch Role Security", description: "Granular permissions for principals, teachers, accountants, and parents." },
    ],
    process: [
      { step: 1, title: "Campus Workflow Mapping", description: "Align on classes, fee heads, and admission rules." },
      { step: 2, title: "Data Migration", description: "Cleanly import existing student and staff records." },
      { step: 3, title: "Module Rollout", description: "Launch Admissions, Fees, and Attendance in phases." },
      { step: 4, title: "Staff Training", description: "Hands-on onboarding for teachers and office admins." },
      { step: 5, title: "Dedicated Support", description: "Ongoing updates and academic-year rollover help." },
    ],
    techUsed: ["Next.js", "React Native", "Node.js", "MongoDB", "AI Analytics", "WhatsApp API"],
    faqs: [
      { q: "Can the ERP be customized to our school's fee and exam rules?", a: "Yes. Unlike rigid off-the-shelf ERPs, we tailor grading formats, fee structures, and admission workflows to your exact institution." },
      { q: "Does it integrate with campus admission kiosks?", a: "Yes, it connects natively with our Admission Assessment Kiosk and QR ID Verification modules." },
      { q: "Is student data secure?", a: "All records are encrypted in transit and protected by strict role-based access control and daily backups." },
      { q: "Do parents need to install a complex app?", a: "Parents get a fast mobile web portal plus optional Android/iOS app and WhatsApp alerts." },
    ],
    metaTitle: "AI-Powered School ERP Development | NodeX Systems",
    metaDescription:
      "Custom AI-powered School ERP for admissions, attendance, fees, smart tests, and parent portals by NodeX Systems.",
  },
  "smart-test-systems": {
    slug: "smart-test-systems",
    title: "Smart Test & Exam Systems",
    category: "AI & EdTech Systems",
    shortDesc:
      "AI-assisted question banks, auto-graded objective/subjective tests, anti-cheat signals, and instant performance analytics.",
    heroHeadline: "Smart Test & Assessment Systems With Instant AI Insights",
    heroSubtext:
      "Run school entrance tests, coaching mock exams, and skill assessments with automated grading, topic-wise analytics, and zero paper lag.",
    iconName: "ClipboardCheck",
    accentColor: "yellow",
    features: [
      { title: "AI Question Bank Builder", description: "Organize questions by grade, subject, difficulty, and learning outcome." },
      { title: "Instant Auto-Grading", description: "Immediate scorecards for MCQs plus AI-assisted rubric summaries for descriptive answers." },
      { title: "Proctoring & Tab Signals", description: "Randomized question order, timers, and tab-switch logging for fair online exams." },
      { title: "Kiosk & Mobile Ready", description: "Runs smoothly on campus tablets/kiosks and student smartphones alike." },
      { title: "Diagnostic Analytics", description: "Topic-level strength/weakness reports for teachers, parents, and counsellors." },
      { title: "Certificate & Rank Cards", description: "Generate QR-verified merit certificates and downloadable PDF report cards." },
    ],
    process: [
      { step: 1, title: "Exam Format Design", description: "Configure sections, negative marking, and time limits." },
      { step: 2, title: "Question Import", description: "Bulk upload question banks with math/image support." },
      { step: 3, title: "Pilot Test Run", description: "Verify concurrent load and kiosk/mobile UX." },
      { step: 4, title: "Live Assessment", description: "Monitor active test takers in real time." },
      { step: 5, title: "Analytics & Export", description: "Publish instant results and counsellor leads." },
    ],
    techUsed: ["Next.js", "React", "Node.js", "MongoDB", "Gemini / LLM API", "QR Verification"],
    faqs: [
      { q: "Can it handle hundreds of students taking an entrance test at once?", a: "Yes. Assessments are architected with lightweight payloads and resilient auto-save so no student loses progress." },
      { q: "How does AI help in the Smart Test System?", a: "AI assists teachers in generating question variations, tagging difficulty levels, and summarizing student weak areas." },
      { q: "Can we use it on campus tablets without heavy setup?", a: "Yes, it works directly in kiosk mode on tablets, Chromebooks, or desktops." },
      { q: "Does it link to our Admission CRM?", a: "Yes, scores sync directly to your admissions team for immediate parent counselling." },
    ],
    metaTitle: "Smart Test & Online Exam Systems | NodeX Systems",
    metaDescription:
      "AI-powered smart test, entrance exam, and assessment platforms for schools and EdTech by NodeX Systems.",
  },
  "mern-stack-development": {
    slug: "mern-stack-development",
    title: "MERN Stack Development",
    category: "Web & Full-Stack",
    shortDesc:
      "Production-grade MongoDB, Express, React, and Node.js applications built for speed, security, and scale.",
    heroHeadline: "Full-Stack MERN Applications Engineered for Scale",
    heroSubtext:
      "We architect clean, TypeScript-first MongoDB, Express, React, and Node.js platforms with modular APIs, strict validation, and fast UIs.",
    iconName: "Code2",
    accentColor: "yellow",
    features: [
      {
        title: "Modular REST & GraphQL APIs",
        description:
          "Clean controller-service separation with Zod schema validation, JWT/session auth, and predictable JSON contracts.",
      },
      {
        title: "High-Speed React & Next.js UIs",
        description:
          "Responsive component systems with optimistic updates, accessible states, and sub-second page transitions.",
      },
      {
        title: "MongoDB Schema & Indexing",
        description:
          "Properly indexed collections, aggregation pipelines, and transaction-safe writes for critical workflows.",
      },
      {
        title: "Role-Based Access Control",
        description:
          "Granular admin, staff, and customer permissions enforced on every backend route.",
      },
      {
        title: "Payment & Webhook Integrations",
        description:
          "Idempotent Razorpay, Stripe, and WhatsApp Business API integrations with retry handling.",
      },
      {
        title: "VPS, Docker & CI/CD Ready",
        description:
          "PM2/Nginx deployment pipelines, automated backups, and environment-isolated staging servers.",
      },
    ],
    process: [
      { step: 1, title: "Discovery & Schema", description: "Map user roles, data models, and API contracts." },
      { step: 2, title: "UI/UX Wireframes", description: "Design responsive screens and component states." },
      { step: 3, title: "Agile Sprints", description: "1–2 week sprints with weekly staging demos." },
      { step: 4, title: "QA & Security Audit", description: "Test edge cases, auth, and load performance." },
      { step: 5, title: "Launch & Support", description: "Zero-downtime VPS/cloud deploy plus 30–90 day support." },
    ],
    techUsed: ["MongoDB", "Express", "React", "Node.js", "TypeScript", "Next.js", "Tailwind CSS"],
    faqs: [
      {
        q: "How long does a custom MERN stack MVP take?",
        a: "Most focused MVPs ship in 4 to 8 weeks with weekly staging previews so you can test features as they are built.",
      },
      {
        q: "Do we own 100% of the source code?",
        a: "Yes. All repositories, database schemas, and deployment scripts belong completely to your company upon milestone completion.",
      },
      {
        q: "Can you upgrade or fix an existing MERN codebase?",
        a: "Yes. We routinely audit legacy MERN apps, fix security or performance bottlenecks, and add new modules cleanly.",
      },
      {
        q: "How do you handle hosting and scaling?",
        a: "We deploy to your own VPS (Nginx + PM2), AWS, or Vercel + MongoDB Atlas with automated backups and monitoring.",
      },
    ],
    metaTitle: "MERN Stack Development Company | NodeX Systems",
    metaDescription:
      "Custom MongoDB, Express, React, and Node.js web application development by NodeX Systems.",
  },
  "nextjs-development": {
    slug: "nextjs-development",
    title: "Next.js & React Development",
    category: "Web & Full-Stack",
    shortDesc:
      "SEO-first, lightning-fast Next.js App Router websites, SaaS dashboards, and customer portals.",
    heroHeadline: "Next.js Applications Built for Speed & SEO",
    heroSubtext:
      "Server-rendered pages, Core Web Vitals optimization, and clean React architectures that turn organic traffic into qualified leads.",
    iconName: "Globe",
    accentColor: "blue",
    features: [
      {
        title: "App Router & Server Components",
        description: "Minimal client JavaScript bundles with fast streaming and SEO-friendly HTML.",
      },
      {
        title: "Structured Data & Technical SEO",
        description: "Dynamic sitemaps, JSON-LD schemas, canonical tags, and OpenGraph automation.",
      },
      {
        title: "Custom Design Systems",
        description: "Accessible Tailwind + Radix/shadcn UI components tailored to your brand.",
      },
      {
        title: "Full-Stack Route Handlers",
        description: "Built-in API endpoints with rate limiting, Zod validation, and database persistence.",
      },
      {
        title: "Core Web Vitals 90+",
        description: "Optimized images, font subsetting, and lazy-loaded below-the-fold sections.",
      },
      {
        title: "Smooth Framer Motion UX",
        description: "GPU-friendly micro-interactions that respect reduced-motion preferences.",
      },
    ],
    process: [
      { step: 1, title: "SEO & Sitemap Plan", description: "Define URLs, metadata, and conversion funnels." },
      { step: 2, title: "Design Tokens", description: "Establish typography, colors, and reusable UI kit." },
      { step: 3, title: "Component Build", description: "Implement responsive pages and interactive forms." },
      { step: 4, title: "Lighthouse QA", description: "Audit performance, accessibility, and SEO scores." },
      { step: 5, title: "Production Deploy", description: "Deploy to VPS or Vercel with SSL and analytics." },
    ],
    techUsed: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Zod"],
    faqs: [
      {
        q: "Why choose Next.js over a standard React SPA?",
        a: "Next.js renders HTML on the server, giving search engines instant indexable content and users much faster first-contentful paint.",
      },
      {
        q: "Can we manage blog posts and case studies ourselves?",
        a: "Yes, we pair Next.js with a clean admin dashboard or headless CMS so your team can publish without touching code.",
      },
      {
        q: "Will the site work on all mobile devices?",
        a: "Every layout is tested from 360px mobile screens up to 1920px desktop monitors.",
      },
      {
        q: "Can you migrate our WordPress site to Next.js?",
        a: "Yes, including 301 URL redirects so you keep your existing search rankings.",
      },
    ],
    metaTitle: "Next.js & React Development Services | NodeX Systems",
    metaDescription:
      "Fast, SEO-optimized Next.js App Router websites and SaaS platforms by NodeX Systems.",
  },
  "mobile-app-development": {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    category: "Mobile Apps",
    shortDesc:
      "Cross-platform React Native and Flutter apps for Android and iOS from a single maintainable codebase.",
    heroHeadline: "Cross-Platform Mobile Apps Users Love Daily",
    heroSubtext:
      "We build smooth 60 FPS Android and iOS applications using React Native and Flutter with offline support and push notifications.",
    iconName: "Smartphone",
    accentColor: "red",
    features: [
      { title: "Single Codebase, Dual Store", description: "Ship Android & iOS simultaneously with shared business logic." },
      { title: "Offline-First Sync", description: "Local caching so field and consumer apps stay usable on weak networks." },
      { title: "Push & Deep Linking", description: "FCM/APNs notifications, OTP auth, and seamless universal links." },
      { title: "Payments & Maps", description: "Razorpay/Stripe SDKs, live GPS tracking, and QR/camera scanning." },
      { title: "Play Store & App Store Launch", description: "End-to-end store compliance, screenshots, and release management." },
      { title: "Unified Node.js Backend", description: "Shared APIs powering both your mobile apps and web admin portal." },
    ],
    process: [
      { step: 1, title: "User Flow Mapping", description: "Define mobile screens, gestures, and offline states." },
      { step: 2, title: "Interactive Prototype", description: "Validate navigation before writing native modules." },
      { step: 3, title: "App & API Sprints", description: "Weekly TestFlight and Android APK builds." },
      { step: 4, title: "Device Matrix QA", description: "Verify on real low-end and flagship devices." },
      { step: 5, title: "Store Submission", description: "Publish to Google Play and Apple App Store." },
    ],
    techUsed: ["React Native", "Flutter", "TypeScript", "Node.js", "Firebase", "REST APIs"],
    faqs: [
      { q: "Should we pick React Native or Flutter?", a: "If you already have a React/Next.js web app, React Native shares TypeScript models easily. For animation-heavy standalone apps, Flutter shines." },
      { q: "Do you handle Play Store and App Store publishing?", a: "Yes, we guide you through developer accounts, store assets, and review compliance." },
      { q: "Can the app connect to our existing backend?", a: "Yes, we integrate cleanly with REST or GraphQL APIs." },
      { q: "What about post-launch OS updates?", a: "Our maintenance plans keep SDKs and dependencies current as Android and iOS release new versions." },
    ],
    metaTitle: "Mobile App Development (React Native & Flutter) | NodeX Systems",
    metaDescription:
      "Build high-performance Android and iOS apps with React Native and Flutter at NodeX Systems.",
  },
  "ai-automation": {
    slug: "ai-automation",
    title: "AI & Workflow Automation",
    category: "AI & Automation",
    shortDesc:
      "Practical LLM chatbots, Gemini integrations, document processing, and smart workflow automation.",
    heroHeadline: "Practical AI & Automation That Saves Real Hours",
    heroSubtext:
      "We integrate LLMs, computer vision, and automated pipelines directly into your CRM, support desk, and internal operations.",
    iconName: "Bot",
    accentColor: "blue",
    features: [
      { title: "Custom RAG & Knowledge Bots", description: "Accurate answers grounded in your company docs, PDFs, and pricing." },
      { title: "AI Interview & Screening", description: "Structured candidate evaluation with rubric scoring and summaries." },
      { title: "Document & OCR Pipelines", description: "Extract structured JSON from invoices, resumes, and forms." },
      { title: "Computer Vision & Geo-AI", description: "Image segmentation and automated inspection inspired by FloodLens AI." },
      { title: "WhatsApp & CRM Automation", description: "Qualify leads, book appointments, and sync tickets automatically." },
      { title: "Cost & Guardrail Controls", description: "Token budgets, prompt-injection defense, and human-in-the-loop review." },
    ],
    process: [
      { step: 1, title: "ROI Audit", description: "Identify repetitive workflows worth automating." },
      { step: 2, title: "Eval Dataset", description: "Define accuracy benchmarks before building." },
      { step: 3, title: "Pipeline Build", description: "Connect LLM/vision APIs with your database." },
      { step: 4, title: "Guardrail Testing", description: "Test edge cases, latency, and fallback states." },
      { step: 5, title: "Monitor & Tune", description: "Track token cost and output quality in production." },
    ],
    techUsed: ["Python", "Node.js", "Gemini API", "OpenAI API", "Next.js", "PostgreSQL"],
    faqs: [
      { q: "Do we need our own AI model?", a: "Rarely. Most businesses get faster ROI by combining frontier APIs (Gemini/OpenAI) with clean retrieval over their own data." },
      { q: "How do you prevent AI hallucinations?", a: "We use strict JSON schemas, retrieval-augmented grounding, citations, and deterministic fallbacks." },
      { q: "Is our business data kept private?", a: "Yes. We use enterprise API endpoints with zero training retention and role-based access." },
      { q: "Can AI integrate with our existing ERP or website?", a: "Yes, via secure webhooks and REST APIs." },
    ],
    metaTitle: "AI & Workflow Automation Services | NodeX Systems",
    metaDescription:
      "Custom LLM integrations, AI chatbots, and workflow automation engineered by NodeX Systems.",
  },
  "ui-ux-design": {
    slug: "ui-ux-design",
    title: "UI/UX Design & Prototyping",
    category: "Design",
    shortDesc:
      "User-first Figma design systems, interactive prototypes, and conversion-focused product interfaces.",
    heroHeadline: "Interfaces People Understand in Seconds",
    heroSubtext:
      "We design cohesive Figma component libraries, responsive SaaS dashboards, and high-converting marketing pages ready for clean code.",
    iconName: "Palette",
    accentColor: "yellow",
    features: [
      { title: "Figma Design Systems", description: "Reusable tokens for colors, typography, spacing, and states." },
      { title: "Clickable Prototypes", description: "Test user journeys with stakeholders before engineering starts." },
      { title: "Mobile-First Responsive", description: "Tailored layouts for 390px mobile, tablet, and 1440px desktop." },
      { title: "Accessibility (WCAG)", description: "High-contrast typography, clear focus states, and semantic hierarchy." },
      { title: "SaaS & Kiosk UX", description: "Specialized experience in data-heavy dashboards and touchscreen kiosks." },
      { title: "Developer-Ready Handoff", description: "Clean auto-layout frames and Tailwind-mapped spacing." },
    ],
    process: [
      { step: 1, title: "User & Flow Audit", description: "Map key journeys and friction points." },
      { step: 2, title: "Wireframes", description: "Rapid low-fidelity structure alignment." },
      { step: 3, title: "Visual Direction", description: "Apply brand palette, typography, and motion cues." },
      { step: 4, title: "Component Library", description: "Build all states: loading, empty, error, success." },
      { step: 5, title: "Engineering Sync", description: "Support frontend devs during implementation." },
    ],
    techUsed: ["Figma", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Radix UI"],
    faqs: [
      { q: "Can we hire NodeX for UI/UX design only?", a: "Yes. We deliver complete Figma design systems and interactive prototypes ready for any engineering team." },
      { q: "Do you redesign existing clunky dashboards?", a: "Yes, we modernize legacy admin panels to reduce user errors and training time." },
      { q: "How many revisions are included?", a: "Each milestone includes structured review cycles until the flow feels effortless." },
      { q: "Do you design dark and light themes?", a: "Yes, using CSS variable tokens." },
    ],
    metaTitle: "UI/UX Design & Prototyping Services | NodeX Systems",
    metaDescription:
      "Conversion-focused UI/UX design, Figma design systems, and SaaS prototyping by NodeX Systems.",
  },
};

// Domain-tailored copy per slug so every service page has unique features, stack, and FAQs
const domainTechMap: Record<string, string[]> = {
  "nodejs-api-development": ["Node.js", "Express", "NestJS", "TypeScript", "PostgreSQL", "Redis", "Docker"],
  "saas-platforms": ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Stripe / Razorpay", "Tailwind CSS"],
  "react-native-development": ["React Native", "Expo", "TypeScript", "Node.js", "FCM Push", "REST APIs"],
  "flutter-development": ["Flutter", "Dart", "Firebase", "REST & GraphQL", "Node.js", "Riverpod"],
  "pwa-development": ["Next.js", "Service Workers", "IndexedDB", "Web Push", "Tailwind CSS"],
  "ai-chatbots": ["Gemini API", "OpenAI API", "Node.js", "RAG / Embeddings", "WhatsApp API", "Next.js"],
  "computer-vision": ["Python", "FastAPI", "OpenCV", "PyTorch", "Next.js", "GeoJSON"],
  "workflow-automation": ["Node.js", "Python", "Webhooks", "REST APIs", "Cron / Queues", "Slack & WhatsApp"],
  "qr-kiosk-systems": ["React", "Next.js", "Node.js", "Cryptographic QR", "MongoDB", "Thermal Print"],
  "realtime-dashboards": ["Next.js", "WebSockets", "Socket.IO", "Redis", "Recharts", "Node.js"],
  "ecommerce-development": ["Shopify", "WooCommerce", "Next.js", "Razorpay", "Stripe", "Shiprocket"],
  "digital-marketing": ["Technical SEO", "Google Analytics 4", "Search Console", "Meta Ads", "Google Ads"],
  "qa-testing": ["Playwright", "Vitest", "Supertest", "Postman", "Lighthouse", "OWASP ZAP"],
  "devops-vps": ["Ubuntu VPS", "Nginx", "PM2", "Docker", "Certbot SSL", "GitHub Actions"],
};

function buildFallbackService(slug: string, title: string, category: string): ServiceItem {
  const techUsed = domainTechMap[slug] || ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS", "Docker"];
  const lower = title.toLowerCase();
  return {
    slug,
    title,
    category,
    shortDesc: `Custom ${lower} engineered by NodeX Systems with clean architecture, security, and predictable sprint delivery.`,
    heroHeadline: `${title} Engineered for Reliability & Scale`,
    heroSubtext: `NodeX Systems builds production-ready ${lower} using ${techUsed.slice(0, 3).join(", ")} — tailored to your workflows, security requirements, and launch timeline.`,
    iconName: "Layers",
    accentColor: "red",
    features: [
      {
        title: `Custom ${title} Architecture`,
        description: `Designed specifically around your ${category.toLowerCase()} workflows without bloated templates or rigid lock-in.`,
      },
      {
        title: `${techUsed[0]} & ${techUsed[1]} Best Practices`,
        description: `Built with strict TypeScript/schema validation, clean module boundaries, and maintainable documentation.`,
      },
      {
        title: "Security & Access Controls",
        description: "Server-side Zod validation, role-based permissions, rate limiting, and encrypted HTTPS transport.",
      },
      {
        title: "Responsive & Fast UX",
        description: "Optimized for mobile, tablet, and desktop screens with sub-second interactions and clear loading states.",
      },
      {
        title: "Third-Party API & Webhook Sync",
        description: "Seamless integration with payment gateways, WhatsApp/email alerts, CRMs, and internal databases.",
      },
      {
        title: "Staging Previews & Deployment",
        description: "Weekly staging builds for your review, followed by zero-downtime VPS or cloud production launch.",
      },
    ],
    process: [
      { step: 1, title: `${title} Discovery`, description: `Audit requirements, edge cases, and ${techUsed[0]} architecture.` },
      { step: 2, title: "UX & Data Schema", description: "Design user flows, wireframes, and database contracts." },
      { step: 3, title: "Agile Build Sprints", description: "1–2 week sprints with weekly live staging demos." },
      { step: 4, title: "QA & Performance", description: "Test edge cases, security, and cross-device responsiveness." },
      { step: 5, title: "Launch & 30–90d Support", description: "Production rollout with monitoring and post-launch care." },
    ],
    techUsed,
    faqs: [
      {
        q: `How long does a typical ${title} project take?`,
        a: `Most focused ${lower} engagements ship their first production release in 3 to 7 weeks depending on integrations and custom workflows.`,
      },
      {
        q: `What stack do you use for ${title}?`,
        a: `We primarily use ${techUsed.join(", ")} chosen for long-term maintainability and strong community support.`,
      },
      {
        q: "Do we get full ownership of the codebase?",
        a: "Yes. All repositories, environment templates, and deployment scripts belong 100% to your company.",
      },
      {
        q: `Can you maintain or upgrade our ${title} after launch?`,
        a: "Yes — every delivery includes 30–90 days of complimentary stabilization support plus optional ongoing retainers.",
      },
    ],
    metaTitle: `${title} | NodeX Systems`,
    metaDescription: `Custom ${lower} using ${techUsed.slice(0, 3).join(", ")} — built by NodeX Systems with agile delivery and dedicated support.`,
  };
}

const allNavServiceItems = [
  ...navConfig.servicesColumns.flatMap((col) =>
    col.items.map((item) => ({
      slug: item.href.replace("/services/", ""),
      title: item.label,
      category: col.title,
    }))
  ),
  ...navConfig.servicePills.map((item) => ({
    slug: item.href.replace("/services/", ""),
    title: item.label,
    category: "Core Capabilities",
  })),
];

export const servicesData: ServiceItem[] = allNavServiceItems.map((entry) => {
  return explicitServices[entry.slug] || buildFallbackService(entry.slug, entry.title, entry.category);
});

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
