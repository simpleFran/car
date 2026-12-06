import { Clock, MapPin, MessageCircle } from "lucide-react"
import { whatsappLink } from "@/lib/vehicles"

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-3 md:px-8">
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2 text-lg font-bold tracking-tight">
            CARMAX 
            <span className="h-4 w-px bg-ink-foreground/40" aria-hidden="true" />
            <span className="font-medium tracking-[0.2em]">PEUGEOT</span>
          </p>
          <p className="max-w-xs text-sm leading-relaxed text-ink-foreground/60">
            Concessionária autorizada Peugeot em Uruguaiana, Rio Grande do Sul.
          </p>
        </div>

        <ul className="flex flex-col gap-4 text-sm text-ink-foreground/75">
          <li className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
            Uruguaiana - RS, Brasil
          </li>
          <li className="flex items-start gap-3">
            <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
            Seg a Sex, 8h às 18h · Sáb, 8h às 12h
          </li>
        </ul>

        <div className="flex flex-col items-start gap-3">
          <a
            href={whatsappLink("Olá! Gostaria de falar com um consultor da Carmax Peugeot.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Falar com Consultor
          </a>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs leading-relaxed text-ink-foreground/45 md:px-8">
          Preços, condições e disponibilidade sujeitos a alteração sem aviso prévio. Imagens meramente ilustrativas.
          Financiamento sujeito à aprovação de crédito. © {new Date().getFullYear()} Carmax Peugeot.
        </p>
      </div>
    </footer>
  )
}
