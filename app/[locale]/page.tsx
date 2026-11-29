import { About } from "@/components/sections/about";
import { Care } from "@/components/sections/care";
import { Categories } from "@/components/sections/categories";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { FeaturedWorks } from "@/components/sections/featured-works";
import { FlashesSection } from "@/components/sections/flashes-section";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { PortraitsSection } from "@/components/sections/portraits-section";
import { StylesSection } from "@/components/sections/styles-section";
import { Testimonials } from "@/components/sections/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedWorks />
      <StylesSection />
      <FlashesSection />
      <PortraitsSection />
      <About />
      <HowItWorks />
      <Testimonials />
      <Care />
      <Faq />
      <Contact />
    </>
  );
}
