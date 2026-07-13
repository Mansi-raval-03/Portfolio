import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Calendar, Check, Clock, Mail, User } from "lucide-react";
import { Nav } from "@/components/portfolio/Nav";
import { Cursor } from "@/components/portfolio/Cursor";
import { Footer } from "@/components/portfolio/Footer";
import { Particles } from "@/components/portfolio/Particles";
import { AppScreen } from "@/components/portfolio/AppScreen";
import { projectBySlug, projects, type Project } from "@/components/portfolio/projects-data";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }): Project => {
    const p = projectBySlug(params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Case Study · ClickCraze Creations` },
          { name: "description", content: loaderData.tagline },
          { property: "og:title", content: `${loaderData.title} — Case Study` },
          { property: "og:description", content: loaderData.tagline },
          { property: "og:type", content: "article" },
        ]
      : [],
    links: loaderData
      ? [{ rel: "canonical", href: `/work/${loaderData.slug}` }]
      : [],
  }),
  notFoundComponent: NotFound,
  errorComponent: ({ error }) => (
    <div className="min-h-screen grid place-items-center text-center px-6">
      <div>
        <h1 className="text-2xl font-bold">Couldn't load case study</h1>
        <p className="mt-2 text-muted-foreground text-sm">{error.message}</p>
        <Link to="/" className="mt-6 inline-block text-neon-cyan">← Back home</Link>
      </div>
    </div>
  ),
  component: CaseStudy,
});

function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center text-center px-6">
      <div>
        <div className="text-xs font-mono text-neon-cyan">404</div>
        <h1 className="mt-2 text-3xl font-bold">Case study not found</h1>
        <Link to="/" hash="work" className="mt-6 inline-block text-neon-cyan">← See all projects</Link>
      </div>
    </div>
  );
}

function CaseStudy() {
  const p: Project = Route.useLoaderData();
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <main className="relative">
      <Cursor />
      <Nav />

      {/* HERO */}
      <section className={`relative pt-36 pb-20 px-6 overflow-hidden`}>
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-40 pointer-events-none`} />
        <Particles density={50} />

        <div className="relative max-w-5xl mx-auto">
          <Link
            to="/"
            hash="work"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-neon-cyan transition"
          >
            <ArrowLeft className="size-4" /> All work
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-8 flex items-center gap-2 text-xs font-mono uppercase text-neon-cyan"
          >
            <span>{p.cat}</span>
            <span className="w-1 h-1 rounded-full bg-neon-cyan" />
            <span>{p.year}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-3 text-5xl md:text-7xl font-bold tracking-tighter leading-[1.02]"
          >
            {p.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-lg md:text-xl text-muted-foreground max-w-2xl"
          >
            {p.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 grid sm:grid-cols-3 gap-3"
          >
            <Meta i={<User className="size-3.5" />} k="Role" v={p.role} />
            <Meta i={<Clock className="size-3.5" />} k="Duration" v={p.duration} />
            <Meta i={<Calendar className="size-3.5" />} k="Year" v={p.year} />
          </motion.div>
        </div>
      </section>

      {/* PROBLEM */}
      <Section label="Problem" title="The challenge we set out to solve.">
        <p className="text-lg leading-relaxed text-muted-foreground max-w-3xl">{p.problem}</p>
      </Section>

      {/* PROCESS / APPROACH */}
      <Section label="Process" title="How we approached it.">
        <ol className="grid md:grid-cols-2 gap-4 max-w-5xl">
          {p.approach.map((step, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-strong rounded-2xl p-6 flex gap-4"
            >
              <div className="shrink-0 w-9 h-9 rounded-xl bg-gradient-primary grid place-items-center font-mono font-bold text-primary-foreground text-sm">
                {i + 1}
              </div>
              <p className="text-sm leading-relaxed">{step}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-10">
          <div className="text-xs font-mono uppercase text-neon-cyan mb-4">Key features</div>
          <div className="flex flex-wrap gap-2">
            {p.features.map((f) => (
              <span key={f} className="glass rounded-full px-4 py-1.5 text-sm flex items-center gap-2">
                <Check className="size-3 text-neon-cyan" /> {f}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* SCREENSHOTS */}
      <Section label="Screens" title="Inside the product.">
        <div className="grid md:grid-cols-3 gap-5">
          {p.screens.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-strong rounded-3xl overflow-hidden"
            >
              <div className="relative aspect-[9/16] overflow-hidden" style={{ background: "linear-gradient(160deg, #1a1a1a 0%, #2a2a2a 100%)" }}>
                <AppScreen slug={p.slug} index={i} />
              </div>
              <div className="p-5">
                <div className="text-xs font-mono uppercase text-neon-cyan">Screen {i + 1}</div>
                <div className="mt-1 font-semibold">{s.t}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.d}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* RESULTS */}
      <Section label="Results" title="What it shipped into the world.">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {p.results.map((r, i) => (
            <motion.div
              key={r.v}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-strong rounded-2xl p-6"
            >
              <div className="text-3xl md:text-4xl font-display font-bold text-gradient">{r.k}</div>
              <div className="text-xs text-muted-foreground mt-1.5">{r.v}</div>
            </motion.div>
          ))}
        </div>
        <p className="mt-8 text-lg text-muted-foreground max-w-3xl">{p.resultsLine}</p>

        <div className="mt-8 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span key={t} className="text-xs font-mono px-3 py-1.5 rounded-md glass">{t}</span>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="relative px-6 pb-32">
        <div className="max-w-6xl mx-auto relative glass-strong rounded-[2rem] overflow-hidden p-10 md:p-16 text-center">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-aurora opacity-25 blur-3xl animate-aurora" />
          <div className="relative">
            <div className="text-xs font-mono uppercase text-neon-cyan">Got a project like this?</div>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tighter">
              Let's build <span className="text-gradient">yours next.</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Reply within 24 hours. Free 30-min discovery call, no pitch deck required.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-medium glow hover:scale-105 transition"
              >
                Start a project <ArrowUpRight className="size-4" />
              </Link>
              <a href="mailto:mansiraval1811@gmail.com" className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 transition">
                <Mail className="size-4 text-neon-cyan" /> Email me
              </a>
            </div>
          </div>
        </div>

        {/* Next project */}
        <div className="max-w-6xl mx-auto mt-10">
          <Link
            to="/work/$slug"
            params={{ slug: next.slug }}
            className="group block glass rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4 hover:border-neon-cyan/40 transition"
          >
            <div>
              <div className="text-xs font-mono uppercase text-muted-foreground">Next case study</div>
              <div className="text-xl font-semibold mt-1 group-hover:text-gradient transition">
                {next.title}
              </div>
            </div>
            <ArrowUpRight className="size-6 text-neon-cyan group-hover:rotate-45 transition" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Meta({ i, k, v }: { i: React.ReactNode; k: string; v: string }) {
  return (
    <div className="glass rounded-2xl px-5 py-4">
      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
        {i} {k}
      </div>
      <div className="mt-1 font-medium text-sm">{v}</div>
    </div>
  );
}

function Section({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-neon-cyan mb-3">
            <span className="inline-block w-8 h-px bg-neon-cyan/60 align-middle mr-2" />
            {label}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}
