// src/app/[locale]/products/page.tsx
"use client";

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import ProductCard from "@/components/home/ProductCard"; // Reusing the card from home
import { products } from "@/lib/products";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";

export default function ProductsPage() {
  const t = useTranslations("Products");
  const params = useParams();
  const locale = params.locale || "en";

  return (
    <main className="pt-32 bg-[#020617] min-h-screen">
      <Section>
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold text-white">{t("title")}</h1>
            <p className="mt-4 text-slate-300">{t("subtitle")}</p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}