import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import type { Project } from "../../data/projects";

type Props = {
  project: Project;
  /** Also show the project description (Projects page). */
  detailed?: boolean;
};

// The whole card opens the live website.
export const ProjectCard = ({ project, detailed = false }: Props) => (
  <a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="group block rounded-2xl"
  >
    <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-line bg-alt">
      <Image
        src={project.image}
        alt={`${project.title} website`}
        fill
        sizes="(max-width: 767px) 100vw, 600px"
        className="shot"
      />
    </div>

    <div className="mt-5 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <h3 className="text-2xl font-bold leading-tight tracking-tight">
          {project.title}
        </h3>
        <p className="mt-1.5 text-[15px] text-muted">
          {project.technologies.join(", ")}
        </p>
      </div>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors duration-200 group-hover:bg-accent group-hover:text-ink">
        <FiArrowUpRight size={22} aria-hidden="true" />
        <span className="sr-only">Opens the live website in a new tab</span>
      </span>
    </div>

    {detailed && (
      <p className="mt-3 max-w-[560px] text-base leading-7 text-muted">
        {project.description}
      </p>
    )}
  </a>
);
