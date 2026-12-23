import { SectionHeader } from "../ui/SectionHeader";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { FiCheck } from "react-icons/fi";
import { YEARS_EXPERIENCE } from "../../data/profile";
import { skillGroups } from "../../data/skills";

export const Skills = () => {
  return (
    <Section id="skills">
      <SectionHeader label="Expertise" title="My" accent="Skills">
        <p>
          Explore my web development skills and technical expertise in
          frontend development, WordPress, Shopify and modern web technologies.
          With {YEARS_EXPERIENCE} years of experience, I focus on building
          responsive interfaces, customized website layouts and user-friendly
          digital experiences using modern development practices.
        </p>
      </SectionHeader>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <Reveal
            key={group.title}
            delay={(index % 2) * 90}
            className="h-full"
          >
            <article className="flex h-full flex-col rounded-xl border border-line bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-ink">
                {group.title}
              </h3>

              <p className="mb-5 text-[15px] leading-7 text-muted">
                {group.description}
              </p>

              <ul className="mb-5 space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] font-medium leading-6 text-ink"
                  >
                    <FiCheck
                      aria-hidden="true"
                      size={16}
                      className="mt-1 shrink-0 text-primary"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-auto border-t border-line pt-4 text-sm text-muted">
                Expertise:{" "}
                <span className="font-semibold text-ink">
                  {group.expertise}
                </span>
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};
