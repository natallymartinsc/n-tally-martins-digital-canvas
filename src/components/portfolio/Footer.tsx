export function Footer() {
  return (
    <footer className="border-t border-border py-10 mt-10">
      <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div>
          © {new Date().getFullYear()} Nátally Martins. Crafted with care and{" "}
          <span className="text-primary-glow">♡</span>.
        </div>
        <div className="text-xs uppercase tracking-[0.3em]">Built with React + TypeScript</div>
      </div>
    </footer>
  );
}
