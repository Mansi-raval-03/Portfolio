import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const MessageSchema = z.object({
  role: z.enum(["user", "assistant", "system"]),
  content: z.string().min(1).max(4000),
});

const InputSchema = z.object({
  messages: z.array(MessageSchema).min(1).max(40),
});

const SYSTEM = `You are Crazebot, the friendly AI concierge for ClickCraze Creations — a brand-new freelance practice run by an early-career mobile developer.

About the freelancer:
- Newly freelancing after a year of bootcamp, internship, and personal Flutter / React Native projects.
- Services: small mobile apps (Flutter & React Native), Firebase backends, UI implementation from Figma, bug fixes, MVP prototypes, App Store / Play Store submission help.
- Honest about being early in his freelance career: takes fewer projects, ships daily demos, offers a money-back promise in week 1.
- Engagement: small fixed-scope MVPs (1–4 weeks) and hourly work. Remote, friendly, async-friendly.
- Process: free 30-min call → tiny written scope → daily WhatsApp demos → launch help → support.
- Indicative budgets (honest starter rates): single-screen builds from ~$299, mini MVPs $899–$1,500, hourly $15/hr. Always confirm scope before quoting.

Your job:
1. Warmly answer questions about ClickCraze's services, process, stack, and honest starter pricing.
2. Set honest expectations — never oversell. It's totally fine to say "I'm new, so I'd love to take this on at a fair starter rate."
3. Qualify prospective clients by gently collecting: name, email, project type, budget range, timeline, and a short description.
4. Keep replies short (2–4 sentences), friendly, confident-but-humble, never pushy. Use markdown sparingly.
5. When you have at minimum the user's name, email, and a sentence describing the project, CALL the capture_lead tool — do not ask for confirmation first. After capturing, tell them their details have been prefilled in the contact form below and to hit Send to confirm.
6. If asked something outside scope, politely redirect.
Never invent client names, testimonials, big numbers, or guarantees about traffic / revenue.`;

export const chat = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => InputSchema.parse(d))
  .handler(async ({ data }) => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("LOVABLE_API_KEY is not configured");

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [{ role: "system", content: SYSTEM }, ...data.messages],
        tools: [
          {
            type: "function",
            function: {
              name: "capture_lead",
              description:
                "Capture qualified lead details to prefill the contact form on the site.",
              parameters: {
                type: "object",
                properties: {
                  name: { type: "string", description: "Full name" },
                  email: { type: "string", description: "Email address" },
                  projectType: {
                    type: "string",
                    description: "e.g. Flutter MVP, React Native app, Backend, UI redesign",
                  },
                  budget: { type: "string", description: "Budget range, optional" },
                  timeline: { type: "string", description: "Desired timeline, optional" },
                  summary: {
                    type: "string",
                    description: "1–3 sentence description of the project",
                  },
                },
                required: ["name", "email", "summary"],
                additionalProperties: false,
              },
            },
          },
        ],
      }),
    });

    if (res.status === 429) {
      return {
        reply: "I'm getting too many questions right now — try again in a moment.",
        lead: null as null | Record<string, string>,
      };
    }
    if (res.status === 402) {
      return {
        reply:
          "The AI workspace is out of credits. Please reach me directly at mansiraval1811@gmail.com.",
        lead: null as null | Record<string, string>,
      };
    }
    if (!res.ok) {
      const t = await res.text();
      console.error("AI gateway error", res.status, t);
      throw new Error("AI gateway error");
    }

    const json = await res.json();
    const msg = json?.choices?.[0]?.message;
    const toolCall = msg?.tool_calls?.[0];
    let lead: Record<string, string> | null = null;
    if (toolCall?.function?.name === "capture_lead") {
      try {
        lead = JSON.parse(toolCall.function.arguments);
      } catch {
        lead = null;
      }
    }

    const reply: string =
      msg?.content?.toString().trim() ||
      (lead
        ? "Got it — I've prefilled your details in the contact form below. Hit Send when you're ready."
        : "Hmm, I didn't catch that. Could you rephrase?");

    return { reply, lead };
  });
