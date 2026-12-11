import {
  AlertTriangle,
  ArrowRight,
  Bell,
  FileText,
  LayoutDashboard,
  Package,
  Percent,
  Receipt,
  ShieldCheck,
  Store,
  TrendingDown,
  TrendingUp,
  Truck,
} from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/* Telas ilustrativas do produto, desenhadas em código (dados de exemplo). */

export function WindowFrame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="overflow-hidden rounded-[18px] border border-border bg-secondary text-left"
    >
      <div className="flex items-center gap-2 border-b border-border bg-background px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-destructive/60" />
        <span className="size-2.5 rounded-full bg-warning/70" />
        <span className="size-2.5 rounded-full bg-success/70" />
        <span className="ml-3 hidden h-6 flex-1 items-center rounded-md bg-secondary px-3 text-[11px] font-medium text-muted-foreground sm:flex">
          app.safeprice.com.br
        </span>
      </div>
      <div aria-hidden className="flex">
        <aside className="hidden w-14 shrink-0 flex-col items-center gap-2 border-r border-border bg-background py-4 md:flex">
          {[LayoutDashboard, Bell, FileText, Store, Truck].map((Icon, i) => (
            <span
              key={i}
              className={cn(
                "flex size-9 items-center justify-center rounded-lg",
                i === 0 ? "bg-brand-gradient text-primary-foreground" : "text-muted-foreground",
              )}
            >
              <Icon className="size-4" />
            </span>
          ))}
        </aside>
        <div className="min-w-0 flex-1 p-3 sm:p-5">{children}</div>
      </div>
    </div>
  );
}

