import type {
  BlogPost,
  CaseStudyItem,
  FaqItem,
  ProjectItem,
  SolutionItem,
  TestimonialItem,
} from "@/types";

export const techStackItems = [
  { name: "Next.js", category: "Frontend", color: "#222222", short: "NX", logo: "/assets/tech/nextjs.svg" },
  { name: "React", category: "Frontend", color: "#0099D6", short: "Re", logo: "/assets/tech/react.svg" },
  { name: "TypeScript", category: "Language", color: "#2563EB", short: "TS", logo: "/assets/tech/typescript.svg" },
  { name: "Node.js", category: "Backend", color: "#16A34A", short: "Nd", logo: "/assets/tech/nodejs.svg" },
  { name: "Express", category: "Backend", color: "#222222", short: "Ex", logo: "/assets/tech/express.svg" },
  { name: "NestJS", category: "Backend", color: "#E03A2F", short: "Ns", logo: "/assets/tech/nestjs.svg" },
  { name: "MongoDB", category: "Database", color: "#15803D", short: "Mg", logo: "/assets/tech/mongodb.svg" },
  { name: "PostgreSQL", category: "Database", color: "#0284C7", short: "PG", logo: "/assets/tech/postgresql.svg" },
  { name: "React Native", category: "Mobile", color: "#0099D6", short: "RN", logo: "/assets/tech/react.svg" },
  { name: "Flutter", category: "Mobile", color: "#0EA5E9", short: "Fl", logo: "/assets/tech/flutter.svg" },
  { name: "Python", category: "AI / ML", color: "#FAD200", short: "Py", logo: "/assets/tech/python.svg" },
  { name: "Tailwind CSS", category: "UI", color: "#06B6D4", short: "TW", logo: "/assets/tech/tailwindcss.svg" },
  { name: "Docker", category: "DevOps", color: "#0284C7", short: "Dk", logo: "/assets/tech/docker.svg" },
  { name: "Nginx", category: "Infra", color: "#16A34A", short: "Ng", logo: "/assets/tech/nginx.svg" },
  { name: "WordPress", category: "CMS", color: "#1D4ED8", short: "WP", logo: "/assets/tech/wordpress.svg" },
  { name: "Shopify", category: "Commerce", color: "#65A30D", short: "Sh", logo: "/assets/tech/shopify.svg" },
];

export const caseStudiesData: CaseStudyItem[] = [
  {
    slug: "gd-goenka-admission-kiosk",
    title: "G.D. Goenka Admission Assessment Kiosk",
    client: "G.D. Goenka Public School",
    industry: "Education & Learning",
    tagline: "Touchscreen campus admission kiosk with instant evaluation",
    challenge:
      "Manual paper-based admission assessments created long queues for parents during peak intake weeks and delayed counsellor follow-ups.",
    solution:
      "NodeX Systems engineered a dedicated touchscreen kiosk application backed by a Node.js API and admin dashboard for instant score computation, printable summary slips, and automated counsellor routing.",
    tech: ["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS"],
    results: [
      { label: "Faster Intake", value: "3.2x" },
      { label: "Paperwork Reduced", value: "90%" },
      { label: "Same-Day Counselling", value: "100%" },
    ],
    accentColor: "red",
    badgeText: "EDTECH KIOSK",
    featured: true,
  },
  {
    slug: "qr-employee-certificate-verification",
    title: "QR Employee & Certificate Verification System",
    client: "Enterprise HR & Training Partners",
    industry: "HR & Corporate",
    tagline: "Tamper-proof QR identity & credential verification in <1 second",
    challenge:
      "Organizations struggled to verify intern certificates, contractor IDs, and employee credentials quickly without manual email back-and-forth.",
    solution:
      "Built a cryptographically signed QR verification engine with instant mobile scan landing pages, bulk CSV issuance, revocation controls, and scan audit logs.",
    tech: ["Next.js", "TypeScript", "Express", "MongoDB", "JWT"],
    results: [
      { label: "Verification Time", value: "<1s" },
      { label: "Fake Claims Blocked", value: "100%" },
      { label: "Bulk Issuance", value: "500+/min" },
    ],
    accentColor: "yellow",
    badgeText: "QR SECURITY",
    featured: true,
  },
  {
    slug: "floodlens-ai-damage-mapping",
    title: "FloodLens AI — Geospatial Damage Mapping",
    client: "Civic & Disaster Response Initiative",
    industry: "Geo-AI & Utilities",
    tagline: "Computer-vision flood extent & infrastructure damage assessment",
    challenge:
      "Post-flood field assessments took days to compile from aerial and drone imagery, delaying relief allocation.",
    solution:
      "Developed a Python computer-vision pipeline paired with an interactive Next.js geospatial dashboard to highlight affected zones, road blockages, and priority shelters.",
    tech: ["Python", "Computer Vision", "Next.js", "FastAPI", "Leaflet"],
    results: [
      { label: "Triage Speedup", value: "5x" },
      { label: "Map Render", value: "60 FPS" },
      { label: "Export Formats", value: "GeoJSON/PDF" },
    ],
    accentColor: "blue",
    badgeText: "GEO-AI",
    featured: true,
  },
];

