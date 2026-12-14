import { BellRing, FileText, LayoutDashboard, Store } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { WindowFrame } from "./Mockups";
import { ProductScreenshot } from "./ProductScreenshot";
import { Reveal, SectionHeading } from "./Reveal";

const tabs = [
  { id: "painel", label: "Painel de margem", icon: LayoutDashboard, screens: ["faturamento", "ranking"] as const },
  { id: "alertas", label: "Alertas", icon: BellRing, screens: ["genie", "alerta-catalogo"] as const },
  { id: "nfe", label: "NF-e", icon: FileText, screens: ["projecao"] as const },
  { id: "canais", label: "Margem por marketplace", icon: Store, screens: ["matriz", "precos", "canais"] as const },
];

export function Inside() {
  return (
    <section id="por-dentro" className="px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-[1000px]">
        <Reveal>
          <SectionHeading title="Veja o Safe Price funcionando" />
        </Reveal>

        <Reveal className="mt-10">
          <Tabs defaultValue="alertas">
            <TabsList className="mx-auto flex h-auto w-full max-w-full flex-wrap justify-center gap-2 bg-transparent p-0">
              {tabs.map((t) => (
                <TabsTrigger
                  key={t.id}
                  value={t.id}
                  className="gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-[0.85rem] font-bold text-primary transition-all hover:bg-primary/10 data-[state=active]:border-transparent data-[state=active]:bg-brand-gradient data-[state=active]:text-primary-foreground data-[state=active]:shadow-md"
                >
                  <t.icon className="size-4" aria-hidden />
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="mt-8 rounded-[20px] border border-border/80 bg-card p-2 shadow-card sm:p-4">
              {tabs.map((t) => (
                <TabsContent key={t.id} value={t.id} className="mt-0">
                  <WindowFrame label={`Tela do Safe Price: ${t.label}`}>
                    <div className="flex flex-wrap items-start justify-center gap-4 bg-secondary p-3 sm:p-5">
                      {t.screens.map((id) => (
                        <div key={id} className="w-full max-w-[360px] sm:w-[calc(50%-0.5rem)]">
                          <ProductScreenshot id={id} />
                        </div>
                      ))}
                    </div>
                  </WindowFrame>
                </TabsContent>
              ))}
            </div>
          </Tabs>
        </Reveal>

        <Reveal className="mt-10 text-center">
          <a href="#cadastro" className="btn-brand px-8 py-3.5 text-base">
            Quero testar o Safe Price
          </a>
        </Reveal>
      </div>
    </section>
  );
}
