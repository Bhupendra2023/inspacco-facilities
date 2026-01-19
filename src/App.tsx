"use client"
import { Header } from "components/layout/header"
import { FacilityList } from "components/facilities/facility-list"
import { Providers } from "./Providers"
import { ToastWrapper } from "./components/toast-wrapper"

export default function Home() {
  return (
    <Providers>
      <ToastWrapper>
        <div className="min-h-screen bg-background">
          <Header />
          <main className="container mx-auto px-4 py-8">
            <FacilityList />
          </main>
        </div>
      </ToastWrapper>
    </Providers>
  )
}