export const projectsData: ProjectItem[] = [
  {
    slug: "shivani-clinic-portal",
    title: "Shivani Clinic — Appointment & Patient Portal",
    excerpt:
      "Fast, mobile-first healthcare website with doctor schedules, online slot booking, and automated WhatsApp reminders.",
    category: "Healthcare",
    tags: ["Next.js", "Tailwind", "Booking API"],
    status: "Live Production",
    featured: true,
  },
  {
    slug: "qr-verification-suite",
    title: "NodeX QR Verification Suite",
    excerpt:
      "End-to-end credential issuance, cryptographic QR generation, and instant public verification portal for HR teams.",
    category: "HR & Security",
    tags: ["MERN Stack", "QR Engine", "RBAC"],
    status: "Live Production",
    featured: true,
  },
  {
    slug: "gd-goenka-kiosk",
    title: "G.D. Goenka Admission Kiosk",
    excerpt:
      "Interactive touchscreen assessment and parent registration kiosk engineered for high-volume school admission drives.",
    category: "EdTech",
    tags: ["React", "Node.js", "Kiosk UI"],
    status: "Deployed",
    featured: true,
  },
  {
    slug: "floodlens-ai",
    title: "FloodLens AI Mapping Platform",
    excerpt:
      "AI-assisted aerial imagery segmentation and interactive disaster-response map dashboard.",
    category: "AI & Computer Vision",
    tags: ["Python", "Vision AI", "Next.js"],
    status: "R&D / Pilot",
    featured: false,
  },
  {
    slug: "ai-interview-assistant",
    title: "AI Technical Interview Assistant",
    excerpt:
      "Structured candidate screening platform with role-specific question banks, rubric scoring, and summary reports.",
    category: "AI & HRTech",
    tags: ["LLM API", "Next.js", "TypeScript"],
    status: "Product",
    featured: false,
  },
  {
    slug: "fintech-portfolio-dashboard",
    title: "Wealth & Ledger Analytics Dashboard",
    excerpt:
      "Multi-role financial reporting portal with transaction audit trails, automated payouts, and exportable statements.",
    category: "FinTech",
    tags: ["Node.js", "PostgreSQL", "Recharts"],
    status: "Live Production",
    featured: false,
  },
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: "t1",
    name: "Dr. Shivani Sharma",
    role: "Founder & Lead Physician",
    company: "Shivani Clinic",
    location: "Noida, India",
    quote:
      "NodeX Systems delivered our clinic website and online booking flow ahead of schedule. Patients book appointments effortlessly on mobile, and our front-desk calls dropped noticeably.",
    initials: "SS",
    color: "red",
    mapCoords: { x: 68, y: 45 },
  },
  {
    id: "t2",
    name: "Admissions Leadership",
    role: "Campus Operations",
    company: "G.D. Goenka Partner Campus",
    location: "Delhi NCR, India",
    quote:
      "The touchscreen admission kiosk transformed our intake weekends. Parents finish registration and assessments smoothly while our counsellors receive instant digital summaries.",
    initials: "GD",
    color: "yellow",
    mapCoords: { x: 65, y: 40 },
  },
  {
    id: "t3",
    name: "Rohan Mehta",
    role: "HR Operations Lead",
    company: "TalentBridge India",
    location: "Bengaluru, India",
    quote:
      "Their QR verification portal eliminated manual certificate checks for our 400+ seasonal interns. One scan confirms authenticity in under a second.",
    initials: "RM",
    color: "blue",
    mapCoords: { x: 70, y: 54 },
  },
  {
    id: "t4",
    name: "Ananya Verma",
    role: "Co-Founder",
    company: "CartPulse Retail",
    location: "Mumbai, India",
    quote:
      "Working directly with the NodeX engineering team meant zero communication gaps. Every Friday demo showed real working features on staging.",
    initials: "AV",
    color: "yellow",
    mapCoords: { x: 63, y: 50 },
  },
  {
    id: "t5",
    name: "David Mercer",
    role: "Product Director",
    company: "NorthStar Ops",
    location: "London, UK",
    quote:
      "NodeX rebuilt our legacy admin dashboard in Next.js and Node.js with clean TypeScript and strict role permissions. Page transitions went from seconds to instant.",
    initials: "DM",
    color: "red",
    mapCoords: { x: 46, y: 27 },
  },
  {
    id: "t6",
    name: "Tariq Al-Mansoor",
    role: "Operations Manager",
    company: "GulfLink Logistics",
    location: "Dubai, UAE",
    quote:
      "Reliable code quality, clear sprint timelines, and responsive post-launch support. They treat your product like their own engineering team.",
    initials: "TA",
    color: "blue",
    mapCoords: { x: 58, y: 44 },
  },
];

