import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { QuickNav } from "@/components/layout/quick-nav"
import { Hero } from "@/components/sections/hero"
import { Highlights } from "@/components/sections/highlights"
import { ShuttleInfo } from "@/components/sections/shuttle-info"
import { Schedule } from "@/components/sections/schedule"
import { MeetingLocations } from "@/components/sections/meeting-locations"
import { TalentShow } from "@/components/sections/talent-show"
import { Checklist } from "@/components/sections/checklist"
import { FAQ } from "@/components/sections/faq"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Highlights />
        <ShuttleInfo />
        <Schedule />
        <TalentShow />
        <MeetingLocations />
        <Checklist />
        <FAQ />
      </main>
      <Footer />
      <QuickNav />
    </div>
  )
}
