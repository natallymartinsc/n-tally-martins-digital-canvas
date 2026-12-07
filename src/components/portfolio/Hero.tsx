import { useEffect, useState } from "react";
import portrait from "@/assets/portrait.jpg";

const PHRASES = [
  "Nátally Martins",
  "a Full Stack Software Engineer",
  "building at Dell Technologies",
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
      {/* Decorative gradient blob — very subtle */}
      <div className="absolute -top-40 -right-40 h-[320px] w-[320px] rounded-full bg-primary/[0.04] blur-[160px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center w-full">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-glow animate-pulse" />
            Portfolio · 2026
          </div>

          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-foreground">
            Hello, I'm
            <br />
            <span className="inline-block min-h-[1.2em] text-primary">
              {typed}
              <span className="animate-blink text-primary">|</span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed">
            Full-Stack Software Engineer focused on backend development, system
            integrations and scalable enterprise applications. Powered by curiosity,
            deadlines and a mass amount of coffee.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#biomedical"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition"
            >
              Explore my work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/natallymartins/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-primary-glow hover:text-primary-glow transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.4v1.56h.05c.47-.89 1.63-1.83 3.36-1.83 3.6 0 4.27 2.37 4.27 5.45v6.27zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
              </svg>
              LinkedIn
            </a>
          </div>

        </div>
        <div className="relative hidden lg:block">
          <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 to-primary-glow/20 blur-3xl rounded-full pointer-events-none" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border">
            <img
              src={portrait}
              alt="Nátally Martins"
              width={1024}
              height={1024}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

