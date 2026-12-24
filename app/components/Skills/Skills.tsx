import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { skillGroups } from "../../data/skills";

export const Skills = () => (
  <Section id="skills" tone="soft">
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-[120px]">
          <h2 className="mb-5 text-[36px] font-extrabold leading-[1.05] tracking-[-0.02em] [word-spacing:0.06em] sm:text-[48px] lg:text-[56px]">
            What I do
          </h2>
          <p className="max-w-[400px] text-lg leading-8 text-muted">
            I take a design from Figma or PSD to a finished website, on the
            platform that suits the business.
          </p>
        </div>
      </div>

      <div className="space-y-5 lg:col-span-7">
        {skillGroups.map((group) => (
          <Reveal key={group.title}>
            <article className="rounded-xl bg-white p-6 sm:p-9">
              <h3 className="mb-3 text-[26px] font-bold leading-tight tracking-tight sm:text-[30px]">
                {group.title}
              </h3>
              <p className="mb-6 text-base leading-7 text-muted">
                {group.description}
              </p>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md bg-soft px-3 py-1.5 text-[15px] font-semibold text-primary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </Section>
);
