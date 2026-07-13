import { SectionHeader } from "./Section";
import { motion } from "framer-motion";

const stack = [
  "Flutter", "Dart", "React Native", "React", "TypeScript",
  "Node.js", "Firebase", "Supabase", "MongoDB", "Figma",
  "Stripe", "OpenAI", "GraphQL", "Tailwind", "Next.js",
];

export function TechStack() {
  return (
    <section id="stack" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Stack"
          title={<>The <span className="text-gradient">tools</span> behind the magic.</>}
          desc="Battle-tested choices for shipping fast without compromising craft."
        />

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Orbit */}
          <div className="relative h-[420px] hidden lg:grid place-items-center">
            <div className="absolute w-64 h-64 rounded-full border border-white/10" />
            <div className="absolute w-96 h-96 rounded-full border border-white/5" />
            <div className="absolute w-[28rem] h-[28rem] rounded-full border border-white/5" />
            <div className="relative w-24 h-24 rounded-3xl bg-gradient-primary grid place-items-center font-display font-bold text-2xl text-primary-foreground glow">
              M
            </div>
            {stack.slice(0, 8).map((s, i) => {
              const angle = (i / 8) * 360;
              return (
                <motion.div
                  key={s}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  style={{ position: "absolute", transform: `rotate(${angle}deg) translateX(180px)` }}
                >
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="glass-strong rounded-xl px-3 py-1.5 text-xs font-mono whitespace-nowrap"
                  >
                    {s}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {stack.map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                whileHover={{ scale: 1.08, y: -3 }}
                className="glass rounded-xl px-4 py-2.5 text-sm font-mono cursor-default hover:bg-gradient-primary hover:text-primary-foreground transition"
              >
                {s}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
