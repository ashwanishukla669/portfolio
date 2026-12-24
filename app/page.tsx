import Hero from "./components/AboutMe/Hero";
import { Work } from "./components/Portfolio/Work";
import { Skills } from "./components/Skills/Skills";
import { Experience } from "./components/Experience/Experience";
import { About } from "./components/About/About";
import ContactSection from "./components/Contact/ContactPage";

// The whole portfolio is this one page. The menu scrolls to each section.
export default function Page() {
  return (
    <>
      <Hero />
      <Work />
      <Skills />
      <Experience />
      <About />
      <ContactSection />
    </>
  );
}
