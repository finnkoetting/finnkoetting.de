import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import Projects from "@/components/sections/projects";
import ContactCta from "@/components/sections/contact-cta";

import heroImage from "@/public/Dashboard-Mockup.png";
import heroImageDark from "@/public/Dashboard-Mockup-Dark.png";

export default function Home() {
  return (
    <>
      <Hero imageLight={heroImage} imageDark={heroImageDark} />
      <About />
      <Services />
      <Projects />
      <ContactCta />
    </>
  );
}
