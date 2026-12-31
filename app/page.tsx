import Header from "@/components/home/Header";
import SightingPredictor from "@/components/home/SightingPredictor";
import ExploreFeatures from "@/components/home/ExploreFeatures";
import EcoRoute from "@/components/home/EcoRoute";
import RecentSightings from "@/components/home/RecentSightings";
import BottomNav from "@/components/home/BottomNav";

export default function Home() {
  return (
    <div className="min-h-screen bg-cream pb-28 md:pb-12">
      <Header />

      <main className="relative z-10 mx-auto -mt-20 w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start">
          <div className="space-y-6">
            <SightingPredictor />
            <ExploreFeatures />
            <EcoRoute />
          </div>
          <RecentSightings />
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
