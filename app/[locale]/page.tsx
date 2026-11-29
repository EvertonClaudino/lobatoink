import { About } from "@/components/sections/about";
import { Care } from "@/components/sections/care";
import { Categories } from "@/components/sections/categories";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { FeaturedWorks } from "@/components/sections/featured-works";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Testimonials } from "@/components/sections/testimonials";
import { WhatIDo } from "@/components/sections/what-i-do";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedWorks />
      <WhatIDo />
      <About />
      <HowItWorks />
      <Testimonials />
      <Care />
      <Faq />
      <Contact />
    </>
  );
}
