

// src/components/layout/LanguageSwitcher.tsx
"use client";

import { usePathname, useRouter } from "next/navigation";
import { useParams } from "next/navigation";

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  const locales = [
    { code: "en", label: "EN" },
    { code: "am", label: "አማ" },
    { code: "om", label: "OM" },
  ];

  const handleLanguageChange = (newLocale: string) => {
    const currentLocale = params.locale as string;
    if (!currentLocale) return;
    const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <div className="flex gap-3 items-center">
      {locales.map((locale) => (
        <button
          key={locale.code}
          onClick={() => handleLanguageChange(locale.code)}
          className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
        >
          {locale.label}
        </button>
      ))}
    </div>
  );
}