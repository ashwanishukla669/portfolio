import { FiArrowRight } from "react-icons/fi";
import { projects } from "../../data/projects";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { ProjectCard } from "./ProjectCard";

// ids from projects.ts shown on the home page
const FEATURED = [1, 3, 2, 5];

export const FeaturedWork = () => (
  <Section id="work">
    <SectionHeader title="Selected work">
      <p>
        Live websites I have worked on, from Shopify stores to React and
        WordPress builds. Select one to open the real site.
      </p>
    </SectionHeader>

    <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-y-16">
      {FEATURED.map((id, index) => {
        const project = projects.find((item) => item.id === id);
        return project ? (
          <Reveal key={id} delay={(index % 2) * 90}>
            <ProjectCard project={project} />
          </Reveal>
        ) : null;
      })}
    </div>

    <ButtonLink href="/portfolio" variant="secondary" className="mt-12 lg:mt-16">
      View all {projects.length} projects
      <FiArrowRight size={19} aria-hidden="true" />
    </ButtonLink>
  </Section>
);
