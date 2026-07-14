// app/page.tsx
import FloatingBackground from "@/components/FloatingBackground";
import Hero from "@/components/Hero";
import GreetingCards from "@/components/GreetingCards";
import OpenLetterButton from "@/components/OpenLetterButton";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-gradient-to-b from-blush-50 via-blush-100 to-cream">
      <div className="grain-overlay absolute inset-0" />
      <FloatingBackground variant="blush" />

      <div className="relative">
        <Hero />
        <GreetingCards />
        <OpenLetterButton />
      </div>
    </main>
  );
}
