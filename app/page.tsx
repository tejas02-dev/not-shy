import { DailyGrowthSection } from "@/components/DailyGrowthSection";
import { Hero } from "@/components/Hero";
import { InteractiveSimulationSection } from "@/components/InteractiveSimulationSection";
import { Navbar } from "@/components/Navbar";
import { ScreenshotStrip } from "@/components/ScreenshotStrip";
import { WaitlistCTA } from "@/components/WaitlistCTA";
import { Analytics } from "@vercel/analytics/next"
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ScreenshotStrip />
        <DailyGrowthSection />
        <InteractiveSimulationSection />
        <WaitlistCTA />
      </main>
      <Analytics />
    </>
  );
}
