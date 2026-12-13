// src/app/[locale]/products/school/page.tsx
"use client";

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { ArrowRight, AlertCircle, BookOpen, CreditCard, FileCheck, MonitorPlay } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import RoleTabs from "@/components/home/RoleTabs";

export default function SchoolSystemPage() {
  const t = useTranslations("SchoolPage");
  const params = useParams();
  const locale = params.locale || "en";

  const wowFeatures = [
    { id: "wow1", icon: FileCheck, color: "text-blue-400" },
    { id: "wow2", icon: MonitorPlay, color: "text-emerald-400" },
    { id: "wow3", icon: CreditCard, color: "text-amber-400" },
    { id: "wow4", icon: BookOpen, color: "text-purple-400" },
  ];

  return (
    <main className="bg-[#020617] min-h-screen">
      
      {/* 1. Hero Section */}
      <Section className="pt-32 pb-16">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-6">
              {t("heroBadge")}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {t("title")}
            </h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-10 max-w-3xl mx-auto">
              {t("subtitle")}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href={`/${locale}/contact?type=demo`}
                className="inline-flex items-center rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700 transition"
              >
                {t("bookDemo")}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a 
                href="https://schools.boruf.com.et" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center rounded-xl border border-white/20 px-8 py-4 font-semibold text-white hover:bg-white/10 transition"
              >
                {t("loginBtn")}
              </a>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. The Problem Section */}
      <Section className="bg-white/5 border-y border-white/10 py-16">
        <Container>
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <AlertCircle className="text-red-400 w-8 h-8" />
                {t("problemTitle")}
              </h2>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-slate-300 text-lg">
                  <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                  {t("problem1")}
                </li>
                <li className="flex items-center gap-3 text-slate-300 text-lg">
                  <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                  {t("problem2")}
                </li>
                <li className="flex items-center gap-3 text-slate-300 text-lg">
                  <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                  {t("problem3")}
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-900/20 to-emerald-900/20 p-8 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-4">The BORUF Solution</h3>
              <p className="text-slate-300 leading-relaxed text-lg">
                {t("solutionText")}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Interactive Roles Section */}
      <Section className="py-24">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{t("rolesTitle")}</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">{t("rolesSubtitle")}</p>
          </div>
          <RoleTabs />
        </Container>
      </Section>

      {/* 4. Wow Features Section */}
      <Section className="bg-white/5 border-t border-white/10 py-24">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">{t("wowTitle")}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {wowFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.id} className="p-8 rounded-2xl bg-[#020617] border border-white/10 hover:border-white/20 transition group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-white/5 rounded-xl group-hover:scale-110 transition-transform">
                      <Icon className={`w-8 h-8 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-bold text-white">{t(`${feature.id}Title`)}</h3>
                  </div>
                  <p className="text-slate-400 leading-relaxed">{t(`${feature.id}Desc`)}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 5. Final CTA */}
      <Section className="py-24">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{t("ctaTitle")}</h2>
            <p className="text-slate-400 mb-10 text-xl">{t("ctaSubtitle")}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href={`/${locale}/contact?type=demo`}
                className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700 transition text-lg"
              >
                {t("bookDemo")}
              </Link>
              <a 
                href="https://t.me/b_techtalk" 
                target="_blank" 
                rel="noreferrer"
                className="rounded-xl border border-white/20 px-8 py-4 font-semibold text-white hover:bg-white/10 transition text-lg"
              >
                {t("chatTelegram")}
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}