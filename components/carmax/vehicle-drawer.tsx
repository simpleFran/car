"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  brl,
  monthlyPayment,
  whatsappLink,
  type Vehicle,
} from "@/lib/vehicles";
import { TechBadge } from "./tech-badge";
import { cn } from "@/lib/utils";

type VehicleDrawerProps = {
  vehicle: Vehicle | null;
  onClose: () => void;
  onSimulate: (vehicleId: string) => void;
};

export function VehicleDrawer({
  vehicle,
  onClose,
  onSimulate,
}: VehicleDrawerProps) {
  return (
    <Sheet open={vehicle !== null} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full gap-0 overflow-y-auto bg-card p-0 sm:max-w-xl"
      >
        {vehicle && <DrawerBody vehicle={vehicle} onSimulate={onSimulate} />}
      </SheetContent>
    </Sheet>
  );
}

function DrawerBody({
  vehicle,
  onSimulate,
}: {
  vehicle: Vehicle;
  onSimulate: (id: string) => void;
}) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPhotoIndex(0);
    topRef.current?.scrollIntoView({ behavior: "instant" });
  }, [vehicle.id]);

  const extraImages = (vehicle as Vehicle & { images?: string[] }).images;
  const gallery =
    extraImages && extraImages.length > 0
      ? extraImages.map((src, idx) => ({
          label:
            idx === 0
              ? "01. Exterior"
              : idx === 1
                ? "02. Interior"
                : `0${idx + 1}. Detalhes`,
          src,
          caption: `${vehicle.name} ${vehicle.version}`,
        }))
      : [
          {
            label: "01. Exterior",
            src: vehicle.image,
            caption: `Design exterior • ${vehicle.name} ${vehicle.version}`,
          },
          {
            label: "02. Cabine & Tecnologia",
            src: vehicle.image,
            caption: `Ergonomia e conectividade • ${vehicle.highlights[0] ?? "Acabamento Peugeot"}`,
          },
          {
            label: `03. ${vehicle.capacityLabel}`,
            src: vehicle.image,
            caption: `${vehicle.capacityLabel}: ${vehicle.capacity}`,
          },
        ];

  const currentPhoto = gallery[photoIndex] ?? gallery[0];

  const specs = [
    ["Ano / Modelo", vehicle.year],
    ["Categoria", vehicle.category],
    ["Combustível", vehicle.fuel],
    ["Motor / Potência", vehicle.engine],
    ["Câmbio", vehicle.transmission],
    [vehicle.capacityLabel, vehicle.capacity],
  ];
  const fromInstallment = monthlyPayment(vehicle.financedPrice * 0.5, 60);
  const proposalMessage = `Olá, equipe Carmax! Tenho interesse no ${vehicle.name} ${vehicle.version} (${vehicle.year}) anunciado por ${brl.format(vehicle.price)} à vista. Gostaria de receber uma proposta.`;

  return (
    <>
      <div
        ref={topRef}
        tabIndex={-1}
        className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-ink outline-none"
      >
        <Image
          src={currentPhoto.src}
          alt={currentPhoto.caption}
          fill
          sizes="(min-width: 640px) 576px, 100vw"
          className={cn(
            "object-cover transition-transform duration-500",
            photoIndex === 1 && "scale-125 object-center",
            photoIndex === 2 && "scale-110 object-right-bottom",
          )}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
        />

        {gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                setPhotoIndex(
                  (prev) => (prev - 1 + gallery.length) % gallery.length,
                )
              }
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setPhotoIndex((prev) => (prev + 1) % gallery.length)
              }
              aria-label="Próxima foto"
              className="absolute right-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
            >
              <ChevronRight className="size-4" />
            </button>

            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {gallery.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setPhotoIndex(idx)}
                    className={cn(
                      "rounded px-2.5 py-1 text-[11px] font-semibold transition-colors",
                      idx === photoIndex
                        ? "bg-[#DC2626] text-white"
                        : "bg-black/60 text-white/80 backdrop-blur-sm hover:bg-black/80",
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <span className="rounded bg-black/60 px-2 py-0.5 text-[11px] font-medium tabular-nums text-white/90">
                {photoIndex + 1}/{gallery.length}
              </span>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col gap-6 p-5 md:gap-8 md:p-8">
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap gap-1.5">
            <span className="rounded-sm bg-secondary px-2 py-1 text-[11px] font-semibold tabular-nums">
              {vehicle.year}
            </span>
            <TechBadge vehicle={vehicle} />
          </div>
          <SheetTitle className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {vehicle.name} {vehicle.version}
          </SheetTitle>
          <SheetDescription className="text-pretty text-sm leading-relaxed text-muted-foreground">
            {vehicle.description}
          </SheetDescription>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Ficha técnica</h3>
          <dl className="mt-3 divide-y divide-border border-y border-border">
            {specs.map(([label, value]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="text-right font-semibold tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Destaques de série</h3>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {vehicle.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-[#DC2626]"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border">
          <div className="flex flex-col gap-1 bg-card p-4">
            <span className="text-xs text-muted-foreground">À vista</span>
            <span className="text-xl font-bold tabular-nums">
              {brl.format(vehicle.price)}
            </span>
          </div>
          <div className="flex flex-col gap-1 bg-card p-4">
            <span className="text-xs text-muted-foreground">Financiado</span>
            <span className="text-xl font-bold text-[#DC2626] tabular-nums">
              {brl.format(vehicle.financedPrice)}
            </span>
          </div>
          <p className="col-span-2 bg-secondary px-4 py-3 text-xs text-muted-foreground">
            Exemplo: 50% de entrada + 60x de{" "}
            <span className="font-semibold text-foreground tabular-nums">
              {brl.format(fromInstallment)}
            </span>
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <a
            href={whatsappLink(proposalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-md bg-[#DC2626] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Solicitar Proposta
          </a>
          <button
            type="button"
            onClick={() => onSimulate(vehicle.id)}
            className="flex-1 rounded-md border border-input px-5 py-3.5 text-sm font-semibold transition-colors hover:border-foreground"
          >
            Simular Financiamento
          </button>
        </div>
      </div>
    </>
  );
}
