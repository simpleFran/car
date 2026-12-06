import Image from "next/image"
import { Gauge, Package, Settings2 } from "lucide-react"
import { brl, type Vehicle } from "@/lib/vehicles"
import { TechBadge } from "./tech-badge"

type VehicleCardProps = {
  vehicle: Vehicle
  onDetails: (vehicle: Vehicle) => void
  onSimulate: (vehicleId: string) => void
}

export function VehicleCard({ vehicle, onDetails, onSimulate }: VehicleCardProps) {
  const specs = [
    { icon: Gauge, label: "Motor", value: vehicle.engine },
    { icon: Settings2, label: "Câmbio", value: vehicle.transmission },
    { icon: Package, label: vehicle.capacityLabel, value: vehicle.capacity },
  ]

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground transition-shadow hover:shadow-xl hover:shadow-foreground/5">
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <Image
          src={vehicle.image}
          alt={`${vehicle.name} ${vehicle.version}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-sm bg-card/90 px-2 py-1 text-[11px] font-semibold tabular-nums text-foreground backdrop-blur">
            {vehicle.year}
          </span>
          <TechBadge vehicle={vehicle} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{vehicle.category}</p>
          <h3 className="mt-1 text-xl font-bold tracking-tight">
            {vehicle.name} <span className="font-medium text-muted-foreground">{vehicle.version}</span>
          </h3>
        </div>

        <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-border bg-border">
          {specs.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex flex-col gap-1.5 bg-card p-3">
              <dt className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <Icon className="size-3.5" aria-hidden="true" />
                {label}
              </dt>
              <dd className="text-xs font-semibold leading-snug tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex flex-col gap-1">
          <p className="text-xs text-muted-foreground">A partir de</p>
          <p className="text-2xl font-bold tracking-tight tabular-nums">
            {brl.format(vehicle.price)} <span className="text-sm font-medium text-muted-foreground">à vista</span>
          </p>
          <p className="text-sm text-muted-foreground">
            ou <span className="font-semibold text-primary tabular-nums">{brl.format(vehicle.financedPrice)}</span>{" "}
            financiado
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onDetails(vehicle)}
            className="rounded-md border border-input px-4 py-3 text-sm font-semibold transition-colors hover:border-foreground"
          >
            Ver Detalhes
          </button>
          <button
            type="button"
            onClick={() => onSimulate(vehicle.id)}
            className="rounded-md bg-foreground px-4 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
          >
            Simular
          </button>
        </div>
      </div>
    </article>
  )
}
