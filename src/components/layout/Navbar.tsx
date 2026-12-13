// src/components/layout/Navbar.tsx
"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navigation } from "@/lib/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const params = useParams();
  const locale = params.locale || "en";
  const t = useTranslations("Navbar");

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#020617]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        
        {/* Logo */}
        <Link href={`/${locale}`} className="flex items-center gap-3">
          <img 
            width={40} 
            height={40} 
            src="/images/logo9.png" 
            alt="BORUF DIGITIZATION Logo" 
            className="object-contain"
          />
          <div className="text-xl font-bold tracking-wide text-white hidden sm:block">
            BORUF<span className="text-blue-500">DIGITIZATION</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8">
          {navigation.map((item) => (
            <Link
              key={item.title}
              href={`/${locale}${item.href}`}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {/* We use a fallback to item.title if translation is missing */}
              {t(item.title.toLowerCase()) !== item.title.toLowerCase() 
                ? t(item.title.toLowerCase()) 
                : item.title}
            </Link>
          ))}
        </nav>

        {/* Right Side (Language + Demo Button) */}
        <div className="hidden lg:flex items-center gap-6">
          <LanguageSwitcher />
          <Link href={`/${locale}/contact?type=demo`}>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              {t("requestDemo")}
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden flex items-center gap-4">
          <LanguageSwitcher />
          <Sheet>
            <SheetTrigger className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10 transition">
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#020617] border-white/10">
              <nav className="flex flex-col gap-6 mt-10">
                {navigation.map((item) => (
                  <Link
                    key={item.title}
                    href={`/${locale}${item.href}`}
                    className="text-white"
                  >
                    {t(item.title.toLowerCase()) !== item.title.toLowerCase() 
                      ? t(item.title.toLowerCase()) 
                      : item.title}
                  </Link>
                ))}
                <Link href={`/${locale}/contact?type=demo`}>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    {t("requestDemo")}
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}