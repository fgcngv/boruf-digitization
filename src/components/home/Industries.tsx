// src/components/home/Industries.tsx
"use client";

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import IndustryCard from "./IndustryCard";
// import { industries } from "@/lib/industries"; // Make sure the filename matches exactly
import { useTranslations } from "next-intl";
import { industries } from "@/lib/ndustries";

export default function Industries() {
  const t = useTranslations("Industries");

  return (
    <Section>
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white">
            {t("title")}
          </h2>
          <p className="mt-4 text-slate-300">
            {t("subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {industries.map((industry) => (
            <IndustryCard
              key={industry.id}
              id={industry.id}
              icon={industry.icon}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}