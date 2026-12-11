export type PricingInput = {
  /** Custo do produto, em R$ */
  productCost: number;
  /** Frete/taxas, em R$ */
  shippingAndFees: number;
  /** Comissão do canal, em % do preço */
  channelCommissionPct: number;
  /** Imposto NF-e, em % do preço */
  taxPct: number;
  /** Custo fixo, em R$ */
  fixedCost: number;
  /** Margem alvo, em % do preço */
  targetMarginPct: number;
};

export type PricingResult = { suggestedPrice: number; netProfit: number };

/**
 * Preço sugerido para que, depois de comissão, imposto e custos, sobre a margem alvo.
 * Retorna null quando comissão + imposto + margem chegam a 100% ou mais (preço impossível).
 */
export function simulatePrice(input: PricingInput): PricingResult | null {
  const values = Object.values(input);
  if (values.some((v) => !Number.isFinite(v) || v < 0)) return null;

  const fixedTotal = input.productCost + input.shippingAndFees + input.fixedCost;
  const pctTotal = (input.channelCommissionPct + input.taxPct + input.targetMarginPct) / 100;
  if (pctTotal >= 1) return null;

  const suggestedPrice = fixedTotal / (1 - pctTotal);
  const netProfit = suggestedPrice * (input.targetMarginPct / 100);
  return { suggestedPrice, netProfit };
}

export const formatBRL = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
