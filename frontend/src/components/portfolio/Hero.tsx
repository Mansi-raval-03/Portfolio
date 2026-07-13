import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Github, Play } from "lucide-react";
import { Particles } from "./Particles";
import { useEffect, useState } from "react";

const phrases = ["Mobile Apps", "Digital Experiences", "AI Products", "Cross-Platform Apps"];

function Typer() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const cur = phrases[i % phrases.length];
    const t = setTimeout(() => {
      if (!del) {
        setText(cur.slice(0, text.length + 1));
        if (text.length + 1 === cur.length) setTimeout(() => setDel(true), 1400);
      } else {
        setText(cur.slice(0, text.length - 1));
        if (text.length - 1 === 0) { setDel(false); setI(i + 1); }
      }
    }, del ? 40 : 70);
    return () => clearTimeout(t);
  }, [text, del, i]);
  return (
    <span className="text-gradient">
      {text}
      <span className="inline-block w-[3px] h-[0.9em] align-middle bg-neon-cyan ml-1 animate-blink" />
    </span>
  );
}

const stats = [
  { n: "8+", l: "Projects Shipped" },
  { n: "2", l: "Paid Clients" },
  { n: "24h", l: "Reply Time" },
  { n: "1:1", l: "Founder Focus" },
];

const floatChips = [
  { t: "Flutter", x: "8%", y: "22%", d: 0 },
  { t: "React Native", x: "82%", y: "18%", d: 0.4 },
  { t: "Firebase", x: "12%", y: "72%", d: 0.8 },
  { t: "Node.js", x: "85%", y: "70%", d: 1.2 },
  { t: "TypeScript", x: "50%", y: "10%", d: 1.6 },
];

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <Particles density={80} />

      {/* aurora orbs */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full opacity-30 blur-3xl bg-gradient-aurora animate-aurora pointer-events-none" />
      <div className="absolute top-1/3 -left-32 w-[420px] h-[420px] rounded-full opacity-20 blur-3xl bg-neon-blue pointer-events-none" />
      <div className="absolute bottom-0 -right-32 w-[420px] h-[420px] rounded-full opacity-20 blur-3xl bg-neon-cyan pointer-events-none" />

      {/* floating chips */}
      {floatChips.map((c) => (
        <motion.div
          key={c.t}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, -14, 0] }}
          transition={{ opacity: { delay: 0.6 + c.d * 0.1 }, y: { duration: 4 + c.d, repeat: Infinity, ease: "easeInOut", delay: c.d } }}
          style={{ left: c.x, top: c.y }}
          className="absolute hidden md:block glass rounded-full px-3 py-1.5 text-xs font-mono text-muted-foreground"
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-neon-cyan mr-2 align-middle" />
          {c.t}
        </motion.div>
      ))}

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-muted-foreground mb-8"
        >
          <Sparkles className="size-3.5 text-neon-cyan" />
          Available for freelance — Booking Q3 2026
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.02] tracking-tighter"
        >
          I build powerful
          <br />
          <Typer />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-8 max-w-2xl mx-auto text-base md:text-lg text-muted-foreground"
        >
          Flutter · React Native · Firebase — a fresh freelancer helping
          early-stage founders ship their first mobile product, without
          agency prices.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-medium glow hover:scale-105 transition"
          >
            Hire Me
            <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            <span className="absolute inset-0 rounded-full bg-gradient-primary blur-xl opacity-50 -z-10" />
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 transition"
          >
            <Play className="size-4 text-neon-cyan" />
            View Projects
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 transition"
          >
            <Github className="size-4" />
            GitHub
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto"
        >
          {stats.map((s) => (
            <div key={s.l} className="glass rounded-2xl px-4 py-5">
              <div className="text-3xl md:text-4xl font-display font-bold text-gradient">{s.n}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-mono text-muted-foreground"
      >
        scroll ↓
      </motion.div>
    </section>
  );
}
