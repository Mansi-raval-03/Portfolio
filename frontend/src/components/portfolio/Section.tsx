import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function SectionHeader({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: ReactNode;
  desc?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl mb-14"
    >
      <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neon-cyan mb-4">
        <span className="w-8 h-px bg-neon-cyan/60" />
        {eyebrow}
      </div>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">{title}</h2>
      {desc && <p className="mt-5 text-muted-foreground md:text-lg">{desc}</p>}
    </motion.div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
