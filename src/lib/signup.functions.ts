import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const signupSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  whatsapp: z
    .string()
    .trim()
    .max(30)
    .refine((v) => v.replace(/\D/g, "").length >= 10),
  // campo oculto: pessoas deixam vazio, robôs preenchem
  trap: z.string().max(200).optional(),
});

export const submitTrialSignup = createServerFn({ method: "POST" })
  .inputValidator((d) => signupSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, email, whatsapp, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("trial_signups")
      .insert({ id, name, email, whatsapp });
    if (error) {
      console.error("trial signup insert failed", error.message);
      return { ok: false };
    }
    if (trap) return { ok: true };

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
    return { ok: true };
  });
