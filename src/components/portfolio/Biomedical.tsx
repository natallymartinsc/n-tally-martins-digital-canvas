import { SectionHeading } from "./SectionHeading";

const pillars = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
      </svg>
    ),
    title: "Clinical Data Interoperability",
    body: "Designing FHIR-native pipelines that let hospitals exchange records without losing semantic context — a foundation for safer, faster care.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20zM2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" />
      </svg>
    ),
    title: "Explainable ML in Diagnosis",
    body: "Models that don't just predict — they show their reasoning. From genomic variants to imaging, I focus on tools clinicians can actually trust.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
      </svg>
    ),
    title: "Human-Centered Health Products",
    body: "Turning research into shipped products with the patient at the center — accessible, multilingual, and built with the communities they serve.",
  },
];

export function Biomedical() {
  return (
    <section id="biomedical" className="py-28 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[140px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="03 · Focus Area"
          title="Biomedical Informatics"
          description="Biomedical Informatics sits at the intersection of computer science, medicine and data — the science of turning health information into insight. It's how a line of code can shorten a diagnosis, personalize a treatment, or make care reachable for someone who never had it."
          align="center"
        />

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-8 hover:-translate-y-1 hover:border-primary-glow/60 transition-all"
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-primary-glow grid place-items-center text-primary-foreground">
                {p.icon}
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 glass-card rounded-3xl p-8 md:p-12 grid md:grid-cols-[1fr_2fr] gap-8 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary-glow">
              Currently building
            </div>
            <h3 className="mt-3 font-display text-3xl font-bold">Where research meets code</h3>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            I'm actively working on a suite of open tools that bring reproducible ML
            workflows to clinical research groups — from data ingestion and de-identification
            to model auditing and deployment. Some of these projects are the same ones
            featured in <a href="#academic" className="text-primary-glow underline underline-offset-4">Academic</a> and{" "}
            <a href="#awards" className="text-primary-glow underline underline-offset-4">Awards</a> —
            proof that good ideas travel across contexts.
          </p>
        </div>
      </div>
    </section>
  );
}
