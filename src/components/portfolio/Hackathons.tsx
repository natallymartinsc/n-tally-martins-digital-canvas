import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { SectionHeading } from "./SectionHeading";
import hack1 from "@/assets/talk-1.jpg";
import hack2 from "@/assets/talk-2.jpg";
import hack3 from "@/assets/talk-3.jpg";

const hackathons = [
  {
    img: hack1,
    caption: "NASA Space Apps Challenge",
    date: "2024",
    result: "2nd Place",
    description:
      "48 hours to build something that could help real space missions. Our team developed OrbitCare — a telemedicine solution designed for isolated crews in extreme environments. The pressure, the teamwork and presenting at 3 AM with barely any sleep — that's what makes it unforgettable.",
  },
  {
    img: hack2,
    caption: "Women in Tech Global Hack",
    date: "2024",
    result: "Winner",
    description:
      "Built Genome Explorer — a visual analytics tool for variant discovery — alongside an incredible team of women in tech. This hackathon was about more than code: it was about representation and proving that diverse teams build better products.",
  },
  {
    img: hack3,
    caption: "HealthTech Hackathon",
    date: "2025",
    result: "1st Place",
    description:
      "Developed MediBridge — an AI-powered triage system for underserved clinics. From ideation to working prototype in a single weekend. The kind of challenge that reminds me why I fell in love with building things under pressure.",
  },
];

export function Hackathons() {
  const [open, setOpen] = useState<number | null>(null);
  const active = open === null ? null : hackathons[open];

  return (
    <section id="hackathons" className="py-28 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="02 · Hackathons"
          title="Building under pressure"
          description="There's nothing like the energy of a hackathon — a tight deadline, a great team and an idea that needs to exist by morning. Here are some of my favorites."
        />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hackathons.map((h, i) => (
            <button
              key={i}
              onClick={() => setOpen(i)}
              className="group text-left glass-card rounded-2xl overflow-hidden hover:border-primary-glow/60 transition-all hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={h.img}
                  alt={h.caption}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute top-4 left-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground">
                  {h.result}
                </div>
                <div className="absolute top-4 right-4 h-9 w-9 rounded-full glass-card grid place-items-center opacity-0 group-hover:opacity-100 transition">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 3h6v6M14 10l7-7M9 21H3v-6M10 14l-7 7" />
                  </svg>
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs uppercase tracking-wider text-primary-glow">{h.date}</div>
                <div className="mt-2 font-display text-lg font-semibold">{h.caption}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-5xl p-0 overflow-hidden bg-surface-elevated border-primary-glow/30">
          {active && (
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-square md:aspect-auto">
                <img
                  src={active.img}
                  alt={active.caption}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-6 left-6 rounded-full bg-primary/90 px-4 py-1.5 text-sm font-medium text-primary-foreground">
                  {active.result}
                </div>
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <div className="text-xs uppercase tracking-[0.3em] text-primary-glow">
                  {active.date}
                </div>
                <DialogTitle className="mt-3 font-display text-3xl font-bold">
                  {active.caption}
                </DialogTitle>
                <DialogDescription className="mt-5 text-base text-muted-foreground leading-relaxed">
                  {active.description}
                </DialogDescription>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
