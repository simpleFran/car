"use client";

import { useState } from "react";
import { CalendarCheck, Menu, MessageCircle, X } from "lucide-react";
import { whatsappLink } from "@/lib/vehicles";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  onLinhaPro: () => void;
};

const links = [
  { href: "#modelos", label: "Modelos 2026/27" },
  { href: "#linha-pro", label: "Linha Pro (Utilitários)" },
  { href: "#simulador", label: "Simulador Financeiro" },
  { href: "#pos-venda", label: "Pós-Venda & Oficina" },
];

export function SiteHeader({ onLinhaPro }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);

  function handleNav(href: string) {
    setOpen(false);
    if (href === "#linha-pro") onLinhaPro();
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink-foreground/10 bg-ink/80 text-ink-foreground backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 md:h-20 md:px-8">
        <a
          href="#topo"
          className="group flex flex-col leading-none"
          aria-label="Carmax Veículos e Peugeot, voltar ao topo"
        >
          <span className="flex items-center gap-2.5 text-base font-extrabold tracking-tight md:text-lg">
            <span className="inline-flex items-center rounded bg-[#DC2626] px-2 py-0.5 font-black tracking-wider text-white shadow-sm">
              CARMAX
            </span>
            <span
              className="h-4 w-px bg-ink-foreground/30"
              aria-hidden="true"
            />
            <span className="font-medium tracking-[0.2em] text-ink-foreground">
              PEUGEOT
            </span>
          </span>
          <span className="mt-1.5 text-[11px] text-ink-foreground/65">
            Uruguaiana - RS • Desde 2007
          </span>
        </a>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-6 whitespace-nowrap text-sm text-ink-foreground/75">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href === "#linha-pro" ? "#modelos" : link.href}
                  onClick={() => handleNav(link.href)}
                  className="transition-colors hover:text-ink-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto hidden items-center gap-3 whitespace-nowrap md:flex xl:ml-0">
          <a
            href={whatsappLink(
              "Olá! Gostaria de agendar um test drive na Carmax Uruguaiana.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-md border border-ink-foreground/25 px-4 py-2.5 text-sm font-semibold transition-colors hover:border-ink-foreground/60"
          >
            <CalendarCheck className="size-4" aria-hidden="true" />
            Agendar Test Drive
          </a>
          <a
            href={whatsappLink(
              "Olá! Gostaria de falar com um consultor da Carmax Uruguaiana.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-md bg-[#DC2626] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Falar com Consultor
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          className="flex size-10 items-center justify-center rounded-md border border-ink-foreground/20 xl:hidden"
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
        </button>
      </div>

      <div
        id="menu-mobile"
        className={cn(
          "border-t border-ink-foreground/10 bg-ink/95 xl:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav
          aria-label="Menu móvel"
          className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href === "#linha-pro" ? "#modelos" : link.href}
              onClick={() => handleNav(link.href)}
              className="rounded-md px-3 py-3 text-sm text-ink-foreground/85 hover:bg-ink-foreground/5"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 md:hidden">
            <a
              href={whatsappLink(
                "Olá! Gostaria de agendar um test drive na Carmax Uruguaiana.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md border border-ink-foreground/25 px-4 py-3 text-sm font-semibold"
            >
              <CalendarCheck className="size-4" aria-hidden="true" />
              Agendar Test Drive
            </a>
            <a
              href={whatsappLink(
                "Olá! Gostaria de falar com um consultor da Carmax Uruguaiana.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md bg-[#DC2626] px-4 py-3 text-sm font-semibold text-white hover:bg-[#B91C1C]"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Falar com Consultor
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
