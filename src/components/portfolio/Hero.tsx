import { useEffect, useState } from "react";

const PHRASES = [
  "Nátally Martins",
  "a Full Stack Software Engineer",
  "a Biomedical Informatics researcher",
];

function useTyping(words: string[], typeSpeed = 90, deleteSpeed = 45, pause = 1600) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setI((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            deleting
              ? current.substring(0, text.length - 1)
              : current.substring(0, text.length + 1),
          );
        },
        deleting ? deleteSpeed : typeSpeed,
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, i, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

export function Hero() {
  const typed = useTyping(PHRASES);

  return (
    <section id="top" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute -top-24 -right-24 h-[500px] w-[500px] rounded-full bg-primary/30 blur-[120px] animate-float pointer-events-none" />
      <div className="absolute bottom-0 -left-24 h-[400px] w-[400px] rounded-full bg-primary-glow/20 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center w-full">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-glow/30 bg-primary/10 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-primary-glow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-glow animate-pulse" />
            Portfolio · 2026
          </div>

          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
            Hello, I'm
            <br />
            <span className="text-gradient inline-block min-h-[1.2em]">
              {typed}
              <span className="animate-blink text-primary-glow">|</span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed">
            Bridging software engineering and healthcare through code. I build systems
            that turn complex biomedical data into human-centered decisions — one
            elegant line at a time.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#biomedical"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] hover:scale-[1.02] transition-transform"
            >
              Explore my work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-primary-glow hover:text-primary-glow transition"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 max-w-md">
            {[
              { n: "5+", l: "Years coding" },
              { n: "10+", l: "Awards & prizes" },
              { n: "20+", l: "Talks & papers" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-3xl font-display font-bold text-gradient">{s.n}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div className="relative hidden lg:block">
          <div className="relative aspect-square rounded-3xl overflow-hidden glow-border animate-float">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-transparent to-primary-glow/30" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <div className="font-display text-8xl font-bold text-gradient">NM</div>
                <div className="mt-4 text-sm uppercase tracking-[0.4em] text-muted-foreground">
                  Code · Care · Curiosity
                </div>
              </div>
            </div>
            <div className="absolute top-6 left-6 h-2 w-2 rounded-full bg-primary-glow" />
            <div className="absolute bottom-6 right-6 h-2 w-2 rounded-full bg-primary-glow" />
          </div>
          <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl px-5 py-3 text-xs uppercase tracking-wider">
            <span className="text-primary-glow">●</span> Available for collaboration
          </div>
        </div>
      </div>
    </section>
  );
}
