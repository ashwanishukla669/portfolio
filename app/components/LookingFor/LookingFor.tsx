import { FiArrowRight } from "react-icons/fi";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

const roles = [
  "Sr. Frontend Developer",
  "React.js / Next.js Developer",
  "WordPress & Shopify Developer",
];

export const LookingFor = () => (
  <Section tone="accent">
    <Reveal className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-16">
      <div>
        <h2 className="mb-6 text-[40px] font-bold leading-none tracking-tight sm:text-[56px] lg:text-[68px]">
          I am looking for my next full-time role.
        </h2>
        <ButtonLink href="/contact">
          Get in touch
          <FiArrowRight size={19} aria-hidden="true" />
        </ButtonLink>
      </div>

      <ul className="border-b-2 border-ink">
        {roles.map((role) => (
          <li
            key={role}
            className="border-t-2 border-ink py-5 font-heading text-xl font-bold leading-tight sm:text-2xl"
          >
            {role}
          </li>
        ))}
      </ul>
    </Reveal>
  </Section>
);