export const blogPostsData: BlogPost[] = [
  {
    slug: "nextjs-vs-wordpress-for-growing-businesses",
    title: "Next.js vs WordPress: Which Should Your Business Choose in 2026?",
    excerpt:
      "A practical engineering breakdown of speed, SEO, security, maintenance costs, and when each platform makes genuine business sense.",
    category: "Web Architecture",
    tags: ["Next.js", "WordPress", "SEO", "Performance"],
    author: "NodeX Engineering Team",
    publishedAt: "2026-11-28",
    readTime: "5 min read",
    content: [
      "Choosing between Next.js and WordPress is one of the first decisions founders and marketing teams face when planning a new company website or product portal.",
      "WordPress excels when a non-technical editorial team needs dozens of off-the-shelf marketing plugins and rapid landing page assembly on a tight initial budget. However, plugin bloat, frequent security patching, and slower server-rendered pages can hurt Core Web Vitals as traffic grows.",
      "Next.js (App Router) compiles pages into fast static or edge-rendered HTML, delivers near-instant client navigation, eliminates plugin attack surfaces, and scales seamlessly from a marketing site into a full SaaS dashboard or customer portal.",
      "At NodeX Systems, we recommend WordPress for pure content-heavy blogs with zero custom workflows, and Next.js + Node.js whenever performance, custom lead funnels, portals, or AI integrations matter.",
    ],
  },
  {
    slug: "qr-verification-systems-for-hr-and-edtech",
    title: "How Cryptographic QR Verification Eliminates Certificate & ID Fraud",
    excerpt:
      "Why static PDFs are trivial to forge and how signed QR verification portals let HR and universities validate credentials in under a second.",
    category: "Security & HRTech",
    tags: ["QR Verification", "Security", "Node.js", "HRTech"],
    author: "NodeX Engineering Team",
    publishedAt: "2026-11-15",
    readTime: "4 min read",
    content: [
      "Every year, HR teams and educational institutions spend hundreds of hours manually replying to background-check emails for internship letters, employee IDs, and training certificates.",
      "Static PDFs can be edited in minutes. By embedding a unique signed token inside a QR code that resolves to an official verification endpoint, any verifier can scan with a phone camera and see live status—Valid, Expired, or Revoked.",
      "Key architectural requirements include tamper-evident token IDs, rate-limited public lookup endpoints, bulk CSV issuance for administrators, and an immutable audit log of every verification scan.",
    ],
  },
  {
    slug: "mern-stack-mvp-cost-and-timeline-guide",
    title: "Planning a MERN & Next.js MVP: Realistic Timelines & Cost Drivers",
    excerpt:
      "What actually drives software development cost—auth, third-party APIs, admin panels, and QA—and how to launch an MVP without overbuilding.",
    category: "Product Strategy",
    tags: ["MERN Stack", "MVP", "Estimation", "Startups"],
    author: "NodeX Engineering Team",
    publishedAt: "2026-11-02",
    readTime: "6 min read",
    content: [
      "Founders often ask for a single flat price before defining user roles or workflows. In practice, three factors dominate 80% of MVP engineering effort: role complexity, third-party integrations (payments, WhatsApp, LLM APIs), and custom admin tooling.",
      "Shipping in focused 1–2 week Agile sprints lets you validate core user journeys with real customers in 4–6 weeks instead of spending 6 months building speculative features.",
      "Always insist on clean TypeScript schemas, automated input validation (like Zod), and a staging environment where you can test every weekly build before it hits production.",
    ],
  },
  {
    slug: "clinic-booking-and-whatsapp-automation",
    title: "Why Clinics Need Online Slot Booking & WhatsApp Reminders",
    excerpt:
      "How a fast mobile-first clinic website with automated appointment confirmations reduces no-shows and front-desk phone load.",
    category: "Healthcare Tech",
    tags: ["Healthcare", "Booking", "WhatsApp", "Next.js"],
    author: "NodeX Engineering Team",
    publishedAt: "2026-10-20",
    readTime: "4 min read",
    content: [
      "Most local clinics still rely on phone calls and paper registers for daily appointments, leading to missed calls during busy OPD hours and frustrated patients.",
      "A lightweight Next.js booking portal lets patients pick a doctor, date, and available time slot in under 30 seconds from their phone — and triggers an instant WhatsApp confirmation.",
      "From our work on Shivani Clinic, adding clear doctor schedules, clinic timings, and automated reminders noticeably cuts repetitive front-desk inquiries while improving patient trust.",
    ],
  },
  {
    slug: "building-high-throughput-campus-admission-kiosks",
    title: "Designing Touchscreen Campus Admission Kiosks That Never Lag",
    excerpt:
      "Lessons from deploying paperless school admission assessment kiosks: offline resilience, large tap targets, and instant counsellor routing.",
    category: "EdTech",
    tags: ["EdTech", "Kiosk UI", "React", "Node.js"],
    author: "NodeX Engineering Team",
    publishedAt: "2026-10-08",
    readTime: "5 min read",
    content: [
      "School admission weekends bring hundreds of parents and students into campus halls at once. A kiosk UI cannot afford tiny buttons, slow page reloads, or lost form state.",
      "When building the G.D. Goenka Admission Assessment Kiosk, we focused on large touch-friendly controls, auto-resetting sessions between families, instant server-side scoring, and immediate sync to the admissions counsellor dashboard.",
      "The result: faster parent intake, zero manual grading bottlenecks, and structured digital records from day one.",
    ],
  },
];

