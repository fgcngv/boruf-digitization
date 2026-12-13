// src/components/home/FounderStory.tsx
"use client";

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function FounderStory() {
  const t = useTranslations("FounderStory");

  return (
    <Section>
      <Container>
        <div className="grid gap-12 items-center lg:grid-cols-2">
          {/* Founder Visual */}
          <div className="flex justify-center">
            <div className="relative h-72 w-72 overflow-hidden rounded-3xl border border-white/10 bg-white/5">
              <Image
                src="/images/founder.png"
                alt="Founder of BORUF DIGITIZATION"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-blue-400 font-medium">
              {t("badge")}
            </p>

            <h2 className="mt-3 text-4xl font-bold text-white">
              {t("title")}
            </h2>

            <p className="mt-6 text-slate-300 leading-8">
              {t("description")}
            </p>

            <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-semibold text-white">
                Gezahegn Birhanu
              </h3>
              <p className="mt-2 text-blue-400">
                {t("role")}
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold text-white">
                {t("visionTitle")}
              </h3>
              <p className="mt-2 text-slate-400">
                {t("visionDesc")}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}