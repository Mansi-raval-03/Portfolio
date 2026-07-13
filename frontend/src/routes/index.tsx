import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Cursor } from "@/components/portfolio/Cursor";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Services } from "@/components/portfolio/Services";
import { Projects } from "@/components/portfolio/Projects";
import { Process } from "@/components/portfolio/Process";
import { FAQ } from "@/components/portfolio/FAQ";
import { TechStack } from "@/components/portfolio/TechStack";
import { Freelance } from "@/components/portfolio/Freelance";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { ChatWidget } from "@/components/portfolio/ChatWidget";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ClickCraze Creations — Mobile App Developer & Freelancer" },
      {
        name: "description",
        content:
          "Freelance mobile app studio building cinematic Flutter, React Native and full-stack apps for startups and founders.",
      },
      { property: "og:title", content: "ClickCraze Creations — Mobile App Developer & Freelancer" },
      { property: "og:description", content: "Premium freelance app development. Flutter · React Native · Full-Stack." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <Cursor />
      <Nav />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Process />
      <FAQ />
      <TechStack />
      <Freelance />
      <Contact />
      <Footer />
      <ChatWidget />
    </main>
  );
}
