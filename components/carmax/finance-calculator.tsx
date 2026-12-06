"use client"

import { useId, useState } from "react"
import { ChevronDown, MessageCircle } from "lucide-react"
import { brl, brlCents, getVehicle, MONTHLY_RATE, monthlyPayment, vehicles, whatsappLink } from "@/lib/vehicles"
import { cn } from "@/lib/utils"

const terms = [12, 24, 36, 48, 60] as const

type FinanceCalculatorProps = {
  vehicleId: string
  onVehicleChange: (id: string) => void
}

export function FinanceCalculator({ vehicleId, onVehicleChange }: FinanceCalculatorProps) {
  const [downPct, setDownPct] = useState(40)
  const [months, setMonths] = useState<(typeof terms)[number]>(48)
  const [hasTradeIn, setHasTradeIn] = useState(false)
  const [tradeInValue, setTradeInValue] = useState(0)
  const ids = { vehicle: useId(), down: useId(), trade: useId(), tradeValue: useId() }

  const vehicle = getVehicle(vehicleId)
  const base = vehicle.financedPrice
  const downPayment = Math.round((base * downPct) / 100)
  const tradeIn = hasTradeIn ? Math.min(tradeInValue, base) : 0
  const cashDown = Math.max(downPayment - tradeIn, 0)
  const totalUpfront = Math.max(downPayment, tradeIn)
  const financed = Math.max(base - totalUpfront, 0)
  const installment = monthlyPayment(financed, months)
  const totalPaid = totalUpfront + installment * months

  const message = [
    "Olá! Fiz uma simulação no site da Carmax Peugeot:",
    `• Veículo: ${vehicle.name} ${vehicle.version} (${vehicle.year})`,
    `• Valor financiado: ${brl.format(base)}`,
    `• Entrada: ${brl.format(downPayment)} (${downPct}%)`,
    hasTradeIn ? `• Usado na troca: ${brl.format(tradeIn)}` : null,
    `• Prazo: ${months}x de ${brlCents.format(installment)}`,
    "Gostaria de seguir com a proposta.",
  ]
    .filter(Boolean)
    .join("\n")

  return (
    <section id="simulador" aria-labelledby="simulador-titulo" className="scroll-mt-20 bg-card py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-sm font-semibold text-primary">Simulador Financeiro</p>
          <h2 id="simulador-titulo" className="text-balance text-3xl font-bold tracking-tight md:text-5xl">
            Monte a parcela que cabe no seu mês.
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Ajuste entrada, prazo e inclua seu usado. O cálculo é atualizado em tempo real com a taxa especial Carmax.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col gap-8 rounded-xl border border-border bg-background p-6 md:p-8">
            <div className="flex flex-col gap-2">
              <label htmlFor={ids.vehicle} className="text-sm font-semibold">
                Veículo
              </label>
              <div className="relative">
                <select
                  id={ids.vehicle}
                  value={vehicle.id}
                  onChange={(e) => onVehicleChange(e.target.value)}
                  className="w-full appearance-none rounded-md border border-input bg-card py-3.5 pl-4 pr-10 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} {v.version} — {brl.format(v.financedPrice)}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor={ids.down} className="text-sm font-semibold">
                  Valor de entrada
                </label>
                <p className="text-sm tabular-nums">
                  <span className="text-lg font-bold">{brl.format(downPayment)}</span>{" "}
                  <span className="text-muted-foreground">({downPct}%)</span>
                </p>
              </div>
              <input
                id={ids.down}
                type="range"
                min={20}
                max={80}
                step={5}
                value={downPct}
                onChange={(e) => setDownPct(Number(e.target.value))}
                aria-valuetext={`${downPct}% — ${brl.format(downPayment)}`}
                className="h-2 w-full cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
                <span>20%</span>
                <span>80%</span>
              </div>
            </div>

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-3 text-sm font-semibold">Prazo</legend>
              <div className="grid grid-cols-5 gap-2">
                {terms.map((term) => (
                  <button
                    key={term}
                    type="button"
                    aria-pressed={months === term}
                    onClick={() => setMonths(term)}
                    className={cn(
                      "rounded-md border py-3 text-sm font-bold tabular-nums transition-colors",
                      months === term
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input bg-card hover:border-foreground",
                    )}
                  >
                    {term}x
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor={ids.trade} className="text-sm font-semibold">
                  Incluir meu carro usado na troca
                </label>
                <button
                  id={ids.trade}
                  type="button"
                  role="switch"
                  aria-checked={hasTradeIn}
                  onClick={() => setHasTradeIn((v) => !v)}
                  className={cn(
                    "relative h-7 w-12 shrink-0 rounded-full transition-colors",
                    hasTradeIn ? "bg-primary" : "bg-input",
                  )}
                >
                  <span
                    className={cn(
                      "absolute left-1 top-1 size-5 rounded-full bg-card shadow transition-transform",
                      hasTradeIn && "translate-x-5",
                    )}
                  />
                </button>
              </div>
              {hasTradeIn && (
                <div className="flex flex-col gap-2">
                  <label htmlFor={ids.tradeValue} className="text-xs text-muted-foreground">
                    Valor estimado do seu usado
                  </label>
                  <div className="flex items-center rounded-md border border-input bg-background focus-within:ring-2 focus-within:ring-ring">
                    <span className="pl-4 text-sm font-semibold text-muted-foreground">R$</span>
                    <input
                      id={ids.tradeValue}
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="45.000"
                      value={tradeInValue ? tradeInValue.toLocaleString("pt-BR") : ""}
                      onChange={(e) => setTradeInValue(Number(e.target.value.replace(/\D/g, "")) || 0)}
                      className="w-full bg-transparent px-2 py-3 text-sm font-semibold tabular-nums outline-none"
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    O valor é abatido da entrada. Se superar a entrada, o excedente reduz o valor financiado.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 rounded-xl bg-ink p-6 text-ink-foreground md:p-8">
            <div className="flex flex-col gap-1">
              <p className="text-sm text-ink-foreground/60">Resumo da simulação</p>
              <p className="text-lg font-semibold">
                {vehicle.name} {vehicle.version}
              </p>
            </div>

            <div aria-live="polite" className="flex flex-col gap-1">
              <p className="text-sm text-ink-foreground/60">{months} parcelas mensais de</p>
              <p className="text-5xl font-bold tracking-tight text-accent tabular-nums md:text-6xl">
                {brlCents.format(installment)}
              </p>
            </div>

            <dl className="divide-y divide-ink-foreground/10 border-y border-ink-foreground/10 text-sm">
              <SummaryRow label="Valor do veículo (financiado)" value={brl.format(base)} />
              <SummaryRow label={`Entrada total (${downPct}%)`} value={brl.format(totalUpfront)} />
              {hasTradeIn && (
                <>
                  <SummaryRow label="Usado na troca" value={`− ${brl.format(tradeIn)}`} muted />
                  <SummaryRow label="Entrada em dinheiro" value={brl.format(cashDown)} muted />
                </>
              )}
              <SummaryRow label="Valor financiado" value={brl.format(financed)} />
              <SummaryRow
                label="Taxa de juros"
                value={`${(MONTHLY_RATE * 100).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}% a.m.`}
              />
              <SummaryRow label="Total estimado" value={brl.format(totalPaid)} />
            </dl>

            <div className="flex flex-col gap-3">
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-4 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Enviar simulação ao consultor
              </a>
              <p className="text-xs leading-relaxed text-ink-foreground/50">
                Simulação ilustrativa, sem valor de proposta. Taxa, CET e condições sujeitos à análise e aprovação de
                crédito pela instituição financeira.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SummaryRow({ label, value, muted }: { label: string; value: string; muted?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3">
      <dt className={cn(muted ? "pl-3 text-ink-foreground/45" : "text-ink-foreground/65")}>{label}</dt>
      <dd className={cn("font-semibold tabular-nums", muted && "text-ink-foreground/70")}>{value}</dd>
    </div>
  )
}
