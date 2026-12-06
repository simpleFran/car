"use client"

import Image from "next/image"
import { Check, MessageCircle } from "lucide-react"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { brl, monthlyPayment, whatsappLink, type Vehicle } from "@/lib/vehicles"
import { TechBadge } from "./tech-badge"

type VehicleDrawerProps = {
  vehicle: Vehicle | null
  onClose: () => void
  onSimulate: (vehicleId: string) => void
}

export function VehicleDrawer({ vehicle, onClose, onSimulate }: VehicleDrawerProps) {
  return (
    <Sheet open={vehicle !== null} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className="w-full gap-0 overflow-y-auto bg-card p-0 sm:max-w-xl">
        {vehicle && <DrawerBody vehicle={vehicle} onSimulate={onSimulate} />}
      </SheetContent>
    </Sheet>
  )
}

function DrawerBody({ vehicle, onSimulate }: { vehicle: Vehicle; onSimulate: (id: string) => void }) {
  const specs = [
    ["Ano / Modelo", vehicle.year],
    ["Categoria", vehicle.category],
    ["Combustível", vehicle.fuel],
    ["Motor / Potência", vehicle.engine],
    ["Câmbio", vehicle.transmission],
    [vehicle.capacityLabel, vehicle.capacity],
  ]
  const fromInstallment = monthlyPayment(vehicle.financedPrice * 0.5, 60)
  const proposalMessage = `Olá! Tenho interesse no ${vehicle.name} ${vehicle.version} (${vehicle.year}) anunciado por ${brl.format(vehicle.price)} à vista. Gostaria de receber uma proposta.`

  return (
    <>
      <div className="relative aspect-[16/10] w-full shrink-0 bg-secondary">
        <Image
          src={vehicle.image}
          alt={`${vehicle.name} ${vehicle.version}`}
          fill
          sizes="(min-width: 640px) 576px, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col gap-8 p-6 md:p-8">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            <span className="rounded-sm bg-secondary px-2 py-1 text-[11px] font-semibold tabular-nums">{vehicle.year}</span>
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
              <div key={label} className="flex items-baseline justify-between gap-4 py-3 text-sm">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="text-right font-semibold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Destaques de série</h3>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {vehicle.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border">
          <div className="flex flex-col gap-1 bg-card p-4">
            <span className="text-xs text-muted-foreground">À vista</span>
            <span className="text-xl font-bold tabular-nums">{brl.format(vehicle.price)}</span>
          </div>
          <div className="flex flex-col gap-1 bg-card p-4">
            <span className="text-xs text-muted-foreground">Financiado</span>
            <span className="text-xl font-bold text-primary tabular-nums">{brl.format(vehicle.financedPrice)}</span>
          </div>
          <p className="col-span-2 bg-secondary px-4 py-3 text-xs text-muted-foreground">
            Exemplo: 50% de entrada + 60x de{" "}
            <span className="font-semibold text-foreground tabular-nums">{brl.format(fromInstallment)}</span>
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <a
            href={whatsappLink(proposalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-md bg-foreground px-5 py-3.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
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
  )
}
