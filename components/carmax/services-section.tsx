import {
  CalendarClock,
  MessageCircle,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { whatsappLink } from "@/lib/vehicles";
import { InstagramIcon as Instagram } from "@/components/ui/instagram-icon";
const services = [
  {
    icon: CalendarClock,
    title: "Revisão com preço fixo",
    text: "Planos de revisão programada com valores transparentes para toda a linha Peugeot, sem surpresas no orçamento.",
  },
  {
    icon: ShieldCheck,
    title: "Peças e acessórios originais",
    text: "Componentes homologados de fábrica que preservam a garantia e o desempenho do seu Peugeot.",
  },
  {
    icon: Wrench,
    title: "Técnicos certificados",
    text: "Equipe treinada pela marca para motorizações Turbo 200, híbridas leves MHEV e 100% elétricas.",
  },
  {
    icon: Truck,
    title: "Atendimento Carmax Pro",
    text: "Agenda prioritária para frotas e utilitários Expert, Boxer e Partner, para seu negócio não parar.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="pos-venda"
      aria-labelledby="pos-venda-titulo"
      className="scroll-mt-16 bg-background py-10 md:scroll-mt-20 md:py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 md:gap-20 md:px-8">
        {/* Bloco Institucional: Estoque Multimarcas & Seminovos Carmax */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-ink p-6 text-ink-foreground md:flex-row md:items-center md:p-10">
          <div className="flex max-w-2xl flex-col gap-2.5">
            <span className="w-fit rounded-sm bg-[#DC2626] px-2.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
              Pátio Multimarcas Carmax
            </span>
            <h3 className="text-balance text-2xl font-bold tracking-tight md:text-3xl">
              Seminovos selecionados e periciados em Uruguaiana.
            </h3>
            <p className="text-pretty text-sm leading-relaxed text-ink-foreground/75 md:text-base">
              Além da linha Peugeot 0km, contamos com pátio completo de
              seminovos multimarcas com procedência garantida e avaliação justa
              do seu usado na troca.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <a
              href="https://www.instagram.com/carmaxveiculos/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md border border-ink-foreground/25 px-5 py-3 text-sm font-semibold text-ink-foreground transition-colors hover:border-ink-foreground/60"
            >
              <Instagram className="size-4 text-[#EF4444]" aria-hidden="true" />
              Ofertas no Instagram
            </a>
            <a
              href={whatsappLink(
                "Olá, equipe Carmax! Gostaria de consultar o estoque de seminovos multimarcas.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md bg-[#DC2626] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Consultar Seminovos
            </a>
          </div>
        </div>

        {/* Bloco Pós-Venda & Oficina Especializada */}
        <div className="grid grid-cols-1 gap-8 md:gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-4 md:gap-6">
            <p className="text-sm font-semibold text-[#DC2626]">
              Pós-Venda &amp; Oficina
            </p>
            <h2
              id="pos-venda-titulo"
              className="text-balance text-3xl font-bold tracking-tight md:text-5xl"
            >
              O cuidado continua depois da entrega das chaves.
            </h2>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              Oficina especializada em Uruguaiana com agendamento rápido,
              diagnóstico eletrônico, estética automotiva e acompanhamento do
              serviço pelo WhatsApp.
            </p>
            <a
              href={whatsappLink(
                "Olá! Gostaria de agendar uma revisão na oficina da Carmax em Uruguaiana.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit rounded-md bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
            >
              Agendar Revisão
            </a>
          </div>

          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {services.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="flex flex-col gap-3 bg-card p-6 md:gap-4 md:p-8"
              >
                <Icon className="size-6 text-[#DC2626]" aria-hidden="true" />
                <h3 className="text-lg font-bold tracking-tight">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
