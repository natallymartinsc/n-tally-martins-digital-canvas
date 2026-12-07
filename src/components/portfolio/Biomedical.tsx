import { SectionHeading } from "./SectionHeading";

const pillars = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
      </svg>
    ),
    title: "Backend & System Integrations",
    body: "Designing and maintaining backend services and REST APIs using C# and .NET, with focus on scalability, performance, reliability and seamless system integration.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20zM2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" />
      </svg>
    ),
    title: "Full-Stack Development",
    body: "Building end-to-end solutions with .NET, Angular and TypeScript. Leading front-end development of a greenfield internal platform — from UI design and implementation to backend API integration — driving automation and improving operational efficiency.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
      </svg>
    ),
    title: "Quality & DevSecOps",
    body: "Applying best practices in automated testing (NUnit, Jasmine), code quality with SonarQube and observability to ensure system reliability, security and continuous improvement.",
  },
];

export function Biomedical() {
  return (
    <section id="biomedical" className="py-28 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[140px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="02 · Focus Area"
          title="Enterprise Software Engineering"
          description="Building scalable, reliable enterprise applications at Dell Technologies — from backend services and system integrations to full-stack platforms that power business-critical workflows like contracts, billing and client management."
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
      </div>
    </section>
  );
}
