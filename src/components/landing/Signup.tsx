import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { submitTrialSignup } from "@/lib/signup.functions";

import { Reveal } from "./Reveal";

const inputClass =
  "w-full rounded-xl border border-input bg-background px-4 py-3.5 text-base font-medium text-heading outline-hidden transition-shadow placeholder:text-muted-foreground/70 focus:border-brand-teal focus:ring-3 focus:ring-ring/25";

export function Signup() {
  const submit = useServerFn(submitTrialSignup);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ nome: "", email: "", whatsapp: "", company_site: "" });

  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (res, { data }) => {
      if (!res.ok) {
        toast.error("Não foi possível enviar o seu cadastro. Tente novamente.");
        return;
      }
      if (res.delivered) {
        try {
          (window as Window & { fbq?: (command: string, event: string) => void }).fbq?.("track", "Lead");
        } catch {
          // Tracking must not block confirmation.
        }
        const registrationUrl = new URL("https://safeprice.com.br/register");
        for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const) {
          const value = data[key];
          if (value) registrationUrl.searchParams.set(key, value);
        }
        window.setTimeout(() => {
          window.location.assign(registrationUrl.toString());
        }, 500);
      }
      setDone(true);
    },
    onError: () => toast.error("Não foi possível enviar o seu cadastro. Tente novamente."),
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    if (form.whatsapp.replace(/\D/g, "").length < 10) {
      toast.error("Informe um WhatsApp válido com DDD.");
      return;
    }
    const params = new URLSearchParams(window.location.search);
    mutation.mutate({
      data: {
        ...form,
        utm_source: (params.get("utm_source") ?? "").slice(0, 512),
        utm_medium: (params.get("utm_medium") ?? "").slice(0, 512),
        utm_campaign: (params.get("utm_campaign") ?? "").slice(0, 512),
        utm_content: (params.get("utm_content") ?? "").slice(0, 512),
      },
    });
  };

  return (
    <section id="cadastro" className="relative mt-20 overflow-hidden bg-brand-gradient px-4 py-20 sm:mt-24 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 size-[420px] rounded-full bg-primary-foreground/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -bottom-32 size-[420px] rounded-full bg-brand-cyan/20 blur-3xl"
      />
      <div className="relative mx-auto max-w-[560px]">
        <Reveal>
          <h2 className="text-center text-[1.7rem] leading-tight font-bold text-primary-foreground sm:text-[2rem]">
            Coloque a gestão de preços no automático
          </h2>
        </Reveal>

        <Reveal className="mt-9">
          <div className="rounded-[20px] border border-border/80 bg-card p-6 shadow-card sm:p-9">
            {done ? (
              <div role="status" className="flex flex-col items-center gap-3 py-8 text-center">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-success-soft text-success">
                  <CheckCircle2 className="size-8" aria-hidden />
                </span>
                <p className="text-xl font-bold text-heading">Cadastro recebido. Obrigado!</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-[0.85rem] font-semibold text-heading">Nome</span>
                  <input
                    required
                    minLength={2}
                    maxLength={120}
                    name="nome"
                    autoComplete="name"
                    value={form.nome}
                    onChange={(e) => setForm((p) => ({ ...p, nome: e.target.value }))}
                    className={inputClass}
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[0.85rem] font-semibold text-heading">E-mail</span>
                  <input
                    required
                    type="email"
                    maxLength={200}
                    name="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    className={inputClass}
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[0.85rem] font-semibold text-heading">WhatsApp</span>
                  <input
                    required
                    type="tel"
                    maxLength={30}
                    name="whatsapp"
                    autoComplete="tel"
                    value={form.whatsapp}
                    onChange={(e) => setForm((p) => ({ ...p, whatsapp: e.target.value }))}
                    className={inputClass}
                  />
                </label>
                <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    name="company_site"
                    value={form.company_site}
                    onChange={(e) => setForm((p) => ({ ...p, company_site: e.target.value }))}
                  />
                </div>
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="btn-brand w-full px-7 py-4 text-[1.05rem]"
                >
                  {mutation.isPending ? <Loader2 className="size-5 animate-spin" aria-hidden /> : null}
                  Começar meu teste grátis
                </button>
                <p className="text-center text-[0.85rem] text-muted-foreground">
                  Sem cartão. 7 dias na hora + 7 ao agendar seu treinamento com um especialista.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
