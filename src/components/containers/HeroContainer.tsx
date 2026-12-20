import { ArrowRight, Mail } from "lucide-react";

export default function HeroContainer() {
  return (
    <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-neutral-300">
        <span className="h-2 w-2 rounded-full bg-primary" />
        Open to Opportunities
      </div>

      <p className="text-xl text-neutral-300">
        Hi, I&apos;m Ben Nguyen.
      </p>

      <h1 className="text-5xl font-bold tracking-tight text-white md:text-7xl">
        Software Engineer
      </h1>

      <p className="text-xl font-semibold text-primary md:text-2xl">
        Full-Stack &amp; Backend Development
      </p>

      <p className="text-lg text-neutral-400">
        From ideas to working software.
      </p>

      <div className="mt-4 flex flex-wrap justify-center gap-4 lg:justify-start">
        <a
          href="#focus"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 font-semibold text-black transition hover:bg-cyan-300"
        >
          View My Work
          <ArrowRight size={20} />
        </a>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 font-semibold text-white transition hover:border-primary"
        >
          Get in Touch
          <Mail size={20} />
        </a>
      </div>
    </div>
  );
}
