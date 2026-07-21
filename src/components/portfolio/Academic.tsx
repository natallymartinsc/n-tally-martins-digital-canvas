import { SectionHeading } from "./SectionHeading";

const items = [
  {
    year: "2025",
    type: "Journal Article",
    title: "Deep Learning Approaches for Early Cancer Detection in Genomic Data",
    venue: "Journal of Biomedical Informatics",
    tag: "Research",
  },
  {
    year: "2024",
    type: "Conference",
    title: "AMIA Annual Symposium — Speaker & Session Chair",
    venue: "San Francisco, CA",
    tag: "Speaker",
  },
  {
    year: "2024",
    type: "Publication",
    title: "Interoperable Health Records: A FHIR-Native Architecture",
    venue: "IEEE ICHI Proceedings",
    tag: "Research",
  },
  {
    year: "2023",
    type: "Workshop",
    title: "Machine Learning for Clinical NLP",
    venue: "MEDINFO — Sydney, Australia",
    tag: "Facilitator",
  },
  {
    year: "2023",
    type: "Poster",
    title: "Reducing Diagnostic Latency with Explainable AI",
    venue: "HIMSS Global Conference",
    tag: "Research",
  },
];

export function Academic() {
  return (
    <section id="academic" className="py-28 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="01 · Academic"
          title="Papers, conferences & scholarly work"
          description="A curated selection of publications, symposia and workshops I've contributed to across biomedical informatics and software engineering."
        />

        <div className="mt-16 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary-glow/40 to-transparent" />

          <div className="space-y-8">
            {items.map((item, i) => (
              <div
                key={i}
                className={`relative grid md:grid-cols-2 gap-6 items-center ${
                  i % 2 === 0 ? "" : "md:[&>*:first-child]:col-start-2"
                }`}
              >
                <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <div className="glass-card rounded-2xl p-6 hover:border-primary-glow/50 transition-all hover:-translate-y-1">
                    <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-primary-glow">
                      <span>{item.type}</span>
                      <span className="h-1 w-1 rounded-full bg-primary-glow" />
                      <span className="text-muted-foreground">{item.tag}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{item.venue}</p>
                  </div>
                </div>
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-6 flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-background border-2 border-primary-glow grid place-items-center">
                    <div className="h-2 w-2 rounded-full bg-primary-glow" />
                  </div>
                  <span className="md:hidden font-display font-bold text-primary-glow">{item.year}</span>
                </div>
                <div
                  className={`hidden md:block ${
                    i % 2 === 0 ? "text-left pl-12" : "text-right pr-12 md:col-start-1 md:row-start-1"
                  }`}
                >
                  <span className="font-display text-4xl font-bold text-gradient">{item.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
