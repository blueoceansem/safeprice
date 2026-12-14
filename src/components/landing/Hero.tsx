import { CheckCircle2, Music2, Package, ShieldCheck, Shirt, ShoppingBag, ShoppingCart, Store } from "lucide-react";

import { WindowFrame } from "./Mockups";
import { ProductScreenshot } from "./ProductScreenshot";

const marketplaces = [
  { name: "Mercado Livre", icon: Store },
  { name: "Shopee", icon: ShoppingBag },
  { name: "Amazon", icon: Package },
  { name: "SHEIN", icon: Shirt },
  { name: "Magalu", icon: ShoppingCart },
  { name: "TikTok Shop", icon: Music2 },
];

export function Hero() {
  return (
    <section id="topo">
      <div className="relative overflow-hidden bg-brand-gradient px-4 pt-[120px] pb-28 text-center text-primary-foreground sm:pt-[140px] sm:pb-32">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-[420px] rounded-full bg-brand-cyan/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-24 size-[380px] rounded-full bg-primary-foreground/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-[980px]">
          <h1 className="mx-auto max-w-[38ch] text-balance text-[clamp(1.25rem,6vw,1.65rem)] leading-[1.18] font-extrabold tracking-[-0.02em] sm:max-w-none sm:text-[2.1rem] sm:leading-[1.2] lg:text-[2.35rem]">
            <span className="max-sm:block">Vendedor de marketplace:</span>{" "}
            <span className="max-sm:mt-1 max-sm:block">
              quando o custo ou o imposto muda e o preço não, quem paga é o seu lucro.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[760px] text-base text-primary-foreground/90 max-sm:max-w-[39ch] max-sm:text-pretty max-sm:text-[0.95rem] max-sm:leading-relaxed sm:text-[1.05rem]">
            O Safe Price não é uma calculadora. É uma ferramenta de gestão de preços que assegura a
            sua margem: monitora cada produto e te avisa quando o custo ou o imposto muda, antes de
            você perder dinheiro.
          </p>
          <a href="#cadastro" className="btn-light mt-7 px-7 py-3.5 text-base sm:px-10 sm:text-[1.05rem]">
            Teste até 14 dias grátis
          </a>
          <p className="mt-5 flex items-center justify-center gap-1.5 text-[0.8rem] font-semibold">
            <CheckCircle2 className="size-4" aria-hidden />
            Sem cartão de crédito
          </p>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-20 max-w-[900px] px-4">
        <div className="relative rounded-[20px] border border-border/80 bg-card p-2 shadow-card sm:p-4">
          <WindowFrame label="Painel de margem do Safe Price">
            <div className="grid grid-cols-1 items-start gap-4 bg-secondary p-3 sm:grid-cols-2 sm:p-5">
              <ProductScreenshot id="faturamento" eager />
              <div className="hidden sm:block"><ProductScreenshot id="ranking" /></div>
            </div>
          </WindowFrame>
          <div className="animate-float-soft mt-3 flex items-center justify-center gap-3.5 rounded-2xl border border-border bg-card px-5 py-3 shadow-float sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0">
            <span className="flex size-11 items-center justify-center rounded-xl bg-success-soft text-success">
              <ShieldCheck className="size-6" aria-hidden />
            </span>
            <div className="text-left leading-tight">
              <div className="text-sm font-bold text-heading">Margem protegida</div>
              <div className="text-sm font-bold text-brand-teal">Gestão de preço contínua</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14 border-y border-border bg-secondary py-6">
        <ul className="mx-auto flex max-w-[1140px] flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4">
          {marketplaces.map((m) => (
            <li
              key={m.name}
              className="flex items-center gap-2 text-[0.9rem] font-bold tracking-[0.5px] text-muted-foreground"
            >
              <m.icon className="size-5 text-brand-teal" aria-hidden />
              {m.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
