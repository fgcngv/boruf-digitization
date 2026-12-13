

// import Container from "@/components/ui/Container";

// import Section from "@/components/ui/Section";

// import ContactForm from "@/components/contact/ContactForm";


// export default function ContactPage(){


// return (

// <main>

// <Section>


// <Container>


// <div
// className="
// max-w-3xl
// mx-auto
// text-center
// "
// >


// <h1
// className="
// text-5xl
// font-bold
// text-white
// "
// >

// Contact BORUF DIGITIZATION

// </h1>


// <p
// className="
// mt-5
// text-lg
// text-slate-300
// "
// >

// Let's discuss how technology can
// transform your organization.

// </p>


// </div>



// <div
// className="
// mt-12
// grid
// gap-10
// lg:grid-cols-2
// "
// >


// <ContactForm />



// <div
// className="
// rounded-2xl
// border
// border-white/10
// bg-white/5
// p-8
// "
// >


// <h2
// className="
// text-2xl
// font-bold
// text-white
// "
// >

// Contact Information

// </h2>


// <div
// className="
// mt-6
// space-y-4
// text-slate-300
// "
// >

// <p>
// 📍 Sheger City, Ethiopia
// </p>


// <p>
// 📞 0961064370
// </p>


// <p>
// ✉ boruf2026@gmail.com
// </p>


// </div>


// </div>



// </div>



// </Container>


// </Section>


// </main>

// )

// }



// src/app/[locale]/contact/page.tsx
"use client"; 

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import ContactForm from "@/components/contact/ContactForm";
import { useTranslations } from "next-intl";

export default function ContactPage() {
  const t = useTranslations("ContactPage");

  return (
    <main className="pt-32 bg-[#020617] min-h-screen">
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-white">
              {t("title")}
            </h1>
            <p className="mt-5 text-lg text-slate-300">
              {t("subtitle")}
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <ContactForm />

            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 h-fit">
              <h2 className="text-2xl font-bold text-white">
                {t("contactInfo")}
              </h2>
              <div className="mt-6 space-y-4 text-slate-300">
                <p>📍 Sheger City, Ethiopia</p>
                <p>📞 <a href="tel:0961064370" className="hover:text-blue-400">0961064370</a></p>
                <p>✉ <a href="mailto:boruf2026@gmail.com" className="hover:text-blue-400">boruf2026@gmail.com</a></p>
                <p>💬 <a href="https://t.me/b_techtalk" target="_blank" className="text-blue-400 hover:underline">Telegram: @b_techtalk</a></p>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}