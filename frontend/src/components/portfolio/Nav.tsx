import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.div
        style={{ width }}
        className="fixed top-0 left-0 z-[60] h-[2px] bg-gradient-neon origin-left"
      />
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(96%,1100px)]"
      >
        <div className="glass-strong rounded-full px-5 py-3 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 group">
            <span className="relative grid place-items-center w-8 h-8 rounded-lg bg-gradient-primary">
              <span className="font-display font-bold text-sm text-primary-foreground">C</span>
              <span className="absolute inset-0 rounded-lg bg-gradient-primary blur-md opacity-60 -z-10 group-hover:opacity-100 transition" />
            </span>
            <span className="font-display font-semibold tracking-tight">
              Click<span className="text-gradient">Craze</span>
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-white/5 transition"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-primary text-primary-foreground text-sm font-medium hover:scale-105 transition glow"
            >
              Hire Me
            </a>
          </div>
          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/5"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          </div>
        </div>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-2 glass-strong rounded-2xl p-4 flex flex-col gap-1"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2 text-sm rounded-lg hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 text-center px-4 py-2 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-medium"
            >
              Hire Me
            </a>
          </motion.div>
        )}
      </motion.header>
    </>
  );
}
