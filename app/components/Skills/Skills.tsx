import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { skillGroups } from "../../data/skills";

export const Skills = () => {
  return (
    <section
      id="skills"
      className="relative scroll-mt-[70px] py-10 sm:py-12 lg:scroll-mt-0 lg:py-14"
    >
      <SectionHeader label="My Toolkit" title="Technical" accent="Skills">
        <p className="max-w-[800px] text-[15px] leading-7 text-gray-200 sm:text-[16px] sm:leading-8">
          The technologies I work with, grouped by area.
        </p>
      </SectionHeader>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal
            key={group.title}
            delay={(index % 3) * 90}
            className="h-full"
          >
            <article className="h-full rounded-2xl border border-gray-800 bg-[#111c29]/50 p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-emerald-500/30 sm:p-6">
              <h3
                className={`${
                  group.note ? "mb-1" : "mb-4"
                } text-[17px] font-semibold leading-6 text-white sm:text-[18px]`}
              >
                {group.title}
              </h3>

              {group.note && (
                <p className="mb-4 text-[13px] leading-5 text-gray-400">
                  {group.note}
                </p>
              )}

              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-gray-700 bg-[#1e293b] px-2.5 py-1.5 text-[13px] font-medium text-gray-200 transition-colors duration-200 hover:border-emerald-500/40 hover:text-white"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