function Chip({ tone, children }: { tone: "ok" | "warn" | "bad" | "info"; children: ReactNode }) {
  const tones = {
    ok: "bg-success-soft text-success",
    warn: "bg-warning-soft text-warning",
    bad: "bg-destructive-soft text-destructive",
    info: "bg-soft-gradient text-primary",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold whitespace-nowrap",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

function Kpi({ label, value, icon, hint }: { label: string; value: string; icon: ReactNode; hint?: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-background p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
          {label}
        </span>
        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-soft-gradient text-primary">
          {icon}
        </span>
      </div>
      <div className="mt-1 text-lg font-extrabold text-heading sm:text-xl">{value}</div>
      {hint ? <div className="mt-1">{hint}</div> : null}
    </div>
  );
}

const products = [
  { name: "Fone Bluetooth X200", channel: "Mercado Livre", cost: "R$ 48,90", price: "R$ 119,90", margin: 24, status: "ok" },
  { name: "Garrafa Térmica 1L", channel: "Shopee", cost: "R$ 31,40", price: "R$ 74,90", margin: 11, status: "cost" },
  { name: "Kit Organizador 6 pçs", channel: "Amazon", cost: "R$ 22,10", price: "R$ 59,90", margin: 21, status: "ok" },
  { name: "Luminária LED Mesa", channel: "Magalu", cost: "R$ 54,00", price: "R$ 129,90", margin: 9, status: "tax" },
  { name: "Mochila Notebook 15''", channel: "SHEIN", cost: "R$ 62,70", price: "R$ 159,90", margin: 26, status: "ok" },
] as const;

export function MarginPanel({ compact = false }: { compact?: boolean }) {
  const rows = compact ? products.slice(0, 4) : products;
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi
          label="Margem média"
          value="22,4%"
          icon={<Percent className="size-3.5" />}
          hint={<Chip tone="ok"><TrendingUp className="size-3" /> protegida</Chip>}
        />
        <Kpi label="Produtos monitorados" value="1.248" icon={<Package className="size-3.5" />} />
        <Kpi
          label="Alertas hoje"
          value="3"
          icon={<Bell className="size-3.5" />}
          hint={<Chip tone="warn"><AlertTriangle className="size-3" /> custo e imposto</Chip>}
        />
        <Kpi label="Lucro projetado" value="R$ 38.720" icon={<TrendingUp className="size-3.5" />} />
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-background">
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
          <span className="text-xs font-bold text-heading">Painel de margem</span>
          <Chip tone="info"><ShieldCheck className="size-3" /> Monitorando</Chip>
        </div>
        <div className="divide-y divide-border">
          {rows.map((p) => (
            <div
              key={p.name}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2.5 sm:grid-cols-[minmax(0,1.6fr)_repeat(2,minmax(0,0.7fr))_minmax(0,1fr)_auto]"
            >
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-heading">{p.name}</div>
                <div className="truncate text-[10px] text-muted-foreground">{p.channel}</div>
              </div>
              <div className="hidden text-[11px] text-muted-foreground sm:block">{p.cost}</div>
              <div className="hidden text-[11px] font-semibold text-heading sm:block">{p.price}</div>
              <div className="hidden items-center gap-2 sm:flex">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-accent">
                  <div
                    className={cn("h-full rounded-full", p.status === "ok" ? "bg-brand-gradient" : "bg-warning")}
                    style={{ width: `${p.margin * 3.2}%` }}
                  />
                </div>
                <span className="w-8 text-right text-[11px] font-bold text-heading">{p.margin}%</span>
              </div>
              {p.status === "ok" ? (
                <Chip tone="ok">Margem ok</Chip>
              ) : p.status === "cost" ? (
                <Chip tone="warn">Custo mudou</Chip>
              ) : (
                <Chip tone="bad">Imposto mudou</Chip>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const alerts = [
  { icon: TrendingUp, tone: "warn", title: "Custo mudou", product: "Garrafa Térmica 1L", from: "R$ 27,80", to: "R$ 31,40", margin: "20% → 11%" },
  { icon: Receipt, tone: "bad", title: "Imposto mudou", product: "Luminária LED Mesa", from: "8,0%", to: "12,5%", margin: "19% → 9%" },
  { icon: TrendingDown, tone: "warn", title: "Custo mudou", product: "Cabo USB-C 2m", from: "R$ 9,20", to: "R$ 11,60", margin: "22% → 14%" },
] as const;

export function AlertsPanel() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-heading">Alertas de custo e imposto</span>
        <Chip tone="warn">3 hoje</Chip>
      </div>
      {alerts.map((a) => (
        <div
          key={a.product}
          className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl border border-border bg-background p-3 sm:grid-cols-[auto_minmax(0,1fr)_auto_auto] sm:gap-5 sm:p-4"
        >
          <span
            className={cn(
              "flex size-10 items-center justify-center rounded-xl",
              a.tone === "bad" ? "bg-destructive-soft text-destructive" : "bg-warning-soft text-warning",
            )}
          >
            <a.icon className="size-5" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-bold text-heading">{a.title}</div>
            <div className="truncate text-[11px] text-muted-foreground">{a.product}</div>
          </div>
          <div className="col-span-2 flex items-center gap-2 text-[11px] font-semibold sm:col-span-1">
            <span className="text-muted-foreground line-through">{a.from}</span>
            <ArrowRight className="size-3 text-muted-foreground" />
            <span className="text-heading">{a.to}</span>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <Chip tone={a.tone === "bad" ? "bad" : "warn"}>Margem {a.margin}</Chip>
          </div>
        </div>
      ))}
    </div>
  );
}

const nfeItems = [
  { name: "Fone Bluetooth X200", qty: 40, cost: "R$ 48,90", price: "R$ 119,90", profit: "R$ 28,78", margin: "24%" },
  { name: "Kit Organizador 6 pçs", qty: 120, cost: "R$ 22,10", price: "R$ 59,90", profit: "R$ 12,58", margin: "21%" },
  { name: "Mochila Notebook 15''", qty: 25, cost: "R$ 62,70", price: "R$ 159,90", profit: "R$ 41,57", margin: "26%" },
  { name: "Garrafa Térmica 1L", qty: 60, cost: "R$ 31,40", price: "R$ 79,90", profit: "R$ 15,98", margin: "20%" },
] as const;

export function NfePanel() {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-background p-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-soft-gradient text-primary">
            <FileText className="size-5" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-bold text-heading">NF-e de compra nº 004.512</div>
            <div className="truncate text-[11px] text-muted-foreground">4 produtos · 245 unidades</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
            Lucro projetado
          </div>
          <div className="text-lg font-extrabold text-success">R$ 4.658,75</div>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-background">
        <div className="hidden grid-cols-[minmax(0,1.6fr)_repeat(5,minmax(0,0.7fr))] gap-3 border-b border-border px-4 py-2 text-[10px] font-bold tracking-wide text-muted-foreground uppercase sm:grid">
          <span>Produto</span>
          <span>Qtd.</span>
          <span>Custo</span>
          <span>Preço</span>
          <span>Lucro</span>
          <span>Margem</span>
        </div>
        <div className="divide-y divide-border">
          {nfeItems.map((it) => (
            <div
              key={it.name}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2.5 text-[11px] sm:grid-cols-[minmax(0,1.6fr)_repeat(5,minmax(0,0.7fr))]"
            >
              <span className="truncate font-semibold text-heading">{it.name}</span>
              <span className="hidden text-muted-foreground sm:block">{it.qty}</span>
              <span className="hidden text-muted-foreground sm:block">{it.cost}</span>
              <span className="hidden font-semibold text-heading sm:block">{it.price}</span>
              <span className="hidden font-bold text-success sm:block">{it.profit}</span>
              <span>
                <Chip tone="ok">{it.margin}</Chip>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const channels = [
  { name: "Mercado Livre", fee: "16,5%", margin: 22, price: "R$ 119,90" },
  { name: "Shopee", fee: "20,0%", margin: 18, price: "R$ 124,90" },
  { name: "Amazon", fee: "15,0%", margin: 24, price: "R$ 117,90" },
  { name: "SHEIN", fee: "16,0%", margin: 20, price: "R$ 118,90" },
  { name: "Magalu", fee: "18,0%", margin: 19, price: "R$ 121,90" },
  { name: "TikTok Shop", fee: "12,0%", margin: 25, price: "R$ 112,90" },
] as const;

export function ChannelMarginPanel() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-heading">Margem por marketplace</span>
        <Chip tone="info">Fone Bluetooth X200</Chip>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {channels.map((c) => (
          <div key={c.name} className="rounded-xl border border-border bg-background p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-soft-gradient text-primary">
                  <Store className="size-4" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-heading">{c.name}</div>
                  <div className="text-[10px] text-muted-foreground">Tarifa {c.fee}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-muted-foreground">Preço</div>
                <div className="text-xs font-extrabold text-heading">{c.price}</div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="relative h-1.5 flex-1 rounded-full bg-accent">
                <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${c.margin * 3}%` }} />
                <span
                  className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-primary shadow"
                  style={{ left: `${c.margin * 3}%` }}
                />
              </div>
              <span className="w-9 text-right text-[11px] font-bold text-primary">{c.margin}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
