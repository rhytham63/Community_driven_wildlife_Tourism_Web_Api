import { BinocularsIcon } from "@/components/ui/icons";
import { Rhino } from "@/components/illustrations/Animals";

const bars = [
  { name: "Tiger", emoji: "🐅", pct: 36, color: "bg-[#E08A3C]" },
  { name: "Gharial", emoji: "🐊", pct: 36, color: "bg-forest-400" },
  { name: "Leopard", emoji: "🐆", pct: 36, color: "bg-forest-700" },
];

export default function SightingPredictor() {
  return (
    <section className="rounded-3xl bg-white p-5 shadow-xl shadow-forest-950/5 ring-1 ring-forest-900/5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-base font-bold text-ink sm:text-lg">
          <BinocularsIcon className="h-5 w-5 text-forest-700" />
          Smart Sighting Predictor
        </h2>
        <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-700 ring-1 ring-forest-600/10">
          Today
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-4 rounded-2xl bg-forest-50/80 p-4 ring-1 ring-forest-600/10 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white ring-1 ring-forest-900/5">
            <Rhino className="h-11 w-auto" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-forest-600">
              Greater One-horned
            </p>
            <h3 className="text-lg font-bold text-ink">Rhino</h3>
            <p className="mt-0.5 text-xs text-muted">
              Best chance: 6:30–8:00 AM
            </p>
            <p className="text-xs text-muted">Riverside zone</p>
          </div>
        </div>

        <div className="flex items-baseline gap-1.5 sm:flex-col sm:items-end sm:gap-0">
          <span className="text-4xl font-extrabold tracking-tight text-forest-700">
            82%
          </span>
          <span className="text-xs text-muted sm:hidden">sighting chance</span>
        </div>
      </div>

      <ul className="mt-4 space-y-3">
        {bars.map((bar) => (
          <li key={bar.name} className="flex items-center gap-3">
            <span className="inline-flex w-24 items-center gap-2 text-sm font-medium text-ink">
              <span aria-hidden="true">{bar.emoji}</span>
              {bar.name}
            </span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-forest-900/10">
              <div
                className={`h-full rounded-full ${bar.color}`}
                style={{ width: `${bar.pct}%` }}
              />
            </div>
            <span className="w-10 text-right text-sm font-semibold text-ink">
              {bar.pct}%
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
