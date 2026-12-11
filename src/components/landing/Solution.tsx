import { BellRing, FileText, Quote, SlidersHorizontal, Store, Truck } from "lucide-react";

import { Reveal, SectionHeading } from "./Reveal";

const features = [
  {
    icon: BellRing,
    title: "Alertas de custo e imposto",
    text: "você sabe na hora quando algo muda.",
  },
  {
    icon: FileText,
    title: "Lucro projetado pela NF-e",
    text: "veja a margem já na nota de compra.",
  },
  {
    icon: Store,
    title: "Preço automático em cada marketplace",
    text: "cada canal com as suas tarifas, sem cadastro manual.",
  },
  {
    icon: SlidersHorizontal,
    title: "Margem por canal",
    text: "você define a margem de cada marketplace e o Safe Price mantém.",
  },
  {
    icon: Truck,
    title: "Frete inteligente",
    text: "por peso bruto ou cúbico da embalagem.",
  },
];

export function Solution() {
  return (
    <section id="safe-price" className="px-3 sm:px-6">
      <div className="mx-auto max-w-[1232px] rounded-[32px] bg-secondary px-4 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1140px]">
          <Reveal>
            <SectionHeading
              title="Gestão de preço contínua, margem protegida"
              text="Uma calculadora te dá um número uma vez. O Safe Price acompanha o seu preço o tempo todo, sem planilha e sem precisar entender de tributação."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 80} className="h-full">
                <article className="card-feature h-full px-6 py-8">
                  <span className="mb-5 flex size-[52px] items-center justify-center rounded-xl bg-soft-gradient text-primary">
                    <f.icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="text-[1.1rem] leading-snug font-bold text-heading">{f.title}:</h3>
                  <p className="mt-2 text-[0.92rem] text-foreground/85">{f.text}</p>
                </article>
              </Reveal>
            ))}
            <Reveal delay={5 * 80} className="h-full">
              <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-[20px] bg-brand-gradient px-6 py-8 text-primary-foreground shadow-card">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-10 -right-10 size-40 rounded-full bg-primary-foreground/10"
                />
                <p className="relative text-[1.35rem] leading-tight font-bold">
                  <span className="block text-[4rem] leading-none font-black tracking-tight">90%</span>
                  <span className="mt-2 block">menos trabalho repetitivo.</span>
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-10">
            <figure className="grid gap-5 rounded-[20px] border border-border bg-card p-6 shadow-hover sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:p-8">
              <span className="flex size-[52px] items-center justify-center rounded-xl bg-soft-gradient text-primary">
                <Quote className="size-6" aria-hidden />
              </span>
              <blockquote className="text-base font-medium text-heading sm:text-[1.05rem]">
                Criado por quem vende em marketplaces e desenvolvido por uma empresa de software
                especializada em transformar desafios reais em tecnologia.
              </blockquote>
            </figure>
          </Reveal>

          <Reveal className="mt-10 text-center">
            <a href="#cadastro" className="btn-brand px-8 py-3.5 text-base">
              Teste até 14 dias grátis
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