export const homeFaqsData: FaqItem[] = [
  {
    q: "What AI and software development services does NodeX Systems provide?",
    a: "NodeX Systems Private Limited engineers AI-powered School ERP platforms, EdTech admission & smart test systems, startup MVPs (Next.js, MERN, React Native, Flutter), custom & headless E-Commerce stores, AI assistants/chatbots, QR verification suites, and senior IT Solution Consulting.",
  },
  {
    q: "How does your AI-Powered School ERP & Admission System work?",
    a: "Our modular School ERP unifies online & campus kiosk admissions, smart entrance tests, QR/biometric attendance, fee automation with WhatsApp reminders, and parent-teacher portals — customized to your institution's exact rules.",
  },
  {
    q: "Can you build a Startup MVP or Smart Test System quickly?",
    a: "Yes. Using 1–2 week Agile sprints, we launch focused startup MVPs, smart exam portals, and custom web/mobile platforms in 4 to 8 weeks with weekly staging demos so you can validate early.",
  },
  {
    q: "What is included in your IT Solution Consulting service?",
    a: "Our senior architects audit your current workflows, recommend the right tech stack (Next.js, MERN, mobile, AI APIs), design database schemas, define security/RBAC guardrails, and deliver a transparent cost & sprint roadmap.",
  },
  {
    q: "Do you build custom E-Commerce and AI Assistant integrations?",
    a: "Yes. We build high-speed Next.js, Shopify, and WooCommerce storefronts with Razorpay/Stripe payments, alongside custom AI assistants for customer support, lead qualification, and technical interview screening.",
  },
  {
    q: "How do you ensure data security for schools, startups, and enterprises?",
    a: "We follow OWASP best practices: strict Zod input validation, role-based access control (RBAC), hashed credentials, encrypted HTTPS transport, isolated environment secrets, and NDAs on request.",
  },
  {
    q: "Do you provide ongoing support and maintenance after launch?",
    a: "Yes. Every project includes 30 to 90 days of complimentary post-launch stabilization support, followed by flexible Annual Maintenance Contracts (AMC) or dedicated sprint retainers.",
  },
];

