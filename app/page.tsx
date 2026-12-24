import Hero from "./components/AboutMe/Hero";
import { FeaturedWork } from "./components/Portfolio/FeaturedWork";
import { Skills } from "./components/Skills/Skills";
import { Experience } from "./components/Experience/Experience";
import { About } from "./components/About/About";
import { LookingFor } from "./components/LookingFor/LookingFor";

export default function Page() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <Skills />
      <Experience />
      <About />
      <LookingFor />
    </>
  );
}
