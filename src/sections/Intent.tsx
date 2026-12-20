import IntentCard from "@/components/cards/IntentCard";
import IntentContainer from "@/components/containers/IntentContainer";

export default function Intent() {
  return (
    <section
      id="intent"
      className="scroll-mt-28 bg-black px-6 py-16 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <IntentContainer />

        <div className="relative isolate">
          <div className="absolute inset-0 -z-10 bg-primary/10 blur-[80px]" />
          <IntentCard />
        </div>
      </div>
    </section>
  );
}
