import { Calculator, Keyboard, Tag, Truck } from "lucide-react";

import { Reveal, SectionHeading } from "./Reveal";

const pains = [
  {
    icon: Tag,
    title: "O custo mudou, o preço não",
    text: "a nota chega mais cara e o anúncio continua com o preço antigo.",
  },
  {
    icon: Calculator,
    title: "Imposto calculado errado",
    text: "a alíquota muda e a diferença sai do seu lucro.",
  },
  {
    icon: Truck,
    title: "Frete no chute",
    text: "sem o peso bruto ou cúbico, o frete come a venda.",
  },
  {
    icon: Keyboard,
    title: "Cadastro manual",
    text: "seis marketplaces, seis preços para atualizar na mão.",
  },
];

export function Pains() {
  return (
    <section id="dores" className="px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-[1140px]">
        <Reveal>
          <SectionHeading title="Onde a sua margem some sem você ver" />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pains.map((p, i) => (
            <Reveal key={p.title} delay={i * 90} className="h-full">
              <article className="card-feature h-full px-6 py-8">
                <span className="mb-5 flex size-[52px] items-center justify-center rounded-xl bg-destructive-soft text-destructive">
                  <p.icon className="size-6" aria-hidden />
                </span>
                <h3 className="text-[1.1rem] leading-snug font-bold text-heading">{p.title}:</h3>
                <p className="mt-2 text-[0.92rem] text-foreground/85">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
