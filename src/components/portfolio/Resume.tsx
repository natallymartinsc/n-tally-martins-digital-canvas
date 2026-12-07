import { SectionHeading } from "./SectionHeading";
import aboutMeImg from "@/assets/aboutMe.jpg";

export function Resume() {
  return (
    <section id="resume" className="py-28 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="01 · About me" title="A little about me" />

        <div className="mt-16 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-12 items-center">
          <div className="relative mx-auto max-w-sm w-full">
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/40 to-primary-glow/20 blur-2xl rounded-3xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl glow-border">
              <img
                src={aboutMeImg}
                alt="Nátally Martins"
                loading="lazy"
                width={1024}
                height={1024}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 glass-card rounded-2xl px-5 py-3">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Working at</div>
              <div className="font-display font-semibold">Dell Technologies</div>
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              I'm <span className="text-foreground font-medium">Nátally Martins</span> — a
              Full Stack Software Engineer at Dell Technologies with a strong focus on
              backend development, system integrations and scalable enterprise
              applications supporting business-critical workflows such as contracts,
              billing and client management.
            </p>
            <p>
              I love challenges — the kind that push you to learn something new in a
              weekend and ship it before the clock runs out. That's why one of my
              favorite hobbies is participating in hackathons: there's nothing like the
              energy of building something from scratch with a great team under pressure.
            </p>
            <p>
              I collaborate with international cross-functional teams, lead front-end
              development of greenfield internal platforms and I'm the Development
              Committee Lead for FY27 at Dell's IT Development Program (ITDP).
            </p>

            <div className="pt-4 flex flex-wrap gap-2">
              {[
                "C#",
                ".NET",
                "Java",
                "Python",
                "TypeScript",
                "Angular",
                "React",
                "Node.js",
                "SQL",
                "Kafka",
                "RabbitMQ",
                "Git",
                "CI/CD",
                "SonarQube",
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
