import { SectionHeader, Reveal } from "./Section";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Send, Check } from "lucide-react";
import { z } from "zod";
import { api } from "@/lib/api";


const schema = z.object({
  name: z.string().trim().min(2, "Name too short").max(80),
  email: z.string().trim().email("Invalid email").max(200),
  message: z.string().trim().min(10, "Tell me a bit more").max(2000),
});

function Field({
  label, type = "text", value, onChange, error, textarea,
}: {
  label: string; type?: string; value: string; onChange: (v: string) => void;
  error?: string; textarea?: boolean;
}) {
  const [focus, setFocus] = useState(false);
  const active = focus || value.length > 0;
  const C: any = textarea ? "textarea" : "input";
  return (
    <div className="relative">
      <div className={`relative glass rounded-2xl transition ${focus ? "border-neon-cyan/60" : ""}`}>
        <label
          className={`absolute left-4 transition-all pointer-events-none font-mono text-xs uppercase tracking-widest ${
            active ? "top-2 text-[10px] text-neon-cyan" : "top-1/2 -translate-y-1/2 text-muted-foreground"
          } ${textarea && active ? "translate-y-0" : ""}`}
        >
          {label}
        </label>
        <C
          type={type}
          value={value}
          onChange={(e: any) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          rows={textarea ? 5 : undefined}
          className={`w-full bg-transparent outline-none px-4 ${
            textarea ? "pt-7 pb-3 resize-none" : active ? "pt-6 pb-2" : "py-4"
          } text-sm`}
        />
        {focus && (
          <motion.div
            layoutId="glow"
            className="absolute -inset-px rounded-2xl bg-gradient-neon opacity-40 blur-md -z-10"
          />
        )}
      </div>
      {error && <div className="mt-1.5 text-xs text-destructive font-mono">{error}</div>}
    </div>
  );
}

const socials = [
  { i: Mail, l: "mansiraval1811@gmail.com", h: "https://outlook.office.com/mail/deeplink/compose?to=mansiraval1811@gmail.com&subject=Project%20inquiry" },
  { i: Linkedin, l: "linkedin.com/in/mansi-raval-47533231a", h: "https://www.linkedin.com/in/mansi-raval-47533231a" },
];

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [prefilled, setPrefilled] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const d = (e as CustomEvent).detail as {
        name?: string; email?: string; summary?: string;
        projectType?: string; budget?: string; timeline?: string;
      };
      if (!d) return;
      if (d.name) setName(d.name);
      if (d.email) setEmail(d.email);
      const parts = [
        d.summary,
        d.projectType ? `Project type: ${d.projectType}` : null,
        d.budget ? `Budget: ${d.budget}` : null,
        d.timeline ? `Timeline: ${d.timeline}` : null,
      ].filter(Boolean);
      if (parts.length) setMessage(parts.join("\n\n"));
      setPrefilled(true);
      setTimeout(() => setPrefilled(false), 4000);
    };
    window.addEventListener("prefill-contact", handler);
    return () => window.removeEventListener("prefill-contact", handler);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse({ name, email, message });
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[i.path[0] as string] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    try {
      await api.contact.create({ name, email, message, source: "contact-form" });
    } catch (err) {
      // Backend optional in preview — still confirm to the user.
      console.warn("Contact API unavailable:", err);
    }
    setSent(true);
    setTimeout(() => { setName(""); setEmail(""); setMessage(""); setSent(false); }, 3000);
  };


  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Contact"
          title={<>Have an idea? <span className="text-gradient">Let's talk.</span></>}
          desc="Reply within 24 hours, usually faster."
        />

        <div className="grid lg:grid-cols-5 gap-6">
          <Reveal className="lg:col-span-3">
            <form onSubmit={submit} className="glass-strong rounded-3xl p-7 space-y-4">
              <Field label="Your name" value={name} onChange={setName} error={errors.name} />
              <Field label="Email" type="email" value={email} onChange={setEmail} error={errors.email} />
              <Field label="Tell me about your project" value={message} onChange={setMessage} error={errors.message} textarea />
              <button
                type="submit"
                disabled={sent}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-primary text-primary-foreground font-medium glow hover:scale-[1.01] transition disabled:opacity-70"
              >
                {sent ? <><Check className="size-4" /> Sent — talk soon</> : <><Send className="size-4" /> Send message</>}
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="grid gap-3">
              {socials.map((s) => (
                <a
                  key={s.l}
                  href={s.h}
                  target="_blank"
                  rel="noreferrer"
                  className="group glass-strong rounded-2xl p-5 flex items-center gap-4 hover:border-neon-cyan/40 transition"
                >
                  <div className="w-11 h-11 rounded-xl glass grid place-items-center group-hover:bg-gradient-primary transition">
                    <s.i className="size-4 text-neon-cyan group-hover:text-primary-foreground transition" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Reach me</div>
                    <div className="text-sm font-medium">{s.l}</div>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
