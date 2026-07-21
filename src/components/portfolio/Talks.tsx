import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { SectionHeading } from "./SectionHeading";
import talk1 from "@/assets/talk-1.jpg";
import talk2 from "@/assets/talk-2.jpg";
import talk3 from "@/assets/talk-3.jpg";

const talks = [
  {
    img: talk1,
    caption: "Keynote · TechSummit São Paulo",
    date: "March 2025",
    description:
      "Opening keynote for the TechSummit São Paulo main stage, speaking to over 2,000 engineers, researchers and students about the future of clinical AI in Latin America. I shared field lessons from deploying triage models in public hospitals and the ethical guardrails every ML team should ship with their code.",
  },
  {
    img: talk2,
    caption: "Guest Lecture · University Auditorium",
    date: "November 2024",
    description:
      "Invited by the Faculty of Medicine to lecture graduate students on Biomedical Informatics as a career path. We walked through real case studies — from a research prototype to a hospital-integrated product — and closed with a hands-on Q&A on how to break into the field from either medicine or engineering.",
  },
  {
    img: talk3,
    caption: "Women in Tech Panel · Global Summit",
    date: "June 2024",
    description:
      "Joined an international panel of founders and engineers discussing representation, mentorship and building healthtech that includes everyone. My focus: how diverse teams design better clinical products, and what allyship looks like beyond the hiring pipeline.",
  },
];

export function Talks() {
  const [open, setOpen] = useState<number | null>(null);
  const active = open === null ? null : talks[open];

  return (
    <section id="talks" className="py-28 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="04 · On Stage"
          title="Talks & speaking"
          description="A few moments from the stages I've had the privilege to share. Click any photo to see the story behind it."
        />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {talks.map((t, i) => (
            <button
              key={i}
              onClick={() => setOpen(i)}
              className="group text-left glass-card rounded-2xl overflow-hidden hover:border-primary-glow/60 transition-all hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={t.img}
                  alt={t.caption}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute top-4 right-4 h-9 w-9 rounded-full glass-card grid place-items-center opacity-0 group-hover:opacity-100 transition">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 3h6v6M14 10l7-7M9 21H3v-6M10 14l-7 7" />
                  </svg>
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs uppercase tracking-wider text-primary-glow">{t.date}</div>
                <div className="mt-2 font-display text-lg font-semibold">{t.caption}</div>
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
