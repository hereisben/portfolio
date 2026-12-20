import JourneyCardContainer from "@/components/containers/JourneyCardContainer";

export default function Journey() {
  return (
    <section
      id="journey"
      className="scroll-mt-28 bg-black px-6 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-white md:text-5xl">
            My <span className="text-primary">Journey</span>
          </h2>
          <p className="mt-4 text-neutral-300">
            Education and professional experience.
          </p>
        </div>

        <JourneyCardContainer />
      </div>
    </section>
  );
}
