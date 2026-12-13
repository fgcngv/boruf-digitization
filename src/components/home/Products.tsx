// src/components/home/Products.tsx
"use client";

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import ProductCard from "./ProductCard";
import { products } from "@/lib/products";
import { useTranslations } from "next-intl";

export default function Products() {
  const t = useTranslations("Products");

  return (
    <Section>
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-white">
            {t("title")}
          </h2>
          <p className="mt-4 text-slate-300">
            {t("subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}