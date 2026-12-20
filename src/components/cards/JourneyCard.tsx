import { Calendar } from "lucide-react";

export default function JourneyCard({
  timeRange,
  label,
  subLabel,
  desc,
}: {
  timeRange: string;
  label: string;
  subLabel: string;
  desc: string;
}) {
  return (
    <article className="rounded-2xl border border-white/10 bg-[#121212] p-6 transition-colors hover:border-primary/30 md:p-8">
      <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
        <Calendar size={17} />
        {timeRange}
      </span>

      <h3 className="mt-3 text-xl font-bold text-white md:text-2xl">
        {label}
      </h3>

      {subLabel && (
        <p className="mt-1 font-medium text-neutral-300">
          {subLabel}
        </p>
      )}

      <p className="mt-4 leading-relaxed text-neutral-300">
        {desc}
      </p>
    </article>
  );
}
