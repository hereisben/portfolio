import ProjectGrid from "@/components/cards/ProjectGrid";
import { FEATURED_PROJECTS } from "@/config/featured-projects";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Focus() {
  return (
    <section
      id="focus"
      className="scroll-mt-28 bg-black px-6 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="mt-4 text-neutral-300">
            Selected software projects across application development,
            backend systems, and product engineering.
          </p>
        </div>

        <ProjectGrid projects={FEATURED_PROJECTS} />

        <div className="mt-10 flex justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 font-semibold text-white transition hover:border-primary hover:text-primary"
          >
            View All Projects <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
