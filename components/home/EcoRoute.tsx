import { LeafIcon } from "@/components/ui/icons";

const stats = [
  { value: "4.2 km", label: "Distance" },
  { value: "1h 40m", label: "Duration" },
  { value: "Easy", label: "Difficulty" },
];

export default function EcoRoute() {
  return (
    <section>
      <h2 className="text-lg font-bold text-ink">Suggested eco-route</h2>

      <div className="mt-3 rounded-3xl bg-white p-5 shadow-xl shadow-forest-950/5 ring-1 ring-forest-900/5 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-ink">Riverside Walk Loop</h3>
          <span className="rounded-full bg-forest-100 px-3 py-1 text-xs font-semibold text-forest-700">
            Low impact
          </span>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl bg-forest-50 ring-1 ring-forest-600/10">
          <svg
            viewBox="0 0 640 200"
            preserveAspectRatio="xMidYMid slice"
            className="h-40 w-full sm:h-48"
            aria-hidden="true"
          >
            <rect width="640" height="200" fill="#EAF2E5" />
            <circle cx="118" cy="160" r="62" fill="#D5E7CF" />
            <circle cx="420" cy="52" r="46" fill="#D5E7CF" />
            <circle cx="552" cy="156" r="80" fill="#C6DEC0" />
            <circle cx="300" cy="176" r="40" fill="#DDEBD8" />
            <circle cx="510" cy="118" r="34" fill="#9CC49B" />
            <circle cx="212" cy="74" r="22" fill="#B7D5AE" />
            <path
              d="M60 130C150 60 240 150 330 96 420 42 500 110 590 64"
              fill="none"
              stroke="#2F6B4A"
              strokeWidth={4}
              strokeLinecap="round"
              strokeDasharray="1 12"
            />
            <circle cx="60" cy="130" r="8" fill="#2F6B4A" />
            <circle cx="590" cy="64" r="8" fill="#E2A63F" />
          </svg>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-4 border-b border-forest-900/5 pb-5">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-base font-bold text-ink">{stat.value}</p>
              <p className="mt-0.5 text-xs text-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 flex items-center gap-2 text-sm font-medium text-forest-700">
          <LeafIcon className="h-4 w-4" />
          Avoids 3 sensitive nesting zones
        </p>
      </div>
    </section>
  );
}
