import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { skillGroups } from "../../data/skills";

export const Skills = () => (
  <Section id="skills" tone="soft">
    <SectionHeader title="What I do">
      <p>
        I take a design from Figma or PSD to a finished website, on the
        platform that suits the business.
      </p>
    </SectionHeader>

    <div className="border-b border-ink">
      {skillGroups.map((group) => (
        <Reveal key={group.title}>
          <article className="grid gap-4 border-t border-ink py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
            <h3 className="text-[26px] font-bold leading-tight tracking-tight lg:col-span-4 lg:text-[30px]">
              {group.title}
            </h3>
            <p className="text-base leading-7 text-muted lg:col-span-5">
              {group.description}
            </p>
            <ul className="space-y-1.5 text-base font-semibold leading-6 lg:col-span-3">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </div>
  </Section>
);