export const solutionsData: SolutionItem[] = [
  {
    slug: "ai-school-erp",
    title: "AI-Powered School ERP",
    tagline: "Unified admissions, smart attendance, fee automation & parent-teacher portal.",
    problem:
      "Schools juggle disconnected spreadsheets, manual fee registers, and slow paper communication between teachers, office staff, and parents.",
    solution:
      "An all-in-one AI-assisted School ERP built with Next.js and Node.js that automates admissions, attendance alerts, fee receipts, timetables, and academic analytics.",
    features: [
      "Digital admissions + campus kiosk sync",
      "QR/biometric attendance & instant WhatsApp alerts",
      "Automated fee collection, receipts & reminders",
      "Role-based Principal, Teacher & Parent portals",
    ],
    idealFor: "K-12 Schools, Coaching Institutes & Educational Groups",
    pricingNote: "Modular campus rollout or custom white-label licensing.",
  },
  {
    slug: "smart-test-system",
    title: "Smart Test & Exam System",
    tagline: "AI-assisted question banks, auto-grading & instant diagnostic analytics.",
    problem:
      "Preparing question papers, grading hundreds of answer sheets, and identifying student weak areas takes teachers days of repetitive work.",
    solution:
      "A fast online & kiosk-ready assessment platform featuring AI question tagging, instant MCQ grading, anti-cheat signals, and topic-wise report cards.",
    features: [
      "Grade & topic-wise question bank management",
      "Instant auto-grading & AI diagnostic summaries",
      "Tab-switch & timer proctoring controls",
      "QR-verified scorecards & admission CRM sync",
    ],
    idealFor: "Schools, Entrance Coaching Centers & EdTech Startups",
    pricingNote: "Cloud SaaS or private institution deployment.",
  },
  {
    slug: "qr-verification-system",
    title: "QR Verification System",
    tagline: "Instant, tamper-proof employee, intern & certificate verification.",
    problem:
      "Paper certificates and static PDFs are easy to forge, and HR teams waste hours answering manual verification emails.",
    solution:
      "A branded verification portal where every issued document carries a cryptographically signed QR code. Scanning opens a live status page in under 1 second.",
    features: [
      "Bulk CSV / Excel credential issuance",
      "Instant mobile QR scan verification (<1s)",
      "One-click revocation & expiry controls",
      "Branded verification subdomain & audit logs",
    ],
    idealFor: "HR Teams, Training Institutes, Universities & Staffing Agencies",
    pricingNote: "One-time deployment or SaaS licensing starting ₹25,000.",
  },
  {
    slug: "admission-kiosk",
    title: "Admission Assessment Kiosk",
    tagline: "Touchscreen campus kiosk for fast, paperless student intake.",
    problem:
      "Peak school admission days create long parent queues, manual grading delays, and scattered spreadsheet records.",
    solution:
      "A kiosk-ready web & tablet application that guides students through quick assessments, computes scores instantly, and syncs leads to the admissions counsellor desk.",
    features: [
      "Touch-optimized kiosk UI with auto-reset",
      "Instant grade-wise assessment scoring",
      "Printable slip & WhatsApp confirmation",
      "Counsellor CRM & exportable reports",
    ],
    idealFor: "Schools, Coaching Institutes & Colleges",
    pricingNote: "Custom campus rollout with branding & training.",
  },
  {
    slug: "ai-interview-assistant",
    title: "AI Interview Assistant",
    tagline: "Structured first-round technical screening & rubric scoring.",
    problem:
      "Engineering leads spend 15+ hours a week screening unqualified resumes and repeating basic technical questions.",
    solution:
      "An AI-assisted screening workflow that conducts structured role-specific interviews, evaluates responses against your rubric, and delivers concise scorecards.",
    features: [
      "Role-specific question banks (MERN, Python, QA)",
      "Structured rubric & red-flag summary",
      "Anti-cheat tab & timing signals",
      "Exportable candidate PDF scorecards",
    ],
    idealFor: "Tech Startups, IT Recruiters & Campus Placement Cells",
    pricingNote: "Available as hosted SaaS or private VPC deployment.",
  },
];
