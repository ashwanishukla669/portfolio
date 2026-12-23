import { FiDownload } from "react-icons/fi";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { YEARS_EXPERIENCE } from "../../data/profile";
import { experience } from "../../data/experience";

export const Experience = () => {
  return (
    <Section id="experience" alt>
      <SectionHeader label="Career" title="Professional" accent="Experience">
        <p>
          A journey of {YEARS_EXPERIENCE} years in web design and development.
          Over the years, I have worked on different website development
          projects, from WordPress websites and Shopify stores to WooCommerce
          solutions and responsive frontend development.
        </p>
      </SectionHeader>

      <ol className="space-y-8">
        {experience.map((stage) => (
          <li key={stage.period}>
            <Reveal className="grid gap-3 md:grid-cols-[180px_1fr] md:gap-6">
              <p className="font-heading text-lg font-semibold text-primary md:pt-6">
                {stage.period}
              </p>

              <div className="divide-y divide-line rounded-xl border border-line bg-white px-6 shadow-sm">
                {stage.jobs.map((job) => (
                  <div key={job.company} className="py-6">
                    <h3 className="text-lg font-semibold leading-7 text-ink">
                      {job.role}
                    </h3>
                    <p className="mb-2 text-[15px] font-medium text-ink">
                      {job.company}
                    </p>
                    <p className="max-w-[760px] text-[15px] leading-7 text-muted">
                      {job.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-8 md:pl-[204px]">
        <ButtonLink
          href="/pdf/resume.pdf"
          download="Ashwani_Shukla_Resume.pdf"
          variant="secondary"
          className="w-full sm:w-auto"
        >
          <FiDownload size={18} aria-hidden="true" />
          Download Full Resume
        </ButtonLink>
      </Reveal>
    </Section>
  );
};
