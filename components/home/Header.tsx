import Link from "next/link";
import { MapPinIcon } from "@/components/ui/icons";

export default function Header() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-forest-600 via-forest-700 to-forest-900 pb-28 pt-6 text-white sm:pt-8">
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 left-1/3 h-48 w-48 rounded-full bg-forest-400/20 blur-3xl" />

      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <div>
          <p className="text-sm text-white/70">Good morning,</p>
          <h1 className="mt-0.5 text-2xl font-bold sm:text-3xl">
            Explorer <span aria-hidden="true">👋</span>
          </h1>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/15 backdrop-blur">
            <MapPinIcon className="h-3.5 w-3.5 text-sun" />
            Bardiya National Park
          </span>
        </div>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-1 rounded-full bg-white/10 p-1 text-sm font-medium ring-1 ring-white/15 backdrop-blur md:flex">
            <Link
              href="/"
              className="rounded-full bg-white px-4 py-1.5 text-forest-800"
            >
              Home
            </Link>
            <span className="px-4 py-1.5 text-white/80">Routes</span>
            <span className="px-4 py-1.5 text-white/80">Local</span>
            <span className="px-4 py-1.5 text-white/80">Profile</span>
          </nav>

          <div
            className="flex h-12 w-12 items-center justify-center rounded-full bg-sun text-2xl shadow-lg ring-2 ring-white/30"
            aria-hidden="true"
          >
            🧑🏽
          </div>
        </div>
      </div>
    </header>
  );
}
