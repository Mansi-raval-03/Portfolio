import { SectionHeader } from "./Section";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { projects } from "./projects-data";

const cats = ["All", "Mobile", "AI", "E-Commerce", "Booking"] as const;

export function Projects() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const list = projects.filter((p) => cat === "All" || p.cat === cat);

  return (
    <section id="work" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Selected work"
          title={<>Personal projects & <span className="text-gradient">first builds.</span></>}
          desc="A mix of bootcamp capstones, personal apps, and small client jobs. Tap any card for the full case study — including what I learned."
        />


        <div className="flex flex-wrap gap-2 mb-10">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-1.5 rounded-full text-sm transition ${
                cat === c
                  ? "bg-gradient-primary text-primary-foreground glow"
                  : "glass hover:bg-white/10 text-muted-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
              >
                <Link
                  to="/work/$slug"
                  params={{ slug: p.slug }}
                  className="group block text-left relative overflow-hidden rounded-3xl glass-strong hover:border-neon-cyan/40 transition"
                >
                  <div className={`relative h-48 bg-gradient-to-br ${p.gradient} overflow-hidden`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.3),transparent_50%)]" />
                    <div className="absolute inset-0 grid-bg opacity-40" />
                    <div className="absolute inset-0 grid place-items-center">
                      <div className="text-7xl font-display font-bold text-white/30 group-hover:text-white/60 transition">
                        {p.title.charAt(0)}
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 glass rounded-full px-3 py-1 text-[10px] font-mono uppercase">
                      {p.cat}
                    </div>
                    <div className="absolute top-3 right-3 glass rounded-full px-3 py-1 text-[10px] font-mono">
                      {p.year}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                      <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-neon-cyan group-hover:rotate-45 transition" />
                    </div>
                    <p className="mt-1.5 text-sm text-muted-foreground">{p.tagline}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tech.slice(0, 4).map((t) => (
                        <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 text-xs font-mono text-neon-cyan opacity-0 group-hover:opacity-100 transition">
                      Read case study →
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
