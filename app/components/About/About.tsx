import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { CountUp } from "../ui/CountUp";
import { YEARS_EXPERIENCE } from "../../data/profile";

const stats = [
  {
    value: YEARS_EXPERIENCE,
    label: "Years of Experience",
    note: "Building professional websites and eCommerce solutions since 2013.",
  },
  {
    value: "50+",
    label: "Projects Delivered",
    note: "Developed WordPress, Shopify, and custom frontend websites.",
  },
];

const facts = [
  { label: "Education", value: "Bachelor of Arts (BA), University of Delhi" },
  { label: "Languages", value: "English (Professional), Hindi (Native)" },
];

export const About = () => {
  return (
    <Section id="about" alt>
      <SectionHeader
        label="About Me"
        title="My Journey in"
        accent="Web Development"
      >
        <p>
          Based in Rohini, Delhi, I have {YEARS_EXPERIENCE} years of experience
          in web development, working with WordPress, Shopify and modern
          frontend technologies. My work focuses on building responsive
          websites, customizing web platforms and creating user-friendly
          digital experiences for different business requirements.
        </p>
      </SectionHeader>

      <Reveal className="grid gap-6 md:grid-cols-2">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-line bg-white p-6 shadow-sm"
          >
            <p className="font-heading text-[36px] font-bold leading-none text-primary">
              <CountUp value={stat.value} />
            </p>
            <h3 className="mb-1 mt-3 text-lg font-semibold text-ink">
              {stat.label}
            </h3>
            <p className="text-[15px] leading-6 text-muted">{stat.note}</p>
          </div>
        ))}

        {facts.map((fact) => (
          <div key={fact.label} className="border-l-2 border-primary pl-4">
            <h3 className="mb-1 text-lg font-semibold text-ink">
              {fact.label}
            </h3>
            <p className="text-[15px] leading-6 text-muted">{fact.value}</p>
          </div>
        ))}
      </Reveal>
    </Section>
  );
};
