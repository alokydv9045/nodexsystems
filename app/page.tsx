import { siteConfig } from "@/data/siteConfig";
import { homeFaqsData } from "@/data/content";
import { buildFaqJsonLd } from "@/lib/seo";
import { HeroSection } from "@/components/home/HeroSection";
import { RecognitionSection } from "@/components/home/RecognitionSection";
import { DeliverSection } from "@/components/home/DeliverSection";
import { MilestonesSection } from "@/components/home/MilestonesSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { TechStackSection } from "@/components/home/TechStackSection";
import { EstimateBannerSection } from "@/components/home/EstimateBannerSection";
import { SuccessStoriesSection } from "@/components/home/SuccessStoriesSection";
import { LatestProjectsSection } from "@/components/home/LatestProjectsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CertificationsSection } from "@/components/home/CertificationsSection";
import { JournalSection } from "@/components/home/JournalSection";
import { FaqsSection } from "@/components/home/FaqsSection";

export default function HomePage() {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.svg`,
    foundingDate: "2026-01-29",
    sameAs: siteConfig.socials.map((s) => s.href),
    address: {
      "@type": "PostalAddress",
      streetAddress: "H. No. 150, Peer Bahora, Izzat Nagar",
      addressLocality: "Bareilly",
      addressRegion: "Uttar Pradesh",
      postalCode: "243122",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.contact.emailSales,
      telephone: siteConfig.contact.phone,
      contactType: "sales",
      areaServed: ["IN", "US", "GB", "AE"],
      availableLanguage: ["English", "Hindi"],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
  };

  const faqSchema = buildFaqJsonLd(homeFaqsData);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* H1: Hero */}
      <HeroSection />
      {/* H3: What Do We Deliver? */}
      <DeliverSection />
      {/* H4: Milestone Moments */}
      <MilestonesSection />
      {/* H5: Custom Solutions that Transform Every Industry (12 tabs) */}
      <IndustriesSection />
      {/* H6 & H7: Why Choose Us + About Us Strip */}
      <WhyChooseUsSection />
      {/* H8: Tech Stacks for Development */}
      <TechStackSection />
      {/* H9: Get Your Customized Project Estimate Now! */}
      <EstimateBannerSection />
      {/* H10: Explore Our Success Stories */}
      <SuccessStoriesSection />
      {/* H11: Our Latest Projects */}
      <LatestProjectsSection />
      {/* H12: What Our Clients Have To Share (World Map + Slider) */}
      <TestimonialsSection />
      {/* H13: Registrations & Engineering Standards */}
      <CertificationsSection />
      {/* H14: Journal / Blog */}
      <JournalSection />
      {/* Official Recognition (Startup India, Startup UP, MCA) */}
      <RecognitionSection />
      {/* H15: FAQs */}
      <FaqsSection />
    </>
  );
}
