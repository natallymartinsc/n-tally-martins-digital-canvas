import { type ReactNode } from "react";
import { SectionHeading } from "./SectionHeading";
import paperImg from "@/assets/paper.png";
import yaleCert from "@/assets/yale - certificado.png";
import techDropImg from "@/assets/WhatsApp Image 2026-12-06 at 22.46.05.jpeg";

interface CardProps {
  img: string;
  alt: string;
  children: ReactNode;
  href?: string;
}

function AcademicCard({ img, alt, children, href }: CardProps) {
  const Wrapper = href ? "a" : "div";
  const linkProps = href ? { href, target: "_blank", rel: "noreferrer" } : {};

  return (
    <Wrapper
      {...linkProps}
      className="group glass-card rounded-2xl overflow-hidden hover:border-primary-glow/60 transition-all hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={img}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
      </div>
      <div className="p-8">{children}</div>
    </Wrapper>
  );
}

function Badge({ label, detail }: { label: string; detail: string }) {
  return (
    <div className="flex items-center gap-3 text-xs uppercase tracking-wider">
      <span className="text-primary-glow">{label}</span>
      <span className="h-1 w-1 rounded-full bg-primary-glow" />
      <span className="text-muted-foreground">{detail}</span>
    </div>
  );
}

export function Academic() {
  return (
    <section id="academic" className="py-28 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="03 · Academic"
          title="Research & certifications"
          description="My published research and academic experiences that shaped the way I think about technology and its impact."
        />

        <div className="mt-16 grid lg:grid-cols-3 gap-8">
          <AcademicCard
            img={paperImg}
            alt="ERAMIA-RS Paper"
            href="https://doi.org/10.5753/eramiars.2026.35742"
          >
            <Badge label="Published Paper" detail="2026" />
            <h3 className="mt-4 font-display text-2xl font-semibold leading-tight">
              A Patient-Wise Comparison of ConvNeXt-Tiny and DeiT-Tiny Distilled for
              Oral Lesion Classification
            </h3>
            <div className="mt-4 text-sm text-muted-foreground">
              <span className="text-foreground font-medium">Nátally Martins da Costa</span>,
              Dieine Estela Bernieri Schiavon de Andrade
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              II ERAMIA-RS · Porto Alegre/RS · SBC
            </div>
            <div className="mt-5 inline-flex items-center gap-2 text-sm text-primary-glow group-hover:underline underline-offset-4">
              Read paper
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </div>
          </AcademicCard>

          <AcademicCard img={yaleCert} alt="Yale Global Health Certificate">
            <Badge label="Certificate" detail="Yale University" />
            <h3 className="mt-4 font-display text-2xl font-semibold leading-tight">
              Yale Global Health — Students United for Regional and Global Education
            </h3>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Participated in the SURGE project by Yale Global Health, focused on
              regional and global health education, connecting students from around the
              world to address real health challenges.
            </p>
          </AcademicCard>

          <AcademicCard img={techDropImg} alt="Tech Drop at Dell Technologies — Explainable AI">
            <Badge label="Tech Drop" detail="Dell Technologies" />
            <h3 className="mt-4 font-display text-2xl font-semibold leading-tight">
              Explainable AI
            </h3>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Internal tech talk at Dell Technologies on Explainable AI — exploring
              how to make machine learning models more transparent, interpretable and
              trustworthy for real-world applications.
            </p>
          </AcademicCard>
        </div>
      </div>
    </section>
  );
}
