import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";
import { SectionHeading } from "./SectionHeading";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
interface Award {
  place: string;
  event: string;
  project: string;
  org: string;
  date: string;
  img?: string;
}

import isfTehImg from "@/assets/ISfTEHGold.png";
import mitImg from "@/assets/MITHackingMedicine.png";
import santaCasaImg from "@/assets/SantaCasa.png";
import educathon1Img from "@/assets/1educathon.png";
import educathon2Img from "@/assets/2educathon.jpg";

const awards: Award[] = [
  {
    place: "Gold Medal",
    event: "ISfTeH Student Contest Award Session",
    project:
      "Digitizing Legacy Analog ECG Devices and Comparing Deep Learning Architectures for ECG Analysis and Clinical Triage at Hospital Santa Casa de Porto Alegre.",
    org: "ISfTeH — International Society for Telemedicine & eHealth",
    date: "2026",
    img: isfTehImg,
  },
  {
    place: "2nd Place",
    event: "Health Innovation Challenge",
    project:
      "Proposed an AI model for automated ECG analysis — identifying cardiac alterations and inserting patients into a priority list for specialist review, reducing diagnostic response time at Santa Casa de Misericórdia.",
    org: "UFCSPA · Sebrae-RS · Santa Casa de Misericórdia",
    date: "Jun 2026",
    img: santaCasaImg,
  },
  {
    place: "Participant",
    event: "MIT Hacking Medicine",
    project:
      "17-hour healthcare hackathon at Hospital Israelita Albert Einstein — building solutions at the intersection of medicine and technology.",
    org: "MIT · Einstein · eretz.bio",
    date: "Oct–Nov 2026",
    img: mitImg,
  },
  {
    place: "1st Place",
    event: "1st Educathon UFCSPA",
    project:
      "Developed innovative solutions to improve accessibility in the teaching and learning process, focused on the environments of UFCSPA and Santa Casa de Misericórdia.",
    org: "PROEXT — UFCSPA",
    date: "2026",
    img: educathon1Img,
  },
  {
    place: "1st Place",
    event: "2nd Educathon UFCSPA",
    project:
      "Built a platform for mapping neurodivergent students and their learning needs — including those without formal diagnoses — to help institutions implement more effective educational strategies.",
    org: "PROEXT — UFCSPA",
    date: "2026",
    img: educathon2Img,
  },
];

export function Awards() {
  const autoplay = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true }),
  );

  return (
    <section id="awards" className="py-28 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="04 · Hackathon Prizes"
          title="Hackathon prizes & honors"
        />

        <div className="mt-16">
          <Carousel
            opts={{ align: "start", loop: true }}
            plugins={[autoplay.current]}
            className="w-full"
          >
            <CarouselContent className="-ml-6">
              {awards.map((a, i) => (
                <CarouselItem key={i} className="pl-6 md:basis-1/2">
                  <div className="group relative glass-card rounded-2xl overflow-hidden hover:border-primary-glow/60 transition-all hover:-translate-y-1 h-full">
                    {a.img && (
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <img
                          src={a.img}
                          alt={a.event}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                        <div className="absolute top-4 left-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground">
                          {a.place}
                        </div>
                      </div>
                    )}
                    <div className="relative p-6">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="relative">
                        {!a.img && (
                          <div className="flex items-center justify-between">
                            <span className="text-xs uppercase tracking-[0.2em] text-primary-glow">
                              {a.place}
                            </span>
                            <span className="text-xs text-muted-foreground">{a.date}</span>
                          </div>
                        )}
                        {a.img && (
                          <div className="flex items-center justify-end">
                            <span className="text-xs text-muted-foreground">{a.date}</span>
                          </div>
                        )}
                        <div className="mt-3 flex items-center gap-3">
                          <svg
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            className="text-primary-glow shrink-0"
                          >
                            <path d="M6 3h12v3a6 6 0 01-12 0V3z" />
                            <path d="M9 21h6M12 15v6M4 4H2v2a4 4 0 004 4M20 4h2v2a4 4 0 01-4 4" />
                          </svg>
                          <h3 className="font-display text-2xl font-semibold leading-tight">
                            {a.event}
                          </h3>
                        </div>
                        <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                          {a.project}
                        </p>
                        <div className="mt-6 pt-4 border-t border-border text-xs text-muted-foreground">
                          {a.org}
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4 md:-left-6 border-primary-glow/40 text-primary-glow hover:bg-primary/20 hover:text-primary-glow" />
            <CarouselNext className="-right-4 md:-right-6 border-primary-glow/40 text-primary-glow hover:bg-primary/20 hover:text-primary-glow" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
