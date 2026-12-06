import { cn } from "@/lib/utils"
import type { Vehicle } from "@/lib/vehicles"

export function TechBadge({ vehicle, className }: { vehicle: Vehicle; className?: string }) {
  const electrified = vehicle.fuel === "100% Elétrico" || vehicle.fuel === "Híbrido Leve (MHEV)"

  return (
    <span
      className={cn(
        "rounded-sm px-2 py-1 text-[11px] font-bold tracking-wider",
        electrified ? "bg-accent text-accent-foreground" : "bg-ink text-ink-foreground",
        className,
      )}
    >
      {vehicle.tech}
    </span>
  )
}
