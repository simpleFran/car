export type VehicleCategory = "SUVs" | "Hatches" | "Utilitários"

export type FuelType =
  | "Híbrido Leve (MHEV)"
  | "Flex Turbo"
  | "Flex Aspirado"
  | "100% Elétrico"
  | "Diesel"

export type Vehicle = {
  id: string
  name: string
  version: string
  year: string
  category: VehicleCategory
  fuel: FuelType
  tech: string
  engine: string
  transmission: string
  capacity: string
  capacityLabel: string
  price: number
  financedPrice: number
  image: string
  description: string
  highlights: string[]
}

export const WHATSAPP_NUMBER = "5555999990000"

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const vehicles: Vehicle[] = [
  {
    id: "2008-gt",
    name: "Peugeot 2008",
    version: "GT MHEV",
    year: "2027",
    category: "SUVs",
    fuel: "Híbrido Leve (MHEV)",
    tech: "MHEV 12V",
    engine: "1.0 Turbo 200 + 12V (115 cv)",
    transmission: "CVT 7 marchas",
    capacity: "374 L",
    capacityLabel: "Porta-malas",
    price: 154990,
    financedPrice: 149990,
    image: "/images/cars/2008-gt.png",
    description:
      "SUV compacto topo de linha que combina design felino com assistência híbrida leve de 12V para máxima eficiência urbana. Traz painel digital i-Cockpit® 3D, teto solar panorâmico, rodas diamantadas aro 18 e pacote completo de assistência à condução (ADAS) com frenagem autônoma e câmera 360°.",
    highlights: ["i-Cockpit® 3D", "Teto solar panorâmico", "Rodas aro 18 diamantadas", "ADAS + câmera 360°"],
  },
  {
    id: "208-gt",
    name: "Peugeot 208",
    version: "GT MHEV",
    year: "2027",
    category: "Hatches",
    fuel: "Híbrido Leve (MHEV)",
    tech: "MHEV 12V",
    engine: "1.0 Turbo 200 + 12V (115 cv)",
    transmission: "CVT 7 marchas",
    capacity: "265 L",
    capacityLabel: "Porta-malas",
    price: 132990,
    financedPrice: 127990,
    image: "/images/cars/208-gt.png",
    description:
      "Hatch premium de visual arrojado equipado com o conjunto híbrido leve MHEV, que otimiza arrancadas e reduz emissões no trânsito urbano. Destaca-se pelos faróis Full LED com assinatura de garras de leão, teto panorâmico, cluster digital 3D de 10 polegadas e central multimídia i-Connect de 10,3 polegadas.",
    highlights: ["Faróis Full LED", "Teto panorâmico", "Cluster digital 3D 10”", "Multimídia i-Connect 10,3”"],
  },
  {
    id: "e-2008-gt",
    name: "Peugeot E-2008",
    version: "GT 100% Elétrico",
    year: "2026/2027",
    category: "SUVs",
    fuel: "100% Elétrico",
    tech: "ELÉTRICO",
    engine: "Elétrico 158 cv (Bateria 54 kWh)",
    transmission: "Automático 1 marcha",
    capacity: "434 L",
    capacityLabel: "Porta-malas",
    price: 219990,
    financedPrice: 209990,
    image: "/images/cars/e-2008-gt.png",
    description:
      "SUV 100% elétrico importado da Europa que entrega condução silenciosa, zero emissões e aceleração imediata. Oferece acabamento interno sofisticado em Alcântara com costuras contrastantes, iluminação ambiente em 8 cores, teto solar panorâmico e recarga rápida de até 80% em cerca de 30 minutos.",
    highlights: ["Zero emissões", "Acabamento em Alcântara", "Luz ambiente 8 cores", "Recarga rápida 80% em ~30 min"],
  },
  {
    id: "2008-allure",
    name: "Peugeot 2008",
    version: "Allure T200",
    year: "2027",
    category: "SUVs",
    fuel: "Flex Turbo",
    tech: "TURBO 200",
    engine: "1.0 Turbo 200 (115 cv)",
    transmission: "CVT 7 marchas",
    capacity: "374 L",
    capacityLabel: "Porta-malas",
    price: 139990,
    financedPrice: 134990,
    image: "/images/cars/2008-allure.png",
    description:
      "Versão intermediária de alto custo-benefício que equilibra desempenho turbo e pacote tecnológico completo. Conta com câmera 360° (Visiopark), alerta de ponto cego, bancos revestidos em couro com detalhes em tecido, chave presencial e rodas de liga leve aro 17 Karakoy.",
    highlights: ["Câmera 360° Visiopark", "Alerta de ponto cego", "Bancos em couro", "Rodas aro 17 Karakoy"],
  },
  {
    id: "208-allure",
    name: "Peugeot 208",
    version: "Allure T200",
    year: "2027",
    category: "Hatches",
    fuel: "Flex Turbo",
    tech: "TURBO 200",
    engine: "1.0 Turbo 200 (115 cv)",
    transmission: "CVT 7 marchas",
    capacity: "265 L",
    capacityLabel: "Porta-malas",
    price: 116990,
    financedPrice: 111990,
    image: "/images/cars/208-allure.png",
    description:
      "Porta de entrada para a linha turbo automática da marca, unindo agilidade mecânica ao conforto urbano. Inclui volante Sport Drive de diâmetro reduzido, modo de condução Sport, piloto automático, chave presencial keyless e rodas diamantadas de 16 polegadas.",
    highlights: ["Volante Sport Drive", "Modo Sport", "Chave presencial keyless", "Rodas diamantadas aro 16"],
  },
  {
    id: "2008-active",
    name: "Peugeot 2008",
    version: "Active T200",
    year: "2027",
    category: "SUVs",
    fuel: "Flex Turbo",
    tech: "TURBO 200",
    engine: "1.0 Turbo 200 (115 cv)",
    transmission: "CVT 7 marchas",
    capacity: "374 L",
    capacityLabel: "Porta-malas",
    price: 129990,
    financedPrice: 124990,
    image: "/images/cars/2008-active.png",
    description:
      "Configuração de acesso ao SUV da Peugeot que mantém o mesmo conjunto mecânico turbo automático das versões superiores. Ideal para famílias que buscam espaço interno elevado, central multimídia de 10,3 polegadas com espelhamento sem fio, ar-condicionado digital e rodas aro 16 Silom.",
    highlights: ["Multimídia 10,3” sem fio", "Ar-condicionado digital", "Espaço interno elevado", "Rodas aro 16 Silom"],
  },
  {
    id: "208-style",
    name: "Peugeot 208",
    version: "Style 1.0",
    year: "2027",
    category: "Hatches",
    fuel: "Flex Aspirado",
    tech: "FIREFLY 1.0",
    engine: "1.0 Firefly (75 cv)",
    transmission: "Manual 5 marchas",
    capacity: "265 L",
    capacityLabel: "Porta-malas",
    price: 98990,
    financedPrice: 94990,
    image: "/images/cars/208-style.png",
    description:
      "Hatch urbano econômico com visual esportivo exclusivo, equipado com teto solar panorâmico, faróis Full LED e rodas escurecidas de 16 polegadas. Combina baixo consumo de combustível com conectividade completa e acabamento interno diferenciado para o uso diário.",
    highlights: ["Teto solar panorâmico", "Faróis Full LED", "Rodas escurecidas aro 16", "Baixo consumo"],
  },
  {
    id: "expert",
    name: "Peugeot Expert",
    version: "Cargo / Vitré",
    year: "2026/2027",
    category: "Utilitários",
    fuel: "Diesel",
    tech: "DIESEL S10",
    engine: "2.2 Turbo Diesel (150 cv)",
    transmission: "Manual 6 marchas",
    capacity: "6,1 m³ / 1.450 kg",
    capacityLabel: "Volume / Carga",
    price: 218990,
    financedPrice: 210990,
    image: "/images/cars/expert.png",
    description:
      "Utilitário médio moderno projetado para máxima produtividade logística sem abrir mão da ergonomia de passeio. Oferece painel digital, central multimídia, conectividade embarcada via plataforma My Peugeot PRO, controle de estabilidade e cabine versátil para até 3 ocupantes.",
    highlights: ["Painel digital", "My Peugeot PRO", "Controle de estabilidade", "Cabine para 3 ocupantes"],
  },
  {
    id: "boxer",
    name: "Peugeot Boxer",
    version: "Cargo / Minibus",
    year: "2026/2027",
    category: "Utilitários",
    fuel: "Diesel",
    tech: "DIESEL S10",
    engine: "2.2 Turbo Diesel (140 cv)",
    transmission: "Manual 6 marchas",
    capacity: "13 m³ / 1.667 kg",
    capacityLabel: "Volume / Carga",
    price: 269990,
    financedPrice: 261990,
    image: "/images/cars/boxer.png",
    description:
      "O maior utilitário da gama Peugeot no Brasil, atualizado com assistentes modernos de direção, controle de estabilidade adaptativo à carga e assistente de partida em rampa. Disponível tanto para transporte volumoso de mercadorias quanto em configurações executivas de passageiros.",
    highlights: ["Estabilidade adaptativa à carga", "Assistente de rampa", "Versão Minibus executiva", "13 m³ de volume"],
  },
  {
    id: "partner-rapid",
    name: "Peugeot Partner",
    version: "Rapid",
    year: "2026/2027",
    category: "Utilitários",
    fuel: "Flex Aspirado",
    tech: "FIRE EVO 1.4",
    engine: "1.4 Fire EVO (86 cv)",
    transmission: "Manual 5 marchas",
    capacity: "3,3 m³ / 650 kg",
    capacityLabel: "Volume / Carga",
    price: 124990,
    financedPrice: 119990,
    image: "/images/cars/partner-rapid.png",
    description:
      "Furgão compacto urbano que combina a praticidade de carga com itens de conforto de carros de passeio, como direção elétrica, controles de tração e estabilidade e assistente de partida em rampa. Ideal para entregas ágeis no perímetro urbano com baixo custo de manutenção.",
    highlights: ["Direção elétrica", "Controle de tração", "Assistente de rampa", "Baixo custo de manutenção"],
  },
]

export const MONTHLY_RATE = 0.0149

export const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
})

export const brlCents = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function monthlyPayment(principal: number, months: number, rate = MONTHLY_RATE) {
  if (principal <= 0) return 0
  return (principal * rate) / (1 - Math.pow(1 + rate, -months))
}

export function getVehicle(id: string) {
  return vehicles.find((v) => v.id === id) ?? vehicles[0]
}
