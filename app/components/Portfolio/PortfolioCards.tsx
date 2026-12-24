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

      <p className="sr-only" aria-live="polite">
        {visible.length} projects
      </p>

      {/* Rows alternate: wide + narrow, then narrow + wide */}
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
        {visible.map((project, index) => (
          <div
            key={project.id}
            className={`anim-fade-up ${
              index % 4 === 0 || index % 4 === 3
                ? "lg:col-span-7"
                : "lg:col-span-5"
            }`}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </>
  );
}
