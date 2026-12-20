import {
  CheckCircle,
  Target,
  Users,
  TrendingUp,
} from "lucide-react";

import KeyBadge from "../badges/KeyBadge";

export default function IntentCard() {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#121212] p-6 shadow-2xl md:p-8">
      <div className="mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
        <div className="h-3 w-3 rounded-full bg-slate-400" />
        <div className="h-3 w-3 rounded-full bg-sky-400" />
        <div className="h-3 w-3 rounded-full bg-primary" />

        <span className="ml-3 text-sm text-neutral-400">
          Engineering Values
        </span>
      </div>

      <div className="space-y-4">
        <KeyBadge
          classNames="bg-primary/5"
          icon={<CheckCircle />}
          iconClassNames="bg-primary/10 text-primary"
          label="Ownership"
          subLabel="Taking responsibility for what I build."
        />

        <KeyBadge
          classNames="bg-primary/5"
          icon={<Target />}
          iconClassNames="bg-primary/10 text-primary"
          label="Problem Solving"
          subLabel="Understanding problems before implementing solutions."
        />

        <KeyBadge
          classNames="bg-primary/5"
          icon={<Users />}
          iconClassNames="bg-primary/10 text-primary"
          label="Collaboration"
          subLabel="Building better software through teamwork and feedback."
        />

        <KeyBadge
          classNames="bg-primary/5"
          icon={<TrendingUp />}
          iconClassNames="bg-primary/10 text-primary"
          label="Continuous Learning"
          subLabel="Strengthening my skills through practical experience."
        />
      </div>
    </div>
  );
}
