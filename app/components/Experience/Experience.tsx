import { FiArrowUpRight } from "react-icons/fi";
import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { experience } from "../../data/experience";

export const Experience = () => {
  return (
    <section
      id="experience"
      className="relative scroll-mt-[70px] py-10 sm:py-12 lg:scroll-mt-0 lg:py-14"
    >
      <SectionHeader label="Career" title="Professional" accent="Experience" />

      <ol className="max-w-[900px] space-y-10 border-l border-gray-800 pl-6 sm:pl-8">
        {experience.map((job, index) => (
          <li key={`${job.role}-${job.period}`}>
            <Reveal className="relative">
              {/* Timeline dot: filled for the current role */}
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-emerald-400 sm:-left-[39px] ${
                  index === 0 ? "bg-emerald-400" : "bg-[#111821]"
                }`}
              />

              <p className="mb-1 text-sm font-semibold text-emerald-400">
                {job.period}
                {job.location ? ` · ${job.location}` : ""}
              </p>

              <h3 className="text-[17px] font-semibold leading-6 text-white sm:text-[18px]">
                {job.role}
              </h3>

              <p className="mb-4 mt-1 text-[15px] leading-7 text-gray-300">
                {job.companies.join("  ·  ")}
              </p>

              <ul className="list-disc space-y-2 pl-5 text-[15px] leading-7 text-gray-200 marker:text-emerald-400">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-6">
        <a
          href="/pdf/resume.pdf"
          download="Ashwani_Shukla_Resume.pdf"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-emerald-400 transition-colors duration-200 hover:text-emerald-300"
        >
          Download Full Resume
          <FiArrowUpRight size={17} />
        </a>
      </Reveal>
    </section>
  );
};
