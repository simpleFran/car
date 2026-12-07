"use client";

import { useState } from "react";
import { vehicles, type FuelType, type Vehicle } from "@/lib/vehicles";
import { cn } from "@/lib/utils";
import { VehicleCard } from "./vehicle-card";

export type CategoryFilter =
  | "Todos"
  | "SUVs"
  | "Hatches"
  | "Eletrificados"
  | "Utilitários";
type FuelFilter = "Todos" | FuelType;

const categoryOptions: { value: CategoryFilter; label: string }[] = [
  { value: "Todos", label: "Todos" },
  { value: "SUVs", label: "SUVs" },
  { value: "Hatches", label: "Hatches" },
  { value: "Eletrificados", label: "Elétricos & Híbridos" },
  { value: "Utilitários", label: "Utilitários (Carmax Pro)" },
];

const fuelOptions: FuelFilter[] = [
  "Todos",
  "Híbrido Leve (MHEV)",
  "Flex Turbo",
  "Flex Aspirado",
  "100% Elétrico",
  "Diesel",
];

function matchesCategory(vehicle: Vehicle, category: CategoryFilter) {
  if (category === "Todos") return true;
  if (category === "Eletrificados")
    return (
      vehicle.fuel === "100% Elétrico" || vehicle.fuel === "Híbrido Leve (MHEV)"
    );
  return vehicle.category === category;
}

type InventoryProps = {
  category: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  onDetails: (vehicle: Vehicle) => void;
  onSimulate: (vehicleId: string) => void;
};

export function Inventory({
  category,
  onCategoryChange,
  onDetails,
  onSimulate,
}: InventoryProps) {
  const [fuel, setFuel] = useState<FuelFilter>("Todos");

  const filtered = vehicles.filter(
    (v) =>
      matchesCategory(v, category) && (fuel === "Todos" || v.fuel === fuel),
  );

  return (
    <section
      id="modelos"
      aria-labelledby="modelos-titulo"
      className="scroll-mt-16 bg-background py-10 md:scroll-mt-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-4">
          <div className="flex max-w-2xl flex-col gap-2 md:gap-3">
            <p className="text-sm font-semibold text-[#DC2626]">
              Vitrine de Estoque · Linha 2026/2027
            </p>
            <h2
              id="modelos-titulo"
              className="text-balance text-3xl font-bold tracking-tight md:text-5xl"
            >
              Os 10 Peugeot mais modernos, prontos em Uruguaiana.
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            Filtre por categoria ou motorização e compare preço à vista e
            financiado lado a lado.
          </p>
        </div>

        <div className="sticky top-16 z-30 -mx-4 mt-6 flex flex-col gap-2.5 border-y border-border bg-background/95 px-4 py-3 backdrop-blur-xl md:top-20 md:mx-0 md:mt-10 md:gap-3 md:rounded-xl md:border md:px-5 md:py-4">
          <div
            role="group"
            aria-label="Filtrar por categoria"
            className="flex gap-2 overflow-x-auto pb-1"
          >
            {categoryOptions.map((option) => {
              const count = vehicles.filter((v) =>
                matchesCategory(v, option.value),
              ).length;
              const selected = category === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onCategoryChange(option.value)}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                    selected
                      ? "border-foreground bg-foreground text-background"
                      : "border-input bg-card text-foreground hover:border-foreground",
                  )}
                >
                  {option.label}
                  <span
                    className={cn(
                      "rounded-full px-1.5 text-xs tabular-nums",
                      selected
                        ? "bg-background/15"
                        : "bg-secondary text-muted-foreground",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-3 overflow-x-auto">
            <span
              id="filtro-combustivel"
              className="shrink-0 text-xs font-medium text-muted-foreground"
            >
              Combustível
            </span>
            <div
              role="group"
              aria-labelledby="filtro-combustivel"
              className="flex gap-1.5"
            >
              {fuelOptions.map((option) => {
                const selected = fuel === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setFuel(option)}
                    className={cn(
                      "shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors",
                      selected
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {filtered.length} veículos encontrados
        </p>

        {filtered.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-8 md:gap-6 lg:grid-cols-3">
            {filtered.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onDetails={onDetails}
                onSimulate={onSimulate}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center gap-3 rounded-xl border border-dashed border-input bg-card px-6 py-12 text-center md:py-16">
            <p className="font-semibold">
              Nenhum modelo com essa combinação de filtros.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange("Todos");
                setFuel("Todos");
              }}
              className="text-sm font-semibold text-[#DC2626] underline-offset-4 hover:underline"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
