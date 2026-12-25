import Image from "next/image";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { YEARS_EXPERIENCE } from "../../data/profile";

const facts = [
  { label: "Education", value: "Bachelor of Arts (BA), University of Delhi" },
  { label: "Languages", value: "English (Professional), Hindi (Native)" },
];

export const About = () => (
  <Section id="about">
    <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl lg:col-span-6 lg:aspect-square">
        <Image
          src="/profile-photo.webp"
          alt="Ashwani Shukla at a desk"
          fill
          sizes="(max-width: 1023px) 100vw, 600px"
          className="object-cover object-[48%_center]"
        />
      </div>

      <div className="lg:col-span-6">
        <h2 className="mb-6 text-[36px] font-extrabold leading-[1.05] tracking-[-0.02em] [word-spacing:0.06em] sm:text-[48px] lg:text-[56px]">
          Building for the web since 2013
        </h2>
        <p className="mb-8 max-w-[560px] text-lg leading-8 text-muted">
          I am based in Rohini, Delhi, and have {YEARS_EXPERIENCE} years of
          experience with WordPress, Shopify and modern frontend technologies.
          I focus on responsive websites, customised platforms and pages that
          people find easy to use.
        </p>
        <dl className="grid gap-6 sm:grid-cols-2">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="mb-1 font-semibold text-primary">{fact.label}</dt>
              <dd className="leading-7 text-muted">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  </Section>
);
