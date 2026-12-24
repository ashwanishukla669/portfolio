"use client";

import { useState } from "react";
import { projects } from "@/app/data/projects";
import { PortfolioTabs } from "./PortfolioTabs";
import { ProjectCard } from "./ProjectCard";

export default function PortfolioCards() {
  const [activeTab, setActiveTab] = useState("all");

  // Projects keep the order they have in projects.ts
  const visible =
    activeTab === "all"
      ? projects
      : projects.filter((project) => project.category === activeTab);

  return (
    <>
      <PortfolioTabs active={activeTab} setActive={setActiveTab} />

      <h2 className="sr-only" aria-live="polite">
        {visible.length} projects
      </h2>

      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-y-20">
        {visible.map((project) => (
          <div key={project.id} className="anim-fade-up">
            <ProjectCard project={project} detailed />
          </div>
        ))}
      </div>
    </>
  );
}
