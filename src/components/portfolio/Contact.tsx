import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { SectionHeading } from "./SectionHeading";

const EMAIL = "natallymartinsdacosta@gmail.com";

const schema = z.object({
  name: z.string().trim().min(1, "Please tell me your name").max(100),
  email: z.string().trim().email("That doesn't look like a valid email").max(255),
  subject: z.string().trim().min(1, "Add a short subject").max(150),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(2000),
});

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.4v1.56h.05c.47-.89 1.63-1.83 3.36-1.83 3.6 0 4.27 2.37 4.27 5.45v6.27zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: `mailto:${EMAIL}`,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((iss) => {
        if (iss.path[0]) fieldErrors[iss.path[0] as string] = iss.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSending(true);

    const body = `Hi Nátally,%0D%0A%0D%0A${encodeURIComponent(result.data.message)}%0D%0A%0D%0A— ${encodeURIComponent(
      result.data.name,
    )} (${encodeURIComponent(result.data.email)})`;
    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(result.data.subject)}&body=${body}`;
    window.location.href = mailto;

    setTimeout(() => {
      setSending(false);
      toast.success("Opening your email client…", {
        description: "If it doesn't open, write to me directly at " + EMAIL,
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 400);
  };

  const field =
    "w-full rounded-xl bg-input/50 border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary-glow focus:ring-2 focus:ring-primary-glow/30 transition";

  return (
    <section id="contact" className="py-28 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="06 · Contact"
          title="Let's build something meaningful"
          description="Whether it's a collaboration, a talk invitation, or just a good conversation about health and tech — my inbox is open."
        />

        <div className="mt-16 grid lg:grid-cols-[1fr_1.4fr] gap-10">
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-8">
              <div className="text-xs uppercase tracking-[0.3em] text-primary-glow">Email me at</div>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-3 block font-display text-2xl font-semibold hover:text-primary-glow transition break-all"
              >
                {EMAIL}
              </a>
            </div>

            <div className="glass-card rounded-2xl p-8">
              <div className="text-xs uppercase tracking-[0.3em] text-primary-glow">
                Find me elsewhere
              </div>
              <div className="mt-4 flex flex-col gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-border p-4 hover:border-primary-glow/60 hover:bg-primary/5 transition"
                  >
                    <span className="h-10 w-10 rounded-lg bg-primary/20 grid place-items-center text-primary-glow group-hover:bg-primary/40 transition">
                      {s.icon}
                    </span>
                    <div className="flex-1">
                      <div className="font-medium">{s.label}</div>
                      <div className="text-xs text-muted-foreground">Say hi</div>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground group-hover:text-primary-glow transition">
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={onSubmit} className="glass-card rounded-2xl p-8 space-y-5" noValidate>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground">
                  Your name
                </label>
                <input
                  className={field}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ada Lovelace"
                  maxLength={100}
                />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground">
                  Email
                </label>
                <input
                  type="email"
                  className={field}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  maxLength={255}
                />
                {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">
                Subject
              </label>
              <input
                className={field}
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Collaboration on…"
                maxLength={150}
              />
              {errors.subject && <p className="mt-1 text-xs text-destructive">{errors.subject}</p>}
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">
                Message
              </label>
              <textarea
                rows={6}
                className={`${field} resize-none`}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me a little about what you have in mind…"
                maxLength={2000}
              />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] hover:scale-[1.02] transition-transform disabled:opacity-60"
            >
              {sending ? "Opening email…" : "Send message"}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
