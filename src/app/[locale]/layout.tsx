// src/app/[locale]/layout.tsx
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { Inter, Noto_Sans_Ethiopic } from "next/font/google";
import AppLayout from "@/components/layout/AppLayout";
import { Toaster } from "sonner";

// English font
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Amharic font (Ethiopic)
const ethiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ethiopic",
});

export const metadata = {
  title: "BORUF DIGITIZATION | Digital Transformation Solutions",
  description:
    "BORUF DIGITIZATION provides digital transformation solutions through software products, AI, and emerging technologies.",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // Await params for Next.js 15+ compatibility
  const { locale } = await params;
  
  // Get the translations for the current language
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${ethiopic.variable}`}>
      <body className="font-sans antialiased bg-[#020617] text-white">
        <NextIntlClientProvider messages={messages}>
          <AppLayout>
            {children}
          </AppLayout>
          <Toaster position="top-right" />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}