import ProjectGrid from "@/components/cards/ProjectGrid";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import { ALL_PROJECTS } from "@/config/featured-projects";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-black">
      <NavBar />

      <main className="mx-auto max-w-6xl px-6 pb-20 pt-40">
        <Link
          href="/#focus"
          className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-300 hover:text-primary"
        >
          <ArrowLeft size={18} /> Back to Portfolio
        </Link>

        <h1 className="text-5xl font-bold text-white md:text-6xl">
          All <span className="text-primary">Projects</span>
        </h1>

        <p className="mb-10 mt-5 text-neutral-300">
          Personal, academic, collaborative, and internship projects.
        </p>

        <ProjectGrid projects={ALL_PROJECTS} />
      </main>

      <Footer />
    </div>
  );
}
