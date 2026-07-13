import { SectionHeader, Reveal } from "./Section";
import { motion } from "framer-motion";
import { Code2, Smartphone, Database, Palette, Rocket, Zap } from "lucide-react";

const skills = [
  { n: "Flutter", v: 80 },
  { n: "React Native", v: 70 },
  { n: "Firebase", v: 75 },
  { n: "Node.js", v: 65 },
  { n: "TypeScript", v: 70 },
  { n: "UI / UX", v: 72 },
];

const focus = [
  { i: Smartphone, t: "Mobile-first builds" },
  { i: Code2, t: "Clean, readable code" },
  { i: Database, t: "Firebase backends" },
  { i: Palette, t: "Pixel-precise UI" },
  { i: Rocket, t: "Honest timelines" },
  { i: Zap, t: "Fast iterations" },
];

export function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="About"
          title={<>A fresh freelancer with <span className="text-gradient">obsessive craft.</span></>}
          desc="Hi, I'm the developer behind ClickCraze Creations — an early-career mobile developer building real apps for early-stage founders. New to freelancing, serious about quality, and priced honestly."
        />

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Profile card */}
          <Reveal className="lg:col-span-5">
            <div className="glass-strong rounded-3xl p-8 relative overflow-hidden h-full">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-primary opacity-30 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-aurora p-[2px] shrink-0">
                    <div className="w-full h-full rounded-2xl bg-background grid place-items-center font-display text-3xl font-bold text-gradient">
                      C
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xl font-semibold">ClickCraze Creations</div>
                    <div className="text-sm text-muted-foreground">Mobile App Developer · Freelance</div>
                    <div className="mt-1 flex items-center gap-1.5 text-xs">
                      <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_currentColor]" />
                      <span className="text-green-400">Open to first clients</span>
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-muted-foreground leading-relaxed">
                  I'm just starting my freelance journey after a year of building Flutter
                  and React Native apps as personal projects, internships, and small client
                  work. I take fewer projects on purpose — so yours gets daily attention,
                  honest updates, and a developer who genuinely cares.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2">
                  {focus.map((f) => (
                    <div key={f.t} className="flex items-center gap-2 text-sm glass rounded-xl px-3 py-2">
                      <f.i className="size-4 text-neon-cyan shrink-0" />
                      <span className="truncate">{f.t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Skills + timeline */}
          <div className="lg:col-span-7 grid gap-6">
            <Reveal delay={0.1}>
              <div className="glass-strong rounded-3xl p-8">
                <div className="text-sm font-mono uppercase text-muted-foreground tracking-widest mb-6">
                  What I'm comfortable with
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  {skills.map((s, i) => (
                    <div key={s.n}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-medium">{s.n}</span>
                        <span className="text-muted-foreground font-mono">{s.v}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.v}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: i * 0.08, ease: "easeOut" }}
                          className="h-full bg-gradient-neon rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="glass-strong rounded-3xl p-8">
                <div className="text-sm font-mono uppercase text-muted-foreground tracking-widest mb-6">
                  Journey
                </div>
                <ol className="relative border-l border-white/10 pl-6 space-y-6">
                  {[
                    { y: "2024", t: "Picked up Flutter", d: "Built my first cross-platform apps as side projects." },
                    { y: "2025", t: "Internship & client trials", d: "Shipped real features under senior code review." },
                    { y: "2026", t: "Launched ClickCraze Creations", d: "Going fully freelance — looking for honest, friendly first clients." },
                    { y: "Now", t: "Open for projects", d: "Honest starter rates, full-attention effort." },
                  ].map((e, i) => (
                    <li key={i} className="relative">
                      <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-gradient-primary shadow-[0_0_12px_currentColor] text-primary" />
                      <div className="text-xs font-mono text-neon-cyan">{e.y}</div>
                      <div className="font-medium mt-0.5">{e.t}</div>
                      <div className="text-sm text-muted-foreground">{e.d}</div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
