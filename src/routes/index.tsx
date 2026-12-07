import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Academic } from "@/components/portfolio/Academic";
import { Awards } from "@/components/portfolio/Awards";
import { Biomedical } from "@/components/portfolio/Biomedical";
import { Resume } from "@/components/portfolio/Resume";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Resume />
        <Biomedical />
        <Academic />
        <Awards />
      </main>
      <Footer />
      <Toaster position="bottom-right" />
    </div>
  );
}
