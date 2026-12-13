// src/components/home/WhyBoruf.tsx
"use client";

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import AdvantageCard from "./AdvantageCard";
import { advantages } from "@/lib/advantages";
import { useTranslations } from "next-intl";

export default function WhyBoruf() {
  const t = useTranslations("WhyBoruf");

  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold text-white">
            {t("title")}
          </h2>
          <p className="mt-4 text-slate-300">
            {t("subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {advantages.map((item) => (
            <AdvantageCard
              key={item.id}
              id={item.id}
              icon={item.icon}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}