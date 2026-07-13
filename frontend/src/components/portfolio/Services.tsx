import { SectionHeader } from "./Section";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import {
  Smartphone, Layers, Apple, Palette, Database,
  Webhook, LayoutDashboard, BrainCircuit
} from "lucide-react";

const services = [
  { i: Smartphone, t: "Flutter App Development", d: "Single codebase, native performance, beautiful UI." },
  { i: Layers, t: "React Native Development", d: "Cross-platform apps that feel truly native." },
  { i: Apple, t: "Android & iOS Apps", d: "Platform-aware design, full store submission." },
  { i: Palette, t: "UI / UX Design", d: "Design systems, prototypes, motion specs." },
  { i: Database, t: "Firebase Backend", d: "Auth, Firestore, functions, push notifications." },
  { i: Webhook, t: "API Integration", d: "Stripe, Twilio, Google, custom REST/GraphQL." },
  { i: LayoutDashboard, t: "Admin Panels", d: "Custom dashboards with role-based access." },
  { i: BrainCircuit, t: "AI Integrated Apps", d: "LLM-powered features, RAG, vision, voice." },
];

function TiltCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useTransform(y, [-50, 50], [8, -8]);
  const ry = useTransform(x, [-50, 50], [-8, 8]);

  const move = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set(e.clientX - r.left - r.width / 2);
    y.set(e.clientY - r.top - r.height / 2);
  };
  const leave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className="relative group"
    >
      {children}
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Services"
          title={<>What I can build for <span className="text-gradient">your startup.</span></>}
          desc="Mobile apps, Firebase backends, and UI implementation. Small scope, done well."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            >
              <TiltCard>
                <div className="relative h-full glass-strong rounded-3xl p-7 overflow-hidden transition group-hover:border-neon-cyan/40">
                  <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-30 blur-3xl transition duration-500" />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-2xl glass grid place-items-center mb-5 group-hover:bg-gradient-primary transition">
                      <s.i className="size-5 text-neon-cyan group-hover:text-primary-foreground transition" />
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight">{s.t}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
                    <div className="mt-6 text-xs font-mono uppercase text-muted-foreground/60 group-hover:text-neon-cyan transition">
                      0{i + 1} →
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
