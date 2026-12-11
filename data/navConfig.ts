export interface NavLinkItem {
  label: string;
  href: string;
  badge?: string;
}

export interface MegaMenuColumn {
  title: string;
  dotColor: "yellow" | "red" | "blue" | "emerald";
  items: NavLinkItem[];
}

export const navConfig = {
  servicesColumns: [
    {
      title: "Web & Full-Stack",
      dotColor: "yellow",
      items: [
        { label: "MERN Stack Development", href: "/services/mern-stack-development" },
        { label: "Next.js & React Apps", href: "/services/nextjs-development" },
        { label: "Node.js & Express APIs", href: "/services/nodejs-api-development" },
        { label: "SaaS & Admin Dashboards", href: "/services/saas-platforms" },
      ],
    },
    {
      title: "Mobile Apps",
      dotColor: "red",
      items: [
        { label: "React Native Apps", href: "/services/react-native-development" },
        { label: "Flutter App Development", href: "/services/flutter-development" },
        { label: "Android & iOS Native", href: "/services/mobile-app-development" },
        { label: "Progressive Web Apps", href: "/services/pwa-development" },
      ],
    },
    {
      title: "AI & EdTech Systems",
      dotColor: "blue",
      items: [
        { label: "AI-Powered School ERP", href: "/services/ai-school-erp" },
        { label: "Smart Test & Exam Systems", href: "/services/smart-test-systems" },
        { label: "AI Assistants & Chatbots", href: "/services/ai-chatbots" },
        { label: "LLM & Workflow Automation", href: "/services/ai-automation" },
      ],
    },
    {
      title: "Consulting & Commerce",
      dotColor: "emerald",
      items: [
        { label: "IT Solution Consulting", href: "/services/it-solution-consulting" },
        { label: "Admission & QR Kiosks", href: "/services/qr-kiosk-systems" },
        { label: "Headless & Custom E-Commerce", href: "/services/ecommerce-development" },
        { label: "Startup MVP Engineering", href: "/services/saas-platforms" },
      ],
    },
  ] satisfies MegaMenuColumn[],
  servicePills: [
    { label: "UI/UX Design & Prototyping", href: "/services/ui-ux-design" },
    { label: "Testing & Quality Assurance", href: "/services/qa-testing" },
    { label: "DevOps & VPS Management", href: "/services/devops-vps" },
  ],
  hireColumns: [
    {
      title: "Web & Backend",
      items: [
        { label: "Hire MERN Stack Developers", href: "/hire-developers/mern-stack" },
        { label: "Hire Next.js Developers", href: "/hire-developers/nextjs" },
        { label: "Hire React.js Developers", href: "/hire-developers/reactjs" },
        { label: "Hire Node.js Developers", href: "/hire-developers/nodejs" },
        { label: "Hire NestJS Developers", href: "/hire-developers/nestjs" },
      ],
    },
    {
      title: "Mobile & AI",
      items: [
        { label: "Hire React Native Developers", href: "/hire-developers/react-native" },
        { label: "Hire Flutter Developers", href: "/hire-developers/flutter" },
        { label: "Hire Python / AI Engineers", href: "/hire-developers/python-ai" },
        { label: "Hire WordPress Developers", href: "/hire-developers/wordpress" },
        { label: "Hire Shopify Developers", href: "/hire-developers/shopify" },
      ],
    },
    {
      title: "Design & Ops",
      items: [
        { label: "Hire UI/UX Designers", href: "/hire-developers/ui-ux-designer" },
        { label: "Hire QA & Test Engineers", href: "/hire-developers/qa-engineer" },
        { label: "Hire DevOps & VPS Engineers", href: "/hire-developers/devops" },
      ],
    },
  ],
  industries: [
    { label: "Travel & Hospitality", href: "/industries/travel-hospitality" },
    { label: "Real Estate", href: "/industries/real-estate" },
    { label: "Medical & Healthcare", href: "/industries/medical-healthcare" },
    { label: "Education & Learning", href: "/industries/education-learning" },
    { label: "Fitness & Wellness", href: "/industries/fitness-wellness" },
    { label: "Media & Entertainment", href: "/industries/media-entertainment" },
    { label: "Energy & Utilities", href: "/industries/energy-utilities" },
    { label: "Sports & Gaming", href: "/industries/sports-gaming" },
    { label: "Banking & Finance", href: "/industries/banking-finance" },
    { label: "Social Networking", href: "/industries/social-networking" },
    { label: "Logistics & Distribution", href: "/industries/logistics-distribution" },
    { label: "E-Commerce", href: "/industries/ecommerce" },
  ],
  solutions: [
    {
      label: "AI-Powered School ERP",
      desc: "Unified admissions, attendance, fees, timetable & AI parent-teacher portal.",
      href: "/solutions/ai-school-erp",
    },
    {
      label: "Smart Test & Exam System",
      desc: "AI-assisted question banks, auto-grading, analytics & proctored assessments.",
      href: "/solutions/smart-test-system",
    },
    {
      label: "Admission Assessment Kiosk",
      desc: "Touchscreen campus kiosk & automated student intake.",
      href: "/solutions/admission-kiosk",
    },
    {
      label: "QR Verification System",
      desc: "Tamper-proof QR employee, intern & certificate verification.",
      href: "/solutions/qr-verification-system",
    },
    {
      label: "AI Interview Assistant",
      desc: "Structured technical screening & candidate scoring.",
      href: "/solutions/ai-interview-assistant",
    },
  ],
  resources: [
    { label: "Blog & Engineering Insights", href: "/blog" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Our Work Portfolio", href: "/portfolio" },
    { label: "FAQs", href: "/faqs" },
  ],
  company: [
    { label: "About NodeX Systems", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact Us", href: "/contact" },
    { label: "Estimate Your Project", href: "/estimate-project" },
  ],
};
