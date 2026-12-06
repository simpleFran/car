import { CalendarClock, ShieldCheck, Wrench, Truck } from "lucide-react"
import { whatsappLink } from "@/lib/vehicles"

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
]

export function ServicesSection() {
  return (
    <section id="pos-venda" aria-labelledby="pos-venda-titulo" className="scroll-mt-20 bg-background py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-semibold text-primary">Pós-Venda & Oficina</p>
          <h2 id="pos-venda-titulo" className="text-balance text-3xl font-bold tracking-tight md:text-5xl">
            O cuidado continua depois da entrega das chaves.
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Oficina autorizada Peugeot em Uruguaiana com agendamento rápido, diagnóstico eletrônico e acompanhamento do
            serviço pelo WhatsApp.
          </p>
          <a
            href={whatsappLink("Olá! Gostaria de agendar uma revisão na oficina Carmax Peugeot.")}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit rounded-md bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
          >
            Agendar Revisão
          </a>
        </div>

        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
          {services.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col gap-4 bg-card p-6 md:p-8">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="text-lg font-bold tracking-tight">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
