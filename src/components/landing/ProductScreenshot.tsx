const screenshots = {
  "faturamento": { top: 201, height: 663, alt: "Composição do faturamento por custo, taxas, impostos e lucro" },
  "ranking": { top: 201, height: 607, alt: "Ranking de lucro e ROI por marketplace" },
  "projecao": { top: 123, height: 981, alt: "Projeção de investimento, faturamento e lucro por NF-e" },
  "canais": { top: 201, height: 903, alt: "Canais e impostos por modalidade" },
  "precos": { top: 201, height: 903, alt: "Comparativo de preço sugerido e margem de contribuição" },
  "matriz": { top: 123, height: 925, alt: "Matriz de precificação automática" },
  "alerta-catalogo": { top: 402, height: 350, alt: "Alerta de cadastro incompleto no catálogo" },
  "genie": { top: 203, height: 653, alt: "Painel de alertas Genie" },
};

type ScreenshotId = keyof typeof screenshots;

export function ProductScreenshot({ id, eager = false }: { id: ScreenshotId; eager?: boolean }) {
  const { top, height, alt } = screenshots[id];

  return (
    <div
      className="relative mx-auto w-full max-w-[400px] overflow-hidden rounded-xl border border-border bg-card"
      style={{ aspectRatio: `540 / ${height}` }}
    >
      <img
        src={`/safe-price-screens/${id}.jpeg`}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="absolute left-0 h-auto w-full"
        style={{ top: `${(-top / height) * 100}%` }}
      />
    </div>
  );
}
