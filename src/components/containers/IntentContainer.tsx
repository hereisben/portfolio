export default function IntentContainer() {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-4xl font-bold text-white md:text-5xl">
        About <span className="text-primary">Me</span>
      </h2>

      <p className="text-xl font-semibold text-white">
        Built on Logic, <span className="text-primary">Finish with Care.</span>
      </p>

      <div className="space-y-5 text-base leading-relaxed text-neutral-300">
        <p>
          I&apos;m a Software Engineer focused on full-stack and backend
          development, with a background in Computer Science and Mathematics.
        </p>

        <p>
          I enjoy turning ideas into working software, understanding how
          different parts of a system fit together, and solving practical
          problems.
        </p>

        <p>
          I value engineering ownership, attention to detail, collaboration,
          and continuous learning. My goal is to build useful software while
          continuously growing as an engineer.
        </p>
      </div>
    </div>
  );
}
