// src/components/home/IndustryCard.tsx
"use client";

import { GraduationCap, HeartPulse, Building2 } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const icons = {
  GraduationCap,
  HeartPulse,
  Building2,
};

interface Props {
  id: string;
  icon: string;
}

export default function IndustryCard({ id, icon }: Props) {
  const t = useTranslations("Industries");
  const Icon = icons[icon as keyof typeof icons];

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-8"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10">
        <Icon className="h-7 w-7 text-blue-400" />
      </div>

      <h3 className="mt-6 text-2xl font-bold text-white">
        {t(`${id}.title`)}
      </h3>

      <p className="mt-4 leading-7 text-slate-400">
        {t(`${id}.description`)}
      </p>
    </motion.div>
  );
}