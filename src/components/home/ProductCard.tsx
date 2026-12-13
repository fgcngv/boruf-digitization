// src/components/home/ProductCard.tsx
"use client";

import Link from "next/link";
import { ArrowRight, School, Hospital, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";

const icons = {
  School,
  Hospital,
  ShoppingCart,
};

interface ProductCardProps {
  id: string;
  icon: string;
  href: string;
}

export default function ProductCard({ id, icon, href }: ProductCardProps) {
  const t = useTranslations("Products");
  const params = useParams();
  const locale = params.locale || "en";
  
  const Icon = icons[icon as keyof typeof icons];

  // We fetch the features array using t.raw() because next-intl handles arrays differently
  const features = t.raw(`${id}.features`) as string[];

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl flex flex-col h-full"
    >
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600/20">
        <Icon className="h-7 w-7 text-blue-400" />
      </div>

      <h3 className="text-2xl font-bold text-white">
        {t(`${id}.title`)}
      </h3>

      <p className="mt-4 text-slate-300 flex-grow">
        {t(`${id}.description`)}
      </p>

      <ul className="mt-6 space-y-2 text-sm text-slate-400">
        {features.slice(0, 4).map((feature, index) => (
          <li key={index}>✓ {feature}</li>
        ))}
      </ul>

      <Link
        href={`/${locale}${href}`}
        className="mt-8 inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors"
      >
        {t("learnMore")}
        <ArrowRight className="ml-2 h-4 w-4" />
      </Link>
    </motion.div>
  );
}