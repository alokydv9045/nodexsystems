"use client";

import { homeFaqsData } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqItem } from "@/types";

interface FaqsSectionProps {
  items?: FaqItem[];
  title?: string;
  subtitle?: string;
}

export function FaqsSection({
  items = homeFaqsData,
  title = "Frequently Asked Questions",
  subtitle = "Clear answers on how NodeX Systems scopes, builds, secures, and supports your software.",
}: FaqsSectionProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <section className="py-16 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={title} subtitle={subtitle} />

        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="mt-10 space-y-3.5"
        >
          {items.map((faq, idx) => (
            <AccordionItem key={faq.q} value={`item-${idx}`}>
              <AccordionTrigger>
                <span className="flex items-center gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-xs font-extrabold text-[#222222]">
                    {idx + 1}
                  </span>
                  <span>{faq.q}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent>{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
