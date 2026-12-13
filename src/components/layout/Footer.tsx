// src/components/layout/Footer.tsx
"use client";

import Link from "next/link";
import Container from "@/components/ui/Container";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";

export default function Footer() {
  const t = useTranslations("Footer");
  const params = useParams();
  const locale = params.locale || "en";

  return (
    <footer className="border-t border-white/10 bg-[#020617]">
      <Container>
        <div className="py-12 grid md:grid-cols-3 gap-8">
          
          {/* Company */}
          <div>
            <h3 className="text-xl font-bold text-white">
              BORUF<span className="text-blue-500">DIGITIZATION</span>
            </h3>
            <p className="mt-4 text-sm text-slate-400">
              {t("description")}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold">{t("company")}</h4>
            <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
              <Link href={`/${locale}/about`} className="hover:text-white transition">{t("aboutUs")}</Link>
              <Link href={`/${locale}/careers`} className="hover:text-white transition">{t("careers")}</Link>
              <Link href={`/${locale}/contact`} className="hover:text-white transition">{t("contact")}</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold">{t("contact")}</h4>
            <div className="mt-4 flex flex-col gap-2 text-sm text-slate-400">
              <p>Sheger City, Ethiopia</p>
              <p><a href="tel:0961064370" className="hover:text-white transition">0961064370</a></p>
              <p><a href="mailto:boruf2026@gmail.com" className="hover:text-white transition">boruf2026@gmail.com</a></p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} BORUF DIGITIZATION. {t("rights")}
        </div>
      </Container>
    </footer>
  );
}