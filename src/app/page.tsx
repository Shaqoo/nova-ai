import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { AIChatDemo } from "@/components/AIChatDemo";
import { TrustedAndFAQ } from "@/components/TrustedAndFAQ";
import { Pricing } from "@/components/Pricing";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import { CursorGlow } from "@/components/CursorGlow";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-x-hidden">
      <CursorGlow />
      <Navbar />
      <Hero />
      <TrustedAndFAQ />
      <Features />
      <AIChatDemo />
      <Pricing />
      <Testimonials />
      <Footer />
    </main>
  );
}
