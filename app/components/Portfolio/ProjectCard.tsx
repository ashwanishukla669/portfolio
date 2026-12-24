import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import type { Project } from "../../data/projects";

// The whole card opens the live website.
export const ProjectCard = ({ project }: { project: Project }) => (
  <a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="group block rounded-xl"
  >
    <div className="relative aspect-[5/4] overflow-hidden rounded-xl border border-line bg-soft lg:aspect-auto lg:h-[440px]">
      <Image
        src={project.image}
        alt={`${project.title} website`}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 700px"
        className="shot"
      />
    </div>

    <h3 className="mt-5 flex items-start justify-between gap-4 text-2xl font-bold leading-tight tracking-tight">
      <span className="decoration-accent decoration-[3px] underline-offset-4 group-hover:underline">
        {project.title}
      </span>
      <FiArrowUpRight size={26} aria-hidden="true" className="shrink-0" />
      <span className="sr-only">(opens in a new tab)</span>
    </h3>
    <p className="mt-1.5 text-base font-semibold text-primary">
      {project.technologies.join(", ")}
    </p>
    <p className="mt-2 max-w-[600px] text-base leading-7 text-muted">
      {project.description}
    </p>
  </a>
);
