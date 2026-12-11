import { ArrowRight } from "lucide-react";

import logo from "@/assets/safe-price-logo.png.asset.json";

const links = [
  { href: "#safe-price", label: "O Safe Price" },
  { href: "#por-dentro", label: "Por dentro" },
  { href: "#simulacao", label: "Simulação rápida" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1140px] items-center justify-between gap-4 px-4 sm:h-[82px]">
        <a href="#topo" className="shrink-0" aria-label="Safe Price">
          <img
            src={logo.url}
            alt="Safe Price by GenScale"
            width={572}
            height={127}
            className="h-9 w-auto sm:h-12"
          />
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Seções">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.95rem] font-medium text-foreground/85 transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#cadastro" className="btn-brand shrink-0 px-4 py-2.5 text-sm sm:px-6 sm:text-[0.95rem]">
          Teste até 14 dias grátis
          <ArrowRight className="hidden size-4 sm:block" aria-hidden />
        </a>
      </div>
    </header>
  );
}
