import { describe, expect, it } from "vitest";

import { simulatePrice } from "@/lib/pricing";

describe("simulatePrice", () => {
  it("sugere o preço que deixa a margem alvo depois de custos, comissão e imposto", () => {
    const result = simulatePrice({
      productCost: 50,
      shippingAndFees: 10,
      channelCommissionPct: 15,
      taxPct: 8,
      fixedCost: 5,
      targetMarginPct: 20,
    });
    expect(result).not.toBeNull();
    const price = result?.suggestedPrice ?? 0;
    expect(price).toBeCloseTo(114.04, 2);
    expect(result?.netProfit).toBeCloseTo(22.81, 2);
    // conferência: preço - custos - comissão - imposto = lucro líquido
    expect(price - 65 - price * 0.15 - price * 0.08).toBeCloseTo(result?.netProfit ?? 0, 6);
  });

  it("não sugere preço quando comissão, imposto e margem somam 100% ou mais", () => {
    expect(
      simulatePrice({
        productCost: 50,
        shippingAndFees: 0,
        channelCommissionPct: 50,
        taxPct: 30,
        fixedCost: 0,
        targetMarginPct: 20,
      }),
    ).toBeNull();
  });
});
