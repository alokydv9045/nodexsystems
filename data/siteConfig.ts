import type { MilestoneStat } from "@/types";

export const siteConfig = {
  name: "NodeX Systems",
  legalName: "NodeX Systems Private Limited",
  incorporatedOn: "29 January 2026",
  incorporationAuthority: "Ministry of Corporate Affairs, Government of India (CRC Manesar)",
  tagline: "Engineering Next-Gen Solutions",
  domain: "nodexsystems.live",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.nodexsystems.live",
  alertBanner:
    "Official communication only from systemsnodex@gmail.com. We never request money via personal accounts or promote third-party apps.",
  contact: {
    emailInfo: "systemsnodex@gmail.com",
    emailSales: "systemsnodex@gmail.com",
    phone: "+91 9259447270",
    whatsapp: "https://wa.me/919259447270",
    address: "H. No. 150, Peer Bahora, Izzat Nagar, Bareilly, Uttar Pradesh 243122, India",
    hours: "Mon – Sat · 10:00 AM – 7:00 PM IST",
  },
  socials: [
    { name: "LinkedIn", href: "https://linkedin.com/company/nodexsystems" },
    { name: "GitHub", href: "https://github.com/nodexsystems" },
    { name: "X", href: "https://x.com/nodexsystems" },
    { name: "Instagram", href: "https://instagram.com/nodexsystems" },
    { name: "YouTube", href: "https://youtube.com/@nodexsystems" },
  ],
  // Real, verifiable NodeX milestones (no inflated Tecocraft numbers)
  milestones: [
    {
      value: 3,
      suffix: "+",
      label: "Years Engineering Production Software",
      desc: "Shipping full-stack web, mobile, and AI-powered systems for startups, institutions, and growing businesses.",
      color: "blue",
    },
    {
      value: 25,
      suffix: "+",
      label: "Projects & Platforms Delivered",
      desc: "From G.D. Goenka Admission Kiosks and QR Verification Systems to FloodLens AI and healthcare booking portals.",
      color: "yellow",
    },
    {
      value: 12,
      suffix: "+",
      label: "Dedicated Engineers & Specialists",
      desc: "Full-stack MERN, Next.js, React Native, Flutter, UI/UX, and AI engineers collaborating in agile sprints.",
      color: "red",
    },
  ] satisfies MilestoneStat[],
  // Verified government recognitions & registrations
  recognitionBadges: [
    {
      title: "Startup India Recognized",
      issuer: "DPIIT, Ministry of Commerce & Industry, Govt. of India",
      year: "2026",
      color: "red" as const,
      iconName: "rocket",
    },
    {
      title: "Startup UP (StartinUP)",
      issuer: "Department of IT & Electronics, Govt. of Uttar Pradesh",
      year: "2026",
      color: "yellow" as const,
      iconName: "bolt",
    },
    {
      title: "MCA Incorporated",
      issuer: "Ministry of Corporate Affairs · Bareilly, UP",
      year: "2026",
      color: "blue" as const,
      iconName: "shield",
    },
  ],
  certifications: [
    {
      name: "Startup India (DPIIT)",
      subtitle: "Recognized Technology Startup",
      color: "red" as const,
    },
    {
      name: "Startup UP (StartinUP)",
      subtitle: "Government of Uttar Pradesh",
      color: "yellow" as const,
    },
    {
      name: "MCA Incorporated",
      subtitle: "Private Limited Company",
      color: "blue" as const,
    },
    {
      name: "OWASP & Agile Delivery",
      subtitle: "1–2 Week Sprint Cadence",
      color: "yellow" as const,
    },
  ],
  whyChooseUs: [
    {
      title: "Hands-On Engineering Expertise",
      desc: "Senior full-stack engineers who architect and ship production systems — not just prototypes or slide decks.",
      color: "yellow" as const,
    },
    {
      title: "Practical AI & Modern Stacks",
      desc: "We integrate Next.js, Node.js, and Gemini/LLM workflows only where they measurably save time or boost revenue.",
      color: "red" as const,
    },
    {
      title: "Transparent Weekly Demos",
      desc: "Direct communication with the engineers building your product, weekly staging builds, and zero hidden costs.",
      color: "blue" as const,
    },
    {
      title: "Disciplined Process Efficiency",
      desc: "Git-based branching, automated validation, staging reviews, and structured handovers with 30–90 days free support.",
      color: "yellow" as const,
    },
  ],
};
