import { CheckIcon } from "@/components/ui/icons";

const sightings = [
  {
    title: "Rhino near Laal Mati",
    meta: "Shared by Guide Ram · 25 mins ago",
    verified: true,
    emoji: "🦏",
    tint: "bg-forest-100",
  },
  {
    title: "Tiger tracks near Khata Corridor",
    meta: "Shared by Nature Guide Sita · 1 hr ago",
    verified: true,
    emoji: "🐅",
    tint: "bg-[#FDF1DC]",
  },
  {
    title: "Gharial basking on the Rapti bank",
    meta: "Shared by Community Reporter Hari · 2 hrs ago",
    verified: false,
    emoji: "🐊",
    tint: "bg-[#E3EEF7]",
  },
];

export default function RecentSightings() {
  return (
    <section>
      <h2 className="text-lg font-bold text-ink">Recent local sightings</h2>

      <div className="mt-3 space-y-4">
        {sightings.map((sighting) => (
          <article
            key={sighting.title}
            className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm shadow-forest-950/5 ring-1 ring-forest-900/5 transition hover:shadow-md sm:p-5"
          >
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl ${sighting.tint}`}
              aria-hidden="true"
            >
              {sighting.emoji}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-bold text-ink sm:text-[15px]">
                  {sighting.title}
                </h3>
                {sighting.verified ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-forest-100 px-2 py-0.5 text-[11px] font-semibold text-forest-700">
                    <CheckIcon className="h-3 w-3" />
                    Verified
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-xs text-muted sm:text-[13px]">
                {sighting.meta}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
