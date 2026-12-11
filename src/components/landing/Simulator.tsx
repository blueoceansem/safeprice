import { Info } from "lucide-react";
import { useState } from "react";

import { formatBRL, simulatePrice } from "@/lib/pricing";

import { Reveal, SectionHeading } from "./Reveal";

type FieldKey =
  | "productCost"
  | "shippingAndFees"
  | "channelCommissionPct"
  | "taxPct"
  | "fixedCost"
  | "targetMarginPct";

const fields: { key: FieldKey; label: string; unit: "R$" | "%" }[] = [
  { key: "productCost", label: "Custo do produto", unit: "R$" },
  { key: "shippingAndFees", label: "Frete/taxas", unit: "R$" },
  { key: "channelCommissionPct", label: "Comissão do canal", unit: "%" },
  { key: "taxPct", label: "Imposto NF-e", unit: "%" },
  { key: "fixedCost", label: "Custo fixo", unit: "R$" },
  { key: "targetMarginPct", label: "Margem alvo", unit: "%" },
];

const initial: Record<FieldKey, string> = {
  productCost: "50",
  shippingAndFees: "12",
  channelCommissionPct: "16",
  taxPct: "8",
  fixedCost: "3",
  targetMarginPct: "20",
};

const toNumber = (v: string) => (v.trim() === "" ? 0 : Number(v.replace(",", ".")));

export function Simulator() {
  const [values, setValues] = useState(initial);

  const result = simulatePrice({
    productCost: toNumber(values.productCost),
    shippingAndFees: toNumber(values.shippingAndFees),
    channelCommissionPct: toNumber(values.channelCommissionPct),
    taxPct: toNumber(values.taxPct),
    fixedCost: toNumber(values.fixedCost),
    targetMarginPct: toNumber(values.targetMarginPct),
  });

  return (
    <section id="simulacao" className="px-3 sm:px-6">
      <div className="mx-auto max-w-[1232px] rounded-[32px] bg-secondary px-4 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1040px]">
          <Reveal>
            <SectionHeading title="Simule um produto e veja quanto sobra de verdade" />
          </Reveal>

          <Reveal className="mt-12">
            <div className="grid overflow-hidden rounded-[20px] border border-border/80 bg-card shadow-card lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
              <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-9">
                {fields.map((f) => (
                  <label key={f.key} className="block">
                    <span className="mb-1.5 block text-[0.85rem] font-semibold text-heading">
                      {f.label}
                    </span>
                    <span className="flex items-center rounded-xl border border-input bg-background transition-shadow focus-within:border-brand-teal focus-within:ring-3 focus-within:ring-ring/25">
                      <span className="pl-3.5 text-sm font-bold text-muted-foreground">{f.unit}</span>
                      <input
                        type="text"
                        inputMode="decimal"
                        aria-label={f.label}
                        value={values[f.key]}
                        onChange={(e) => {
                          const v = e.target.value.replace(/[^\d.,]/g, "");
                          setValues((prev) => ({ ...prev, [f.key]: v }));
                        }}
                        className="w-full min-w-0 bg-transparent px-3 py-3 text-base font-semibold text-heading outline-hidden"
                      />
                    </span>
                  </label>
                ))}
              </div>

              <div className="relative flex flex-col justify-center gap-6 overflow-hidden bg-brand-gradient p-6 text-primary-foreground sm:p-9">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-primary-foreground/10"
                />
                <div className="relative">
                  <div className="text-sm font-semibold text-primary-foreground/85">Preço sugerido</div>
                  <div data-testid="suggested-price" className="text-[2.5rem] leading-tight font-black tracking-tight">
                    {result ? formatBRL(result.suggestedPrice) : "—"}
                  </div>
                </div>
                <div className="relative rounded-2xl bg-primary-foreground/15 p-5 backdrop-blur-sm">
                  <div className="text-sm font-semibold text-primary-foreground/85">Lucro líquido</div>
                  <div data-testid="net-profit" className="text-[1.9rem] leading-tight font-extrabold">
                    {result ? formatBRL(result.netProfit) : "—"}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-8">
            <div className="grid gap-5 rounded-[20px] border border-brand-teal/30 bg-card p-6 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:p-7">
              <span className="flex size-[52px] items-center justify-center rounded-xl bg-soft-gradient text-primary">
                <Info className="size-6" aria-hidden />
              </span>
              <p className="text-[0.98rem] font-medium text-heading">
                Esse resultado vale para hoje. Amanhã o custo, a tarifa e o imposto mudam. O Safe
                Price assegura essa margem em todos os seus produtos.
              </p>
              <a href="#cadastro" className="btn-brand px-7 py-3.5 text-base whitespace-nowrap">
                Teste até 14 dias grátis
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
