import { useState } from "react";
import { SectionHeader } from "./Section";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Are you experienced? I've never hired a freelancer before.",
    a: "I'm early in my freelance career — about a year of building Flutter and React Native apps through personal projects, internships, and two small paid clients. I'm not a 10-year veteran, but I write clean code, communicate daily, and care deeply about shipping something that actually works. If you want a safe, boring agency, I'm not it. If you want someone who will obsess over your app like it's their own, I am.",
  },
  {
    q: "When can you start?",
    a: "I take on 1–2 projects at a time so yours gets my full attention. Right now I'm open for projects starting in the next 1–2 weeks. If I'm booked, I'll tell you upfront and give you a realistic wait time — no ghosting.",
  },
  {
    q: "How many revisions do I get?",
    a: "Unlimited revisions within the agreed scope. I don't count 'rounds' — we keep iterating until you're happy with how it looks and works. If you want to add a major new feature mid-project, we'll discuss it honestly and agree on any extra time or cost before I build it.",
  },
  {
    q: "How long will my app take?",
    a: "A simple single-screen app or landing page: 1 week. A small MVP with Firebase backend and 4–5 screens: 3–4 weeks. Larger projects: we'll break it into milestones and I'll give you a realistic timeline before we start. I don't promise impossible deadlines just to win the project.",
  },
  {
    q: "What exactly do I get in the first week?",
    a: "By the end of week 1, you'll have a working build you can install on your phone. That means the core screens are built, navigation works, and the basic UI is in place. You'll see real progress daily via WhatsApp or email — no vague 'we're working on it' updates. If you're not happy with the direction after week 1, you get a full refund. No questions asked.",
  },
  {
    q: "What if something breaks after launch?",
    a: "I include 2 weeks of free bug fixes after launch. Beyond that, I offer hourly support at $15/hr or a monthly retainer. I won't disappear after you pay — most of my clients stay in touch long after the first project.",
  },
  {
    q: "Do you handle App Store and Play Store submission?",
    a: "Yes, for the Mini MVP tier and above. I'll prepare the store assets, screenshots, and listing copy. I'll walk you through the submission process or submit on your behalf if you give me access. I've done this for my own apps and client apps before.",
  },
  {
    q: "Why are your rates lower than other developers?",
    a: "I'm building my portfolio and reputation. Lower rates don't mean lower effort — they mean I'm trading some profit for the chance to work on real products and earn honest reviews. My first 5 clients get starter rates. After that, prices will go up as my portfolio grows.",
  },
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          eyebrow="FAQ"
          title={
            <>
              Questions you might have before{" "}
              <span className="text-gradient">we work together.</span>
            </>
          }
          desc="No corporate speak, no fake confidence. Just honest answers about what it's like to work with me."
        />

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <div
                  className={`glass-strong rounded-2xl transition ${
                    isOpen ? "border-neon-cyan/30" : ""
                  }`}
                >
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-semibold text-sm md:text-base pr-4">
                      {f.q}
                    </span>
                    <ChevronDown
                      className={`size-5 text-neon-cyan shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 text-sm md:text-base text-muted-foreground leading-relaxed">
                          {f.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
