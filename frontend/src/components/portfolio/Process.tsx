import { SectionHeader } from "./Section";
import { motion } from "framer-motion";
import { Search, ClipboardList, Palette, Code2, Bug, Rocket, LifeBuoy } from "lucide-react";

const steps = [
  { i: Search, t: "Discovery", d: "We unpack the problem, users, and outcomes." },
  { i: ClipboardList, t: "Planning", d: "Scope, milestones, tech, and a clear roadmap." },
  { i: Palette, t: "UI / UX", d: "Wireframes → high-fidelity, with motion specs." },
  { i: Code2, t: "Development", d: "Weekly builds, transparent Github + Linear." },
  { i: Bug, t: "Testing", d: "Device matrix, automated + real-world QA." },
  { i: Rocket, t: "Deployment", d: "Store submission, analytics, observability." },
  { i: LifeBuoy, t: "Support", d: "Iteration, monitoring, growth experiments." },
];

export function Process() {
  return (
    <section id="process" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Process"
          title={<>How a great app <span className="text-gradient">actually ships.</span></>}
          desc="A simple 7-step framework so you always know what's happening — no jargon, no surprises."
        />

        <div className="relative">
          <div className="hidden md:block absolute top-7 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="grid md:grid-cols-7 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative"
              >
                <div className="relative w-14 h-14 mx-auto rounded-2xl bg-gradient-primary p-[1.5px] glow">
                  <div className="w-full h-full rounded-2xl bg-background grid place-items-center">
                    <s.i className="size-5 text-neon-cyan" />
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <div className="text-[10px] font-mono uppercase text-neon-cyan">0{i + 1}</div>
                  <div className="font-semibold mt-1">{s.t}</div>
                  <div className="text-xs text-muted-foreground mt-1.5">{s.d}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
