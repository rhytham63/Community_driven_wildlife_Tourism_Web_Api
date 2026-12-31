import {
  BinocularsIcon,
  CameraIcon,
  ChatIcon,
  CompassIcon,
} from "@/components/ui/icons";

const features = [
  {
    title: "AI Photo ID",
    desc: "Snap a photo and identify the species instantly.",
    Icon: CameraIcon,
    tint: "bg-[#FDF1DC] text-[#C98A2B]",
  },
  {
    title: "Local Knowledge",
    desc: "Stories and sightings shared by local peoples.",
    Icon: ChatIcon,
    tint: "bg-[#E3EEF7] text-[#3F7EA6]",
  },
  {
    title: "Eco-Routing",
    desc: "Low-impact trails that protect habitats.",
    Icon: CompassIcon,
    tint: "bg-[#FBE7DD] text-[#C9663B]",
  },
  {
    title: "Sighting Predictor",
    desc: "Forecast where animals are most likely seen.",
    Icon: BinocularsIcon,
    tint: "bg-[#E7F0E2] text-[#3F7D4E]",
  },
];

export default function ExploreFeatures() {
  return (
    <section>
      <h2 className="text-lg font-bold text-ink">Explore features</h2>
      <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {features.map(({ title, desc, Icon, tint }) => (
          <div
            key={title}
            className="rounded-2xl bg-cream-soft p-5 ring-1 ring-forest-900/5 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-forest-950/5"
          >
            <span
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${tint}`}
            >
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-3 font-bold text-ink">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
