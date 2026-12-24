import { FiDownload } from "react-icons/fi";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { experience } from "../../data/experience";

export const Experience = () => (
  <Section id="experience">
    <SectionHeader title="Where I have worked">
      <p>
        I started as a web designer working in Photoshop, moved into HTML, and
        now work as a senior frontend developer.
      </p>
    </SectionHeader>

    <ol className="space-y-12 lg:space-y-16">
      {experience.map((stage, index) => (
        <li key={stage.period}>
          <Reveal className="grid gap-5 lg:grid-cols-12 lg:gap-8">
            <p className="lg:col-span-4">
              <span
                className={`inline-block rounded-full px-5 py-2 font-heading text-xl font-bold ${
                  index === 0 ? "bg-accent" : "bg-alt"
                }`}
              >
                {stage.period}
              </span>
            </p>

            <div className="space-y-9 lg:col-span-8">
              {stage.jobs.map((job) => (
                <div key={job.company}>
                  <h3 className="text-2xl font-bold leading-tight tracking-tight">
                    {job.company}
                  </h3>
                  <p className="mt-1 text-base font-semibold">{job.role}</p>
                  <p className="mt-2 max-w-[640px] text-base leading-7 text-muted">
                    {job.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </li>
      ))}
    </ol>

    <ButtonLink
      href="/pdf/resume.pdf"
      download="Ashwani_Shukla_Resume.pdf"
      variant="secondary"
      className="mt-12 lg:mt-16"
    >
      <FiDownload size={18} aria-hidden="true" />
      Download full resume
    </ButtonLink>
  </Section>
);
