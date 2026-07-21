import { SectionHeading } from "./SectionHeading";
import portrait from "@/assets/portrait.jpg";

export function Resume() {
  return (
    <section id="resume" className="py-28 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="05 · Summary" title="A little about me" />

        <div className="mt-16 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-12 items-center">
          <div className="relative mx-auto max-w-sm w-full">
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/40 to-primary-glow/20 blur-2xl rounded-3xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl glow-border">
              <img
                src={portrait}
                alt="Nátally Martins"
                loading="lazy"
                width={1024}
                height={1024}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 glass-card rounded-2xl px-5 py-3">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Based in</div>
              <div className="font-display font-semibold">Brazil · Remote</div>
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              I'm <span className="text-foreground font-medium">Nátally Martins</span> — a
              Full Stack Software Engineer who fell in love with medicine through data.
              My work lives at the intersection of clinical research and shipped
              software: reproducible pipelines, thoughtful interfaces, and models that
              respect the people they serve.
            </p>
            <p>
              Over the past years I've been fortunate to publish, speak, and win a few
              trophies alongside brilliant teams — but the moments I treasure most are
              the ones where a line of code translated into someone getting seen, heard,
              or cared for a little sooner.
            </p>
            <p>
              Beyond the terminal, I mentor women stepping into tech, contribute to
              open-source healthcare projects, and refuse to write documentation without
              a good espresso.
            </p>

            <div className="pt-4 flex flex-wrap gap-2">
              {[
                "TypeScript",
                "React",
                "Python",
                "PyTorch",
                "FHIR",
                "PostgreSQL",
                "AWS",
                "Node.js",
                "Clinical NLP",
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-primary-glow/30 bg-primary/10 px-3 py-1 text-xs text-primary-glow"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
