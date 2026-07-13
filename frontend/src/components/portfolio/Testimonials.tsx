import { SectionHeader } from "./Section";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const items = [
  {
    n: "Rahul S.",
    r: "Mentor · Senior iOS Engineer",
    q: "Coachable, asks the right questions, and writes clean Flutter code for someone this early in their journey.",
    c: "from-sky-400 to-cyan-400",
  },
  {
    n: "Vikram T.",
    r: "First paying client · Café owner",
    q: "Honest about what he could and couldn't do. Delivered the QR menu in two weeks and still helps when I have questions.",
    c: "from-blue-500 to-cyan-400",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-32">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Early feedback"
          title={
            <>
              A couple of <span className="text-gradient">honest notes</span> from people I've worked with.
            </>
          }
          desc="I'm just getting started, so I'd rather show you two real quotes than a wall of fake ones. More will come as I ship more work."
        />

        <div className="grid md:grid-cols-2 gap-5 max-w-5xl">
          {items.map((t, i) => (
            <motion.div
              key={t.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-strong rounded-2xl p-8 relative"
            >
              <Quote className="size-6 text-neon-cyan/60 mb-4" />
              <p className="text-base leading-relaxed">"{t.q}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.c} grid place-items-center font-bold text-sm`}>
                  {t.n.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-medium">{t.n}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
