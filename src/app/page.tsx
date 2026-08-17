import {
  AsuoSection,
  HeroSection,
  ProductionSection,
  ProjectsSection,
  ServicesSection,
  SolutionsSection,
} from "@/components/marketing-sections";
import { ContactSection, SiteFooter, SiteHeader } from "@/components/site-chrome";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ООО «ПИКОЛАБ»",
  email: "rnd@pico-lab.ru",
  telephone: "+7 912 723-57-01",
  address: {
    "@type": "PostalAddress",
    postalCode: "610000",
    addressLocality: "Киров",
    streetAddress: "ул. Свободы, д. 69",
    addressCountry: "RU",
  },
} as const;

const organizationSchemaJson = JSON.stringify(organizationSchema).replace(/</g, "\\u003c");

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationSchemaJson }} />
      <SiteHeader />
      <main>
        <HeroSection />
        <SolutionsSection />
        <AsuoSection />
        <ServicesSection />
        <ProductionSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
