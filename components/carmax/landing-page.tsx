"use client"

import { useState } from "react"
import { vehicles, type Vehicle } from "@/lib/vehicles"
import { SiteHeader } from "./site-header"
import { HeroCarousel } from "./hero-carousel"
import { Inventory, type CategoryFilter } from "./inventory"
import { VehicleDrawer } from "./vehicle-drawer"
import { FinanceCalculator } from "./finance-calculator"
import { ServicesSection } from "./services-section"
import { SiteFooter } from "./site-footer"

function scrollToSection(id: string) {
  requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }))
}

export function LandingPage() {
  const [category, setCategory] = useState<CategoryFilter>("Todos")
  const [simVehicleId, setSimVehicleId] = useState(vehicles[0].id)
  const [detailVehicle, setDetailVehicle] = useState<Vehicle | null>(null)

  function simulate(vehicleId: string) {
    setSimVehicleId(vehicleId)
    setDetailVehicle(null)
    scrollToSection("simulador")
  }

  function explore(vehicleId: string) {
    const vehicle = vehicles.find((v) => v.id === vehicleId)
    setCategory("Todos")
    scrollToSection("modelos")
    if (vehicle) window.setTimeout(() => setDetailVehicle(vehicle), 700)
  }

  return (
    <>
      <SiteHeader onLinhaPro={() => setCategory("Utilitários")} />
      <main>
        <HeroCarousel onExplore={explore} onSimulate={simulate} />
        <Inventory category={category} onCategoryChange={setCategory} onDetails={setDetailVehicle} onSimulate={simulate} />
        <FinanceCalculator vehicleId={simVehicleId} onVehicleChange={setSimVehicleId} />
        <ServicesSection />
      </main>
      <SiteFooter />
      <VehicleDrawer vehicle={detailVehicle} onClose={() => setDetailVehicle(null)} onSimulate={simulate} />
    </>
  )
}
