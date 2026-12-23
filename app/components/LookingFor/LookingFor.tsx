import { FiArrowRight, FiCheck, FiMapPin } from "react-icons/fi";
import { LOCATION, YEARS_EXPERIENCE } from "../../data/profile";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";

const roles = [
  "Sr. Frontend Developer",
  "React.js / Next.js Developer",
  "WordPress & Shopify Developer",
];

export const LookingFor = () => {
  return (
    <Section>
      <div className="grid gap-x-16 lg:grid-cols-2 lg:items-center">
        <SectionHeader
          label="Currently Looking"
          title="Looking for My"
          accent="Next Role"
        >
          <p>
            I&apos;m currently looking for a full-time job where I can put my{" "}
            {YEARS_EXPERIENCE} years of web development experience to use.
          </p>
        </SectionHeader>

        <Reveal className="rounded-xl border border-line bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-ink">
            I&apos;m open to roles such as
          </h3>

          <ul className="mb-5 space-y-3">
            {roles.map((role) => (
              <li
                key={role}
                className="flex items-center gap-3 text-base font-medium text-ink"
              >
                <FiCheck
                  aria-hidden="true"
                  size={18}
                  className="shrink-0 text-primary"
                />
                {role}
              </li>
            ))}
          </ul>

          <p className="mb-6 flex items-center gap-2 text-sm text-muted">
            <FiMapPin aria-hidden="true" size={16} />
            Based in {LOCATION}
          </p>

          <ButtonLink href="/contact" className="w-full sm:w-auto">
            Get in Touch
            <FiArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
        </Reveal>
      </div>
    </Section>
  );
};
