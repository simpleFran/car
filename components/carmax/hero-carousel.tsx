"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BadgePercent,
  ChevronLeft,
  ChevronRight,
  KeyRound,
  Repeat,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Slide = {
  vehicleId: string;
  model: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
};

const slides: Slide[] = [
  {
    vehicleId: "2008-gt",
    model: "Peugeot 2008 GT MHEV 2027",
    badge: "NOVIDADE 2027 • HÍBRIDO LEVE",
    title: "O Futuro da Condução Urbana.",
    subtitle:
      "Novo SUV Peugeot 2008 GT Híbrido Leve 12V. Tecnologia i-Cockpit® 3D e design felino.",
    image: "/images/hero-2008-gt.png",
  },
  {
    vehicleId: "208-gt",
    model: "Peugeot 208 GT MHEV 2027",
    badge: "LINHA 2027",
    title: "Instinto Esportivo, Eficiência Híbrida.",
    subtitle:
      "Hatchback com motor Turbo 200 MHEV, teto panorâmico e faróis Full LED.",
    image: "/images/hero-208-gt.png",
  },
  {
    vehicleId: "e-2008-gt",
    model: "Peugeot E-2008 GT 100% Elétrico",
    badge: "100% ELÉTRICO",
    title: "Silêncio Absoluto. Torque Instantâneo.",
    subtitle:
      "158 cv de potência elétrica com acabamento europeu em Alcântara.",
    image: "/images/hero-e2008.png",
  },
];

const highlights = [
  { icon: KeyRound, label: "Entrega Imediata em Uruguaiana" },
  { icon: BadgePercent, label: "Taxa Especial de Financiamento" },
  { icon: Repeat, label: "Avaliação Justa do seu Usado" },
];

const SLIDE_DURATION_MS = 7000;

type HeroCarouselProps = {
  onExplore: (vehicleId: string) => void;
  onSimulate: (vehicleId: string) => void;
};

export function HeroCarousel({ onExplore, onSimulate }: HeroCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (index: number) =>
    setActive((index + slides.length) % slides.length);

  return (
    <section
      id="topo"
      aria-roledescription="carrossel"
      aria-label="Destaques Peugeot 2027"
      className="relative isolate h-svh min-h-[640px] max-h-[960px] overflow-hidden bg-ink text-ink-foreground"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.vehicleId}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} de ${slides.length}: ${slide.model}`}
          aria-hidden={index !== active}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-out",
            index === active
              ? "z-10 opacity-100"
              : "pointer-events-none z-0 opacity-0",
          )}
        >
          <Image
            src={slide.image}
            alt={slide.model}
            fill
            priority={index === 0}
            sizes="100vw"
            className={cn(
              "object-cover object-[70%_center] transition-transform duration-[8000ms] ease-out",
              index === active ? "scale-105" : "scale-100",
            )}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/15 md:via-ink/60"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink to-transparent"
          />

          {index === active && (
            <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 pb-36 pt-24 md:px-8 md:pb-44 md:pt-28">
              <div className="flex max-w-2xl flex-col gap-4 md:gap-5">
                <span
                  className="hero-rise w-fit rounded-sm border border-[#EF4444]/50 bg-[#DC2626]/20 px-3 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#ed8888]"
                  style={{ animationDelay: "100ms" }}
                >
                  {slide.badge}
                </span>
                <p
                  className="hero-rise text-sm font-medium text-ink-foreground/70"
                  style={{ animationDelay: "180ms" }}
                >
                  {slide.model}
                </p>
                <h1
                  className="hero-rise text-balance text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
                  style={{ animationDelay: "260ms" }}
                >
                  {slide.title}
                </h1>
                <p
                  className="hero-rise max-w-xl text-pretty text-sm leading-relaxed text-ink-foreground/75 sm:text-base md:text-lg"
                  style={{ animationDelay: "360ms" }}
                >
                  {slide.subtitle}
                </p>
                <div
                  className="hero-rise flex flex-wrap gap-3 pt-1"
                  style={{ animationDelay: "460ms" }}
                >
                  <button
                    type="button"
                    onClick={() => onExplore(slide.vehicleId)}
                    className="flex items-center gap-2 rounded-md bg-ink-foreground px-6 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
                  >
                    Explorar Modelo
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSimulate(slide.vehicleId)}
                    className="rounded-md border border-ink-foreground/30 px-6 py-3 text-sm font-semibold transition-colors hover:border-[#EF4444] hover:text-[#FCA5A5]"
                  >
                    Simular Parcelas
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-24 z-20 md:bottom-28">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 md:px-8">
          <div className="flex flex-1 items-center gap-2 md:max-w-md">
            {slides.map((slide, index) => (
              <button
                key={slide.vehicleId}
                type="button"
                onClick={() => go(index)}
                aria-label={`Ir para slide ${index + 1}: ${slide.model}`}
                aria-current={index === active}
                className="group flex flex-1 flex-col gap-2 py-2 text-left"
              >
                <span className="relative block h-0.5 w-full overflow-hidden bg-ink-foreground/20">
                  {index === active && (
                    <span
                      key={`progress-${active}`}
                      className="absolute inset-0 origin-left bg-[#DC2626] motion-reduce:animate-none"
                      style={{
                        animation: `hero-progress ${SLIDE_DURATION_MS}ms linear forwards`,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                      onAnimationEnd={() => go(active + 1)}
                    />
                  )}
                  {index < active && (
                    <span className="absolute inset-0 bg-ink-foreground/50" />
                  )}
                </span>
                <span
                  className={cn(
                    "hidden text-xs tabular-nums transition-colors sm:block",
                    index === active
                      ? "text-ink-foreground"
                      : "text-ink-foreground/45 group-hover:text-ink-foreground/75",
                  )}
                >
                  {String(index + 1).padStart(2, "0")} ·{" "}
                  {slide.model.replace("Peugeot ", "").replace(" 2027", "")}
                </span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(active - 1)}
              className="flex size-10 items-center justify-center rounded-full border border-ink-foreground/25 transition-colors hover:border-ink-foreground md:size-11"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
              <span className="sr-only">Slide anterior</span>
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              className="flex size-10 items-center justify-center rounded-full border border-ink-foreground/25 transition-colors hover:border-ink-foreground md:size-11"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
              <span className="sr-only">Próximo slide</span>
            </button>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-3 z-20 px-4 md:bottom-5 md:px-8">
        <ul className="mx-auto grid max-w-7xl grid-cols-3 overflow-hidden rounded-lg border border-ink-foreground/10 bg-ink-foreground/5 backdrop-blur-xl">
          {highlights.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex flex-col items-start gap-1.5 border-r border-ink-foreground/10 px-3 py-2.5 last:border-r-0 sm:flex-row sm:items-center sm:gap-3 md:px-6 md:py-3.5"
            >
              <Icon
                className="size-4 shrink-0 text-[#EF4444] md:size-5"
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium leading-snug text-ink-foreground/85 md:text-sm">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
