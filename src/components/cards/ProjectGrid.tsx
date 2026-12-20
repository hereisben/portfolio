import type { PortfolioProject } from "@/config/featured-projects";
import {
  ArrowUpRight,
  Briefcase,
  Code,
  Cpu,
  Database,
  Gamepad2,
  Globe,
  Notebook,
  Building,
  Network,
} from "lucide-react";

const icons = {
  "Dev Automation Platform": Cpu,
  "Social Media DBMS": Database,
  BenNotes: Notebook,
  "Procedural Jersey Generator": Code,
  "Job Application Tracker": Briefcase,
  "Professional Portfolio": Globe,
  "IDX Property Search": Building,
  "Bouncy Quest": Gamepad2,
  "The Network Self": Network,
  "Messi's Career Journey": Globe,
};

export default function ProjectGrid({
  projects,
}: {
  projects: PortfolioProject[];
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => {
        const Icon = icons[project.name as keyof typeof icons] ?? Code;

        return (
          <article
            key={project.name}
            className="group flex flex-col rounded-2xl border border-white/10 bg-[#121212] p-6 transition hover:border-primary/50"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary">
                <Icon size={26} />
              </div>
              <span className="text-right text-xs text-neutral-400">
                {project.type}
              </span>
            </div>

            <h3 className="text-xl font-bold text-white">
              {project.name}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-300">
              {project.description}
            </p>

            <div className="my-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View demo of ${project.name}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/10 px-3 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-black focus-visible:outline-2 focus-visible:outline-primary"
                >
                  View Demo <ArrowUpRight size={16} />
                </a>
              )}

              {project.source && (
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View source code of ${project.name}`}
                  className="inline-flex items-center gap-2 rounded-lg py-2 text-sm font-semibold text-neutral-300 transition hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                >
                  View Source <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
