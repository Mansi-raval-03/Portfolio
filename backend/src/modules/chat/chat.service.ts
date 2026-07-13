import { env } from "../../config/env.js";
import { prisma } from "../../config/prisma.js";
import { HttpError } from "../../utils/httpError.js";
import type { ChatRequestInput } from "./chat.schema.js";

const SYSTEM = `You are Crazebot, the friendly AI concierge for ClickCraze Creations — a freelance mobile dev practice.
Services: small mobile apps (Flutter & React Native), Firebase backends, UI implementation, MVPs, store submissions.
Honest starter rates: single-screen ~$299, mini MVPs $899–$1500, hourly $15/hr. Always confirm scope.
Keep replies 2–4 sentences, friendly, humble. When you have name + email + a project sentence, call capture_lead.`;

export const chatService = {
  async chat(input: ChatRequestInput) {
    if (!env.LOVABLE_API_KEY) {
      return {
        reply:
          "Chat is not configured on this server. Email mansiraval1811@gmail.com and I'll get back within 24h.",
        lead: null as Record<string, string> | null,
        sessionId: input.sessionId ?? null,
      };
    }

    // Persist session + user message
    let sessionId = input.sessionId;
    if (!sessionId) {
      const s = await prisma.chatSession.create({ data: {} });
      sessionId = s.id;
    }
    const last = input.messages[input.messages.length - 1];
    if (last.role === "user") {
      await prisma.chatMessage.create({
        data: { sessionId, role: last.role, content: last.content },
      });
    }

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: env.AI_MODEL,
        messages: [{ role: "system", content: SYSTEM }, ...input.messages],
        tools: [
          {
            type: "function",
            function: {
              name: "capture_lead",
              description: "Capture qualified lead details.",
              parameters: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  email: { type: "string" },
                  projectType: { type: "string" },
                  budget: { type: "string" },
                  timeline: { type: "string" },
                  summary: { type: "string" },
                },
                required: ["name", "email", "summary"],
                additionalProperties: false,
              },
            },
          },
        ],
      }),
    });

    if (!res.ok) {
      const t = await res.text();
      throw new HttpError(502, "AI gateway error", t);
    }

    const json: any = await res.json();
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
      (lead ? "Got it — I've prefilled your details below." : "Could you rephrase?");

    await prisma.chatMessage.create({
      data: { sessionId, role: "assistant", content: reply },
    });

    // If we captured a lead, also store it as a ContactMessage
    if (lead?.name && lead?.email && lead?.summary) {
      await prisma.contactMessage.create({
        data: {
          name: lead.name,
          email: lead.email,
          message: lead.summary,
          source: "chat-lead",
          meta: {
            projectType: lead.projectType ?? null,
            budget: lead.budget ?? null,
            timeline: lead.timeline ?? null,
          },
        },
      });
    }

    return { reply, lead, sessionId };
  },
};
