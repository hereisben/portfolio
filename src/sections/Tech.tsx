"use client";

import {
  Code,
  Layout,
  Server,
  Database,
  Wrench,
  Cloud,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type TechItem = {
  id: string;
  label: string;
  size: "xl" | "lg" | "md" | "sm";
  tone?: "cyan" | "ice" | "silver" | "sky" | "blue";
  x: number;
  y: number;
};

type Bubble = {
  id: string;
  label: string;
  size: TechItem["size"];
  tone?: TechItem["tone"];
  r: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

function sizeToVw(size: TechItem["size"]) {
  if (size === "xl") return 18;
  if (size === "lg") return 15;
  if (size === "md") return 12;
  return 10;
}

function vwToPx(vw: number) {
  if (typeof window === "undefined") return vw * 10;
  return (vw / 100) * window.innerWidth;
}

function bubbleClass(tone: NonNullable<TechItem["tone"]>) {
  const base =
    "absolute grid text-[6px] min-[376px]:text-lg lg:text-xl place-items-center rounded-full text-center transition-[transform,box-shadow] duration-300 [@media(hover:none)]:transition-none will-change-transform text-neutral-800 overflow-hidden [@media(hover:none)]:shadow-none ";

  if (tone === "cyan")
    return (
      base +
      ` bg-primary/90 shadow-[0_0_80px_rgba(34,211,238,0.4)] hover:shadow-[0_0_80px_rgba(34,211,238,0.6)]`
    );

  if (tone === "ice")
    return (
      base +
      " bg-sky-200/90 hover:shadow-[0_0_50px_rgba(186,230,253,0.6)] shadow-[0_0_50px_rgba(186,230,253,0.3)]"
    );

  if (tone === "silver")
    return (
      base +
      " bg-slate-300/90 shadow-[0_0_60px_rgba(255,255,255,0.4)] hover:shadow-[0_0_60px_rgba(255,255,255,0.8)]"
    );

  if (tone === "sky")
    return (
      base +
      " bg-sky-400/90 shadow-[0_0_40px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(59,130,246,0.6)]"
    );

  return (
    base +
    " bg-blue-400/90 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
  );
}

function hash01(n: number) {
  const x = Math.sin(n) * 10000;
  return x - Math.floor(x);
}

const TECH_GROUPS = [
  {
    label: "Languages",
    icon: Code,
    technologies: ["JavaScript", "TypeScript", "Python", "Java", "SQL"],
  },
  {
    label: "Frontend",
    icon: Layout,
    technologies: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS", "Vite"],
  },
  {
    label: "Backend",
    icon: Server,
    technologies: ["Node.js", "Express", "Flask", "BullMQ"],
  },
  {
    label: "Databases & Caching",
    icon: Database,
    technologies: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    label: "Development Tools",
    icon: Wrench,
    technologies: ["Git", "GitHub", "Docker", "Postman"],
  },
  {
    label: "Cloud & Deployment",
    icon: Cloud,
    technologies: ["AWS S3", "Vercel", "Railway", "Render"],
  },
];

const seed: TechItem[] = [
  // 🔥 CORE
  { id: "ts", label: "TypeScript", size: "xl", tone: "sky", x: 82, y: 20 },
  { id: "react", label: "React", size: "lg", tone: "sky", x: 20, y: 40 },
  { id: "node", label: "Node.js", size: "lg", tone: "sky", x: 30, y: 70 },

  // ⚡ FRONTEND
  { id: "next", label: "Next.js", size: "md", tone: "cyan", x: 40, y: 15 },
  {
    id: "tailwind",
    label: "Tailwind CSS",
    size: "sm",
    tone: "cyan",
    x: 78,
    y: 40,
  },
  {
    id: "javascript",
    label: "JavaScript",
    size: "sm",
    tone: "cyan",
    x: 68,
    y: 45,
  },

  // 🧠 BACKEND
  { id: "express", label: "Express", size: "md", tone: "blue", x: 35, y: 85 },
  {
    id: "postgres",
    label: "PostgreSQL",
    size: "md",
    tone: "blue",
    x: 60,
    y: 25,
  },
  { id: "mongodb", label: "MongoDB", size: "sm", tone: "blue", x: 70, y: 10 },

  // ⚙️ INFRA
  { id: "redis", label: "Redis", size: "md", tone: "silver", x: 55, y: 60 },
  { id: "bullmq", label: "BullMQ", size: "sm", tone: "silver", x: 65, y: 75 },
  { id: "docker", label: "Docker", size: "sm", tone: "silver", x: 50, y: 80 },

  // CLOUD
  { id: "aws", label: "AWS S3", size: "sm", tone: "ice", x: 75, y: 55 },

  // UI / MOTION
  {
    id: "vercel",
    label: "Vercel",
    size: "sm",
    tone: "silver",
    x: 80,
    y: 70,
  },
];

export default function Tech() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bubblesRef = useRef<Bubble[]>([]);
  const rafRef = useRef<number | null>(null);
  const timeRef = useRef(0);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  const bubbleElsRef = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const W = rect.width;
    const H = rect.height;

    const init: Bubble[] = seed.map((t, i) => {
      const diameterPx = vwToPx(sizeToVw(t.size));
      const r = diameterPx / 2;

      const s = i * 999 + t.x * 10 + t.y * 20;
      const rvx = hash01(s) - 0.5;
      const rvy = hash01(s + 123.456) - 0.5;

      return {
        id: t.id,
        label: t.label,
        size: t.size,
        tone: t.tone,
        r,
        x: (t.x / 100) * W,
        y: (t.y / 100) * H,
        vx: rvx * 0.8,
        vy: rvy * 0.8,
      };
    });

    bubblesRef.current = init;
    setBubbles([...init]);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    let last = performance.now();

    let W = el.clientWidth;
    let H = el.clientHeight;

    const ro = new ResizeObserver(() => {
      W = el.clientWidth;
      H = el.clientHeight;

      const pad = 8;
      for (const b of bubblesRef.current) {
        const d = vwToPx(sizeToVw(b.size));
        b.r = d / 2;
        b.x = Math.max(b.r + pad, Math.min(W - b.r - pad, b.x));
        b.y = Math.max(b.r + pad, Math.min(H - b.r - pad, b.y));

        const node = bubbleElsRef.current[b.id];
        if (node) {
          node.style.width = `${b.r * 2}px`;
          node.style.height = `${b.r * 2}px`;
        }
      }
    });

    ro.observe(el);

    const isSmall = typeof window !== "undefined" && window.innerWidth < 768;
    const friction = isSmall ? 0.998 : 0.985;
    const maxSpeed = 10;
    const wanderStrength = 0.45;
    const pad = 8;

    const speedMul = isSmall ? 0.55 : 1.2;
    const wanderMul = isSmall ? 0.55 : 1.25;

    let acc = 0;

    const FIXED_DT = 1 / 60;
    const MAX_CATCHUP = 0.25;

    const step = (now: number) => {
      let dt = (now - last) / 1000;
      last = now;

      dt = Math.min(dt, MAX_CATCHUP);

      acc += dt;

      while (acc >= FIXED_DT) {
        timeRef.current += FIXED_DT;

        for (const b of bubblesRef.current) {
          const seed = timeRef.current * 10 + b.x * 0.01 + b.y * 0.01;
          const n1 = hash01(seed);
          const n2 = hash01(seed + 100);

          const angle = n1 * Math.PI * 2;
          const force = (n2 - 0.5) * wanderStrength * wanderMul;

          b.vx += Math.cos(angle) * force;
          b.vy += Math.sin(angle) * force;

          b.vx *= friction;
          b.vy *= friction;

          const sp = Math.hypot(b.vx, b.vy);
          const maxSp = maxSpeed * speedMul;
          if (sp > maxSp) {
            b.vx = (b.vx / sp) * maxSp;
            b.vy = (b.vy / sp) * maxSp;
          }

          // move
          b.x += b.vx;
          b.y += b.vy;

          // bounce
          if (b.x < b.r + pad) {
            b.x = b.r + pad;
            b.vx *= -0.9;
          }
          if (b.x > W - b.r - pad) {
            b.x = W - b.r - pad;
            b.vx *= -0.9;
          }
          if (b.y < b.r + pad) {
            b.y = b.r + pad;
            b.vy *= -0.9;
          }
          if (b.y > H - b.r - pad) {
            b.y = H - b.r - pad;
            b.vy *= -0.9;
          }
        }

        acc -= FIXED_DT;
      }

      for (const b of bubblesRef.current) {
        const node = bubbleElsRef.current[b.id];
        if (node) {
          node.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`;
        }
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <section id="tech" className="scroll-mt-28 bg-black px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Technical <span className="text-primary">Stack</span>
          </h2>
          <p className="mt-4 text-neutral-300">
            Technologies and tools I&apos;ve worked with across my projects.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {TECH_GROUPS.map((group) => {
            const Icon = group.icon;

            return (
              <article
                key={group.label}
                className="rounded-2xl border border-white/10 bg-[#121212] p-6"
              >
                <div className="mb-5 flex items-center gap-3">
                  <Icon className="text-primary" size={24} />
                  <h3 className="text-lg font-semibold text-white">
                    {group.label}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-neutral-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

      </div>

        <div
          ref={containerRef}
          aria-hidden="true"
          className="relative mt-12 h-[50vh] w-full rounded-3xl motion-reduce:hidden"
        >

          {bubbles.map((b) => {
            const d = b.r * 2;

            return (
              <div
                key={b.id}
                ref={(node) => {
                  bubbleElsRef.current[b.id] = node;
                }}
                className={bubbleClass(
                  (b.tone ?? "blue") as NonNullable<TechItem["tone"]>,
                )}
                style={{
                  width: d,
                  height: d,
                  transform: `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`,
                }}
              >
                <span className="select-none font-semibold ">{b.label}</span>
              </div>
            );
          })}
        </div>
    </section>
  );
}
