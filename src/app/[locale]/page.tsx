// src/app/[locale]/page.tsx
import Hero from "@/components/home/Hero";
import Products from "@/components/home/Products";
import WhyBoruf from "@/components/home/WhyBoruf";
import FounderStory from "@/components/home/FounderStory";
import Industries from "@/components/home/Industries";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <Products />
      <WhyBoruf />
      <FounderStory />
      <Industries />
      <CTA />
    </main>
  );
}