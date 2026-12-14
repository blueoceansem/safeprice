import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const signupSchema = z.object({
  nome: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  whatsapp: z
    .string()
    .trim()
    .max(30)
    .refine((v) => v.replace(/\D/g, "").length >= 10),
  // campo oculto: pessoas deixam vazio, robôs preenchem
  company_site: z.string().max(200).default(""),
  utm_source: z.string().max(512).default(""),
  utm_medium: z.string().max(512).default(""),
  utm_campaign: z.string().max(512).default(""),
  utm_content: z.string().max(512).default(""),
});

export const submitTrialSignup = createServerFn({ method: "POST" })
  .inputValidator((d) => signupSchema.parse(d))
  .handler(async ({ data }) => {
    const { nome: name, email, whatsapp, company_site } = data;
    if (company_site) return { ok: true, delivered: false };

    try {
      const response = await fetch("https://hook.us1.make.com/ieow27by6rl0do0tvzl5vyf3da0dh5kb", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) return { ok: false, delivered: false };
    } catch {
      return { ok: false, delivered: false };
    }

    // The Make delivery is confirmed; keep the existing backup and notification.
    try {
      const id = crypto.randomUUID();
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin
        .from("trial_signups")
        .insert({ id, name, email, whatsapp });
      if (error) {
        console.error("trial signup insert failed", error.message);
        return { ok: true, delivered: true };
      }

      const { notifyOwner } = await import("@lovable.dev/email-js");
      const result = await notifyOwner(
        {
          subject: "Novo cadastro de teste grátis - Safe Price",
          text: `Nome: ${name}\nE-mail: ${email}\nWhatsApp: ${whatsapp}`,
          replyTo: email,
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `trial-signup-${id}` },
      );
      console.log("owner notification", JSON.stringify(result));
    } catch {
      console.error("trial signup backup or notification failed");
    }
    return { ok: true, delivered: true };
  });
