// src/app/[locale]/products/[slug]/page.tsx
"use client";

import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { products } from "@/lib/products";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function ProductDetailPage() {
  const t = useTranslations("Products");
  const params = useParams();
  const locale = params.locale || "en";
  const slug = params.slug as string;

  // Find the specific product based on the URL slug
  const product = products.find((p) => p.slug === slug);

  // If the product doesn't exist, show a 404-style message
  if (!product) {
    return (
      <main className="pt-32 min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl text-white font-bold mb-4">Product Not Found</h1>
          <Link href={`/${locale}/products`} className="text-blue-400 hover:underline">
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  // Fetch dynamic arrays for features and benefits from the JSON files
  const features = t.raw(`${product.id}.features`) as string[];
  const benefits = t.raw(`${product.id}.benefits`) as string[];

  return (
    <main className="pt-32 bg-[#020617] min-h-screen pb-20">
      <Section>
        <Container>
          <div className="max-w-4xl mx-auto">
            
            {/* Header */}
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                {t(`${product.id}.title`)}
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
                {t(`${product.id}.description`)}
              </p>
            </div>

            {/* Features and Benefits Grid */}
            <div className="grid md:grid-cols-2 gap-12">
              
              {/* Features */}
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>
                <ul className="space-y-4">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-slate-300">
                      <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Benefits</h2>
                <ul className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3 text-slate-300">
                      <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* CTA */}
            <div className="mt-16 text-center">
              <Link
                href={`/${locale}/contact?type=demo`}
                className="inline-flex items-center rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700 transition"
              >
                Request a Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>

          </div>
        </Container>
      </Section>
    </main>
  );
}