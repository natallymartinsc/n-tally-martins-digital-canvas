import { SectionHeading } from "./SectionHeading";

const awards = [
  {
    place: "1st Place",
    event: "HealthTech Hackathon 2025",
    project: "MediBridge — AI triage for underserved clinics",
    org: "Stanford Medicine X",
  },
  {
    place: "Winner",
    event: "Women in Tech Global Hack",
    project: "Genome Explorer — visual analytics for variant discovery",
    org: "Microsoft & GitHub",
  },
  {
    place: "2nd Place",
    event: "NASA Space Apps Challenge",
    project: "OrbitCare — telemedicine for isolated crews",
    org: "NASA",
  },
  {
    place: "Best UX",
    event: "MIT Hacking Medicine",
    project: "PulsePath — cardiac patient journey",
    org: "MIT",
  },
  {
    place: "Finalist",
    event: "Google Solution Challenge",
    project: "BioLingua — clinical NLP for Portuguese",
    org: "Google Developers",
  },
  {
    place: "1st Place",
    event: "AWS DeepRacer University League",
    project: "Reinforcement learning at 60 fps",
    org: "AWS",
  },
];

export function Awards() {
  return (
    <section id="awards" className="py-28 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="02 · Recognition"
          title="Hackathon prizes & honors"
          description="A trophy shelf built one weekend at a time — with brilliant teammates and even better coffee."
        />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {awards.map((a, i) => (
            <div
              key={i}
              className="group relative glass-card rounded-2xl p-6 overflow-hidden hover:border-primary-glow/60 transition-all hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-primary-glow">
                    {a.place}
                  </span>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary-glow">
                    <path d="M6 3h12v3a6 6 0 01-12 0V3z" />
                    <path d="M9 21h6M12 15v6M4 4H2v2a4 4 0 004 4M20 4h2v2a4 4 0 01-4 4" />
                  </svg>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold leading-tight">
                  {a.event}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">{a.project}</p>
                <div className="mt-6 pt-4 border-t border-border text-xs text-muted-foreground">
                  {a.org}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
