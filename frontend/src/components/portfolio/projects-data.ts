export type Project = {
  slug: string;
  title: string;
  cat: "Mobile" | "AI" | "E-Commerce" | "Booking";
  tagline: string;
  tech: string[];
  problem: string;
  approach: string[];
  features: string[];
  results: { k: string; v: string }[];
  resultsLine: string;
  screens: { t: string; d: string }[];
  gradient: string;
  year: string;
  role: string;
  duration: string;
};

const BLUE_GRADIENTS = [
  "from-sky-400/40 via-blue-500/30 to-cyan-400/40",
  "from-cyan-400/40 via-sky-500/30 to-blue-600/40",
  "from-blue-500/40 via-sky-400/30 to-cyan-300/40",
  "from-cyan-300/40 via-blue-400/30 to-sky-600/40",
  "from-sky-500/40 via-cyan-400/30 to-blue-500/40",
  "from-blue-400/40 via-cyan-500/30 to-sky-400/40",
  "from-cyan-500/40 via-blue-500/30 to-sky-300/40",
];

export const projects: Project[] = [
  {
    slug: "emergency-guidance",
    title: "Emergency Guidance App",
    cat: "Mobile",
    tagline: "Personal project · offline first-aid companion.",
    tech: ["Flutter", "Firebase", "Google Maps"],
    problem:
      "I wanted a real-world Flutter project that mattered. Most first-aid apps I tried were cluttered and online-only — useless in the moments that matter.",
    approach: [
      "Designed flows using publicly available first-aid guidelines.",
      "Built offline-first so guidance works without signal.",
      "Kept the UI single-thumb and jargon-free.",
      "Used Firebase for crash analytics and contact sync.",
    ],
    features: ["1-tap SOS screen", "Offline playbooks", "Live location share", "Voice-guided steps", "Emergency contacts", "Local helplines"],
    results: [
      { k: "Personal", v: "Solo build" },
      { k: "6 wks", v: "Concept to APK" },
      { k: "8", v: "Tested with friends" },
      { k: "0", v: "Crash reports" },
    ],
    resultsLine: "My first end-to-end Flutter app. Lives on my GitHub as a working portfolio piece.",
    screens: [
      { t: "SOS screen", d: "Calm, single CTA — no decision paralysis." },
      { t: "Guided playbook", d: "Step-by-step with voice + illustrations." },
      { t: "Live share", d: "Trusted circle sees the situation unfold." },
    ],
    gradient: BLUE_GRADIENTS[0],
    year: "2025",
    role: "Solo developer (personal project)",
    duration: "6 weeks",
  },
  {
    slug: "gym-training",
    title: "Gym Training App",
    cat: "Mobile",
    tagline: "Bootcamp capstone · workout & macro tracking.",
    tech: ["React Native", "Firebase", "Expo"],
    problem: "I wanted to learn React Native end-to-end. Built a workout tracker I'd actually use myself.",
    approach: [
      "Started from a Figma file I designed myself.",
      "Used Firebase Auth + Firestore for the backend.",
      "Added a simple macro logger with barcode scanning.",
      "Shipped a TestFlight build for friends to try.",
    ],
    features: ["Workout plans", "Macro logger", "Progress charts", "Auth", "Dark mode", "Offline cache"],
    results: [
      { k: "Capstone", v: "Top of cohort" },
      { k: "12", v: "Beta testers" },
      { k: "0 crashes", v: "In 4 weeks" },
      { k: "TestFlight", v: "Shipped" },
    ],
    resultsLine: "My bootcamp capstone — the only one in my cohort that actually made it to TestFlight.",
    screens: [
      { t: "Today's plan", d: "Clean daily workout view." },
      { t: "Macro logger", d: "3-tap food entry with barcode." },
      { t: "Progress", d: "Weekly charts with personal bests." },
    ],
    gradient: BLUE_GRADIENTS[1],
    year: "2025",
    role: "Solo developer",
    duration: "8 weeks",
  },
  {
    slug: "restaurant",
    title: "Restaurant Menu App",
    cat: "E-Commerce",
    tagline: "First paid client · QR menu & orders.",
    tech: ["Flutter", "Firebase", "Razorpay"],
    problem: "A local café friend was juggling paper menus and phone orders. Wanted something simple guests could use from a table QR.",
    approach: [
      "Scoped a 2-week MVP with the owner over coffee.",
      "Built a QR-bound menu with a Firestore backend.",
      "Added Razorpay for online payments.",
      "Trained the staff on the admin panel.",
    ],
    features: ["QR menu", "Cart & checkout", "Order status", "Admin panel", "Razorpay", "Daily specials"],
    results: [
      { k: "1", v: "Café live" },
      { k: "2 wks", v: "Build time" },
      { k: "★ 4.6", v: "Owner rating" },
      { k: "Paid", v: "First client" },
    ],
    resultsLine: "My first real paying client. Honest scope, honest invoice, repeat work since.",
    screens: [
      { t: "QR menu", d: "Browse by category, add to cart." },
      { t: "Cart", d: "Simple, table-locked checkout." },
      { t: "Admin", d: "Live order board for the kitchen." },
    ],
    gradient: BLUE_GRADIENTS[2],
    year: "2025",
    role: "Solo developer (paid client)",
    duration: "2 weeks",
  },
  {
    slug: "ecommerce",
    title: "Mini Store Template",
    cat: "E-Commerce",
    tagline: "Open-source · headless storefront starter.",
    tech: ["React Native", "Stripe", "Expo"],
    problem: "Wanted a clean React Native storefront I could reuse for future small-business clients.",
    approach: [
      "Built reusable cart + product list components.",
      "Hooked up Stripe Checkout with a test backend.",
      "Open-sourced it on GitHub as a starter template.",
      "Wrote a README so others can fork it.",
    ],
    features: ["Product list", "Cart", "Stripe Checkout", "Wishlist", "Reusable theme", "Search"],
    results: [
      { k: "Open-source", v: "MIT license" },
      { k: "GitHub", v: "Public repo" },
      { k: "Starter", v: "Template" },
      { k: "Reusable", v: "For clients" },
    ],
    resultsLine: "A starter I can fork for every future store client — saves weeks of setup.",
    screens: [
      { t: "Storefront", d: "Clean product grid with filter." },
      { t: "Product", d: "Image gallery + variants." },
      { t: "Checkout", d: "Stripe test mode wired in." },
    ],
    gradient: BLUE_GRADIENTS[3],
    year: "2025",
    role: "Solo developer (open-source)",
    duration: "3 weeks",
  },
  {
    slug: "booking",
    title: "Salon Booking App",
    cat: "Booking",
    tagline: "Client trial · simple appointment booking.",
    tech: ["Flutter", "Firebase", "Stripe"],
    problem: "A friend's salon was missing bookings because of phone tag. They wanted a 'just works' booking flow.",
    approach: [
      "Mapped their real schedule on paper first.",
      "Built a calendar UI with Firestore-backed slots.",
      "Added SMS reminders via a free tier.",
      "Kept the staff side simple — one screen, big buttons.",
    ],
    features: ["Calendar", "SMS reminders", "Deposits", "Reviews", "Staff schedules", "Walk-in queue"],
    results: [
      { k: "1", v: "Salon live" },
      { k: "30+", v: "Bookings/wk" },
      { k: "0", v: "Double-bookings" },
      { k: "Trial", v: "Paid trial" },
    ],
    resultsLine: "Now used daily by one salon — and a great reference for future booking clients.",
    screens: [
      { t: "Browse", d: "Pick a service and stylist." },
      { t: "Booking", d: "4 taps from service to confirmed slot." },
      { t: "Reminder", d: "Auto SMS the day before." },
    ],
    gradient: BLUE_GRADIENTS[4],
    year: "2025",
    role: "Solo developer",
    duration: "4 weeks",
  },
  {
    slug: "setu",
    title: "SETU — Connect App",
    cat: "Mobile",
    tagline: "Concept project · multi-language services hub.",
    tech: ["Flutter", "Node.js", "MongoDB"],
    problem: "A college concept project: how do we make government + private service info accessible in regional languages on low-end phones?",
    approach: [
      "Designed for 3 regional languages with voice labels.",
      "Kept the build under 15 MB for entry-level devices.",
      "Cached content offline for low-signal areas.",
      "Mocked Aadhaar e-KYC for the prototype only.",
    ],
    features: ["Multi-language", "Offline cache", "Voice labels", "Service directory", "Help chat", "Light build"],
    results: [
      { k: "College", v: "Top project" },
      { k: "3", v: "Languages" },
      { k: "<15MB", v: "App size" },
      { k: "Demo", v: "Pitch winner" },
    ],
    resultsLine: "Concept project — won my college's community-tech pitch.",
    screens: [
      { t: "Service grid", d: "Big icons, voice labels, zero clutter." },
      { t: "Voice nav", d: "Press-and-hold to ask anything." },
      { t: "Offline mode", d: "Most flows work without signal." },
    ],
    gradient: BLUE_GRADIENTS[5],
    year: "2024",
    role: "Solo developer (college project)",
    duration: "10 weeks",
  },
  {
    slug: "safe-travel",
    title: "Safe Travel",
    cat: "AI",
    tagline: "Hackathon project · AI travel safety helper.",
    tech: ["React Native", "OpenAI API", "Google Maps"],
    problem: "Built in 48 hours at a hackathon — a travel safety helper that gives quick AI-generated tips for the area you're in.",
    approach: [
      "Used OpenAI for area summaries from public info.",
      "Added Google Maps for live location context.",
      "Built a simple 'panic mode' that messages a contact.",
      "Stripped scope hard to ship before judging.",
    ],
    features: ["Area safety tips", "Trusted contact", "Quick share", "Panic mode", "Map view", "Local emergency numbers"],
    results: [
      { k: "Top 10", v: "Hackathon finish" },
      { k: "48 hrs", v: "Build time" },
      { k: "Demo", v: "Live on stage" },
      { k: "OpenAI", v: "First AI app" },
    ],
    resultsLine: "Finished top 10 at a 200-team hackathon — my first AI-integrated app.",
    screens: [
      { t: "Home", d: "Quick actions: fake call, siren, 911, share location." },
      { t: "Live map", d: "See your location and nearby help points." },
      { t: "Trips", d: "Plan a trip with start, end, and trusted notes." },
      { t: "Emergency SOS", d: "One-tap alert with a 2s safety delay." },
      { t: "Contacts", d: "Call or message your trusted circle instantly." },
      { t: "Profile & settings", d: "Medical info, siren tone, alert delay." },
    ],
    gradient: BLUE_GRADIENTS[6],
    year: "2025",
    role: "Solo developer (hackathon)",
    duration: "48 hours",
  },
];

export function projectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
