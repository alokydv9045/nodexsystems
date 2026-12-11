import type { HireRole } from "@/types";
import { navConfig } from "./navConfig";

const roleOverrides: Record<
  string,
  Partial<Omit<HireRole, "slug" | "title" | "category">>
> = {
  "mern-stack": {
    hourlyRate: "₹1,200 – ₹2,000 / hr ($15–$25)",
    monthlyRate: "₹1,40,000 – ₹2,20,000 / mo",
    skills: ["MongoDB", "Express.js", "React 19", "Node.js", "Next.js", "TypeScript", "REST & GraphQL", "Docker & PM2"],
  },
  nextjs: {
    hourlyRate: "₹1,200 – ₹2,000 / hr ($15–$25)",
    monthlyRate: "₹1,40,000 – ₹2,20,000 / mo",
    skills: ["Next.js App Router", "React Server Components", "TypeScript", "Tailwind CSS", "SEO & JSON-LD", "Framer Motion"],
  },
  "python-ai": {
    hourlyRate: "₹1,500 – ₹2,500 / hr ($18–$32)",
    monthlyRate: "₹1,80,000 – ₹2,80,000 / mo",
    skills: ["Python", "FastAPI", "Gemini / OpenAI APIs", "RAG Pipelines", "Computer Vision", "Vector DBs"],
  },
};

export const hireRolesData: HireRole[] = navConfig.hireColumns.flatMap((col) =>
  col.items.map((item) => {
    const slug = item.href.replace("/hire-developers/", "");
    const cleanRole = item.label.replace(/^Hire\s+/i, "");
    const extra = roleOverrides[slug] || {};
    return {
      slug,
      title: cleanRole,
      category: col.title,
      heroHeadline: `Hire Dedicated ${cleanRole} Within 48 Hours`,
      heroSubtext: `Scale your engineering velocity with pre-vetted ${cleanRole} who write clean, tested code and integrate directly into your Slack, Git, and sprint workflow.`,
      hourlyRate: extra.hourlyRate || "₹1,000 – ₹1,800 / hr ($12–$22)",
      monthlyRate: extra.monthlyRate || "₹1,20,000 – ₹2,00,000 / mo",
      skills: extra.skills || [
        "TypeScript / JavaScript",
        "Git & Code Reviews",
        "Automated Testing",
        "CI/CD & Staging",
        "REST API Design",
        "Performance Tuning",
      ],
      deliverables: [
        "Daily async standups & weekly sprint demos",
        "Clean PRs with linting and type safety",
        "Direct Slack / Google Meet collaboration",
        "Full IP & repository ownership from day one",
      ],
      faqs: [
        {
          q: `How quickly can a ${cleanRole} start?`,
          a: "Usually within 48 to 72 hours after we align on your tech stack and sprint goals.",
        },
        {
          q: "What engagement models do you offer?",
          a: "Hourly retainers, part-time (20 hrs/wk), full-time dedicated (40 hrs/wk), or fixed-scope milestone delivery.",
        },
        {
          q: "Can we interview the developer before onboarding?",
          a: "Yes. You can run a technical call or pair-programming check with the assigned engineer before committing.",
        },
        {
          q: "What if our priorities shift mid-month?",
          a: "Dedicated engineers adapt with your backlog in each weekly sprint, with transparent notice periods.",
        },
      ],
      metaTitle: `Hire ${cleanRole} | NodeX Systems`,
      metaDescription: `Hire pre-vetted ${cleanRole} on hourly, monthly, or dedicated retainers from NodeX Systems.`,
    };
  })
);

export function getHireRoleBySlug(slug: string): HireRole | undefined {
  return hireRolesData.find((r) => r.slug === slug);
}
