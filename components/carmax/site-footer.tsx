import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon as Instagram} from "../ui/instagram-icon";
import { whatsappLink } from "@/lib/vehicles";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 md:grid-cols-3 md:gap-10 md:py-16 md:px-8">
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight">
            <span className="inline-flex items-center rounded bg-[#DC2626] px-2 py-0.5 font-black tracking-wider text-white">
              CARMAX
            </span>
            <span
              className="h-4 w-px bg-ink-foreground/40"
              aria-hidden="true"
            />
            <span className="font-medium tracking-[0.2em]">PEUGEOT</span>
          </p>
          <p className="max-w-xs text-sm leading-relaxed text-ink-foreground/65">
            Tradição automotiva em Uruguaiana desde 2007. Veículos 0km Peugeot,
            seminovos multimarcas selecionados, peças originais e oficina
            especializada.
          </p>
        </div>

        <ul className="flex flex-col gap-3.5 text-sm text-ink-foreground/80">
          <li className="flex items-start gap-3">
            <MapPin
              className="mt-0.5 size-4 shrink-0 text-[#EF4444]"
              aria-hidden="true"
            />
            <span>Rua Quinze de Novembro, 2915 — Centro, Uruguaiana - RS</span>
          </li>
          <li className="flex items-start gap-3">
            <Phone
              className="mt-0.5 size-4 shrink-0 text-[#EF4444]"
              aria-hidden="true"
            />
            <span>(55) 3411-7797 · (55) 3411-1117</span>
          </li>
          <li className="flex items-start gap-3">
            <Clock
              className="mt-0.5 size-4 shrink-0 text-[#EF4444]"
              aria-hidden="true"
            />
            <span>Seg a Sex, 8h às 18h · Sáb, 8h às 12h</span>
          </li>
        </ul>

        <div className="flex flex-col items-start gap-3">
          <a
            href={whatsappLink(
              "Olá, equipe Carmax! Vim pelo site e gostaria de falar com um consultor.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#DC2626] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C] sm:w-auto"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Falar com Consultor
          </a>
          <a
            href="https://www.instagram.com/carmaxveiculos/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-md border border-ink-foreground/20 px-5 py-2.5 text-sm font-medium text-ink-foreground/85 transition-colors hover:border-ink-foreground/50 hover:text-ink-foreground sm:w-auto"
          >
            <Instagram className="size-4 text-[#EF4444]" aria-hidden="true" />
            @carmaxveiculos
          </a>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs leading-relaxed text-ink-foreground/45 md:px-8">
          Preços, condições e disponibilidade sujeitos a alteração sem aviso
          prévio. Imagens meramente ilustrativas. Financiamento sujeito à
          aprovação de crédito. © {new Date().getFullYear()} Carmax Veículos
          &amp; Peugeot — Uruguaiana/RS.
        </p>
      </div>
    </footer>
  );
}
