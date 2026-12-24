import { FiDownload } from "react-icons/fi";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { experience } from "../../data/experience";

// The first entry in experience.ts is the current job; it gets the large panel.
const [current, ...earlier] = experience;

export const Experience = () => (
  <Section id="experience" tone="ink">
    <SectionHeader title="Where I have worked">
      <p>
        I started as a web designer working in Photoshop, moved into HTML, and
        now work as a senior frontend developer.
      </p>
    </SectionHeader>

    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <Reveal className="self-start lg:sticky lg:top-[120px] lg:col-span-5">
        <div className="rounded-xl bg-accent p-7 text-ink sm:p-9">
          <p className="mb-12 text-lg font-semibold lg:mb-24">
            {current.period}
          </p>
          {current.jobs.map((job) => (
            <div key={job.company}>
              <h3 className="text-[32px] font-extrabold leading-[1.05] tracking-tight sm:text-[40px]">
                {job.company}
              </h3>
              <p className="mt-3 text-lg font-semibold">{job.role}</p>
              <p className="mt-3 text-base leading-7">{job.description}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="space-y-12 lg:col-span-7">
        {earlier.map((stage) => (
          <Reveal key={stage.period}>
            <p className="mb-5 text-lg font-semibold text-accent">
              {stage.period}
            </p>
            <div className="space-y-8">
              {stage.jobs.map((job) => (
                <div key={job.company}>
                  <h3 className="text-2xl font-bold leading-tight tracking-tight">
                    {job.company}
                  </h3>
                  <p className="mt-1 text-base font-semibold">{job.role}</p>
                  <p className="mt-2 max-w-[640px] text-base leading-7 text-white/75">
                    {job.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        ))}

        <ButtonLink
          href="/pdf/resume.pdf"
          download="Ashwani_Shukla_Resume.pdf"
          variant="accent"
        >
          <FiDownload size={18} aria-hidden="true" />
          Download full resume
        </ButtonLink>
      </div>
    </div>
  </Section>
);
