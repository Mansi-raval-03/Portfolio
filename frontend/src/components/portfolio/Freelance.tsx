import { Reveal } from "./Section";
import { Check, Calendar, Mail, FileLock2, Zap, Clock, HeartHandshake, MessageCircle } from "lucide-react";

const perks = [
  { i: HeartHandshake, t: "Honest starter rates", d: "Fair pricing while I build my client list." },
  { i: Zap, t: "Daily progress demos", d: "You see real builds, not status updates." },
  { i: MessageCircle, t: "Direct communication", d: "Email — no account managers." },
  { i: FileLock2, t: "Free revisions in scope", d: "We get it right before we call it done." },
  { i: Clock, t: "Free 30-min consult", d: "Zero-risk discovery call to scope your idea." },
  { i: Check, t: "Money-back promise", d: "Not happy in week 1? Full refund, no drama." },
];

const tiers = [
  { n: "Starter", p: "$299", s: "fixed price", b: ["1-week build", "Single-screen MVP / landing app", "1 platform", "Source code"], hot: false },
  { n: "Mini MVP", p: "$899", s: "fixed price", b: ["3–4 week build", "Up to 5 screens", "Firebase backend", "Play / App Store help"], hot: true },
  { n: "Hourly", p: "$15/hr", s: "ongoing", b: ["Bug fixes", "Small features", "Weekly invoices", "Cancel anytime"], hot: false },
];

export function Freelance() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="relative glass-strong rounded-[2rem] overflow-hidden p-10 md:p-16">
            <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-gradient-aurora opacity-20 blur-3xl animate-aurora" />
            <div className="relative grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-neon-cyan mb-4">
                  Freelance — taking my first clients
                </div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter leading-[1.05]">
                  Clean code,
                  <br />
                  <span className="text-gradient">fair, honest</span> price.
                </h2>
                <p className="mt-5 text-muted-foreground md:text-lg max-w-md">
                  I'm taking on my first 5 freelance clients at honest
                  starter rates — in exchange for the chance to grow
                  alongside your product.
                </p>
                <div className="mt-8 grid sm:grid-cols-2 gap-3">
                  {perks.map((p) => (
                    <div key={p.t} className="flex items-start gap-3 glass rounded-xl p-3">
                      <div className="w-9 h-9 rounded-lg bg-gradient-primary grid place-items-center shrink-0">
                        <p.i className="size-4 text-primary-foreground" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">{p.t}</div>
                        <div className="text-xs text-muted-foreground">{p.d}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-primary text-primary-foreground text-sm font-medium glow">
                    <Calendar className="size-4" /> Book a free call
                  </a>
                  <a
                    href="https://outlook.office.com/mail/deeplink/compose?to=mansiraval1811@gmail.com&subject=Project%20inquiry"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-sm"
                  >
                    <Mail className="size-4" /> Email
                  </a>
                </div>
              </div>

              <div className="grid gap-3">
                {tiers.map((t) => (
                  <div
                    key={t.n}
                    className={`relative glass-strong rounded-2xl p-6 ${t.hot ? "border-neon-cyan/50" : ""}`}
                  >
                    {t.hot && (
                      <div className="absolute -top-2 right-5 text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-gradient-primary text-primary-foreground">
                        Most picked
                      </div>
                    )}
                    <div className="flex items-baseline justify-between">
                      <div>
                        <div className="text-xs text-muted-foreground">{t.s}</div>
                        <div className="text-2xl font-bold text-gradient">{t.p}</div>
                      </div>
                      <div className="font-semibold">{t.n}</div>
                    </div>
                    <ul className="mt-4 grid grid-cols-2 gap-1.5 text-xs">
                      {t.b.map((x) => (
                        <li key={x} className="flex items-center gap-1.5 text-muted-foreground">
                          <Check className="size-3 text-neon-cyan" /> {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
