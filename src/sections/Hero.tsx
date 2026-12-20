import Avatar from "@/components/cards/Avatar";
import HeroContainer from "@/components/containers/HeroContainer";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-svh flex items-center bg-black px-6 pt-32 pb-16 md:pt-40"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <HeroContainer />

        <div className="flex justify-center">
          <Avatar />
        </div>
      </div>
    </section>
  );
}
