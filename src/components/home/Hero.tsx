

// "use client";


// import Link from "next/link";

// import { motion } from "framer-motion";

// import {
// ArrowRight,
// Sparkles
// } from "lucide-react";


// import { Button } from "@/components/ui/button";

// import Container from "@/components/ui/Container";
// import HeroBackground from "./HeroBackground";

// // import HeroBackground from "./HeroBackground";



// export default function Hero(){


// return (

// <section
// className="
// relative
// min-h-screen
// overflow-hidden
// bg-[#020617]
// pt-32
// flex
// items-center
// "
// >


// <div className="absolute inset-0 z-0">

//   <HeroBackground />

// </div>

// <Container className="relative z-10">


// <div
// className="
// grid
// lg:grid-cols-2
// gap-12
// items-center
// "
// >


// {/* Text */}

// <motion.div

// initial={{
// opacity:0,
// y:40
// }}

// animate={{
// opacity:1,
// y:0
// }}

// transition={{
// duration:0.8
// }}

// >


// <div
// className="
// inline-flex
// items-center
// gap-2
// rounded-full
// border
// border-white/10
// bg-white/5
// px-4
// py-2
// text-sm
// text-slate-300
// mb-6
// "
// >

// <Sparkles
// className="
// h-4
// w-4
// text-emerald-400
// "
// />

// Digital Transformation For Ethiopia

// </div>




// <h1
// className="
// text-5xl
// font-bold
// tracking-tight
// text-white
// sm:text-6xl
// lg:text-7xl
// "
// >

// Building Tomorrow

// <span
// className="
// block
// bg-gradient-to-r
// from-blue-500
// to-emerald-400
// bg-clip-text
// text-transparent
// "
// >

// on Today's Foundation

// </span>


// </h1>




// <p
// className="
// mt-6
// max-w-xl
// text-lg
// leading-8
// text-slate-300
// "
// >

// BORUF DIGITIZATION provides digital transformation solutions
// for organizations through innovative software products,
// artificial intelligence, and emerging technologies.

// </p>



// <div
// className="
// mt-10
// flex
// flex-wrap
// gap-4
// "
// >


// <Link

// href="/en/contact?type=demo"

// className="
// mt-8
// inline-flex
// items-center
// rounded-xl
// bg-blue-600
// px-6
// py-3
// font-medium
// text-white
// hover:bg-blue-700
// "

// >

// Request Demo

// <ArrowRight
// className="
// ml-2
// h-5
// w-5
// "
// />


// </Link>



// <Button
// size="lg"
// variant="outline"
// className="
// border-white/20
// bg-transparent
// text-white
// hover:bg-white/10
// "
// >

// Explore Solutions

// </Button>


// </div>


// </motion.div>





// {/* Technology Visual */}

// <motion.div

// initial={{
// opacity:0,
// scale:0.9
// }}

// animate={{
// opacity:1,
// scale:1
// }}

// transition={{
// duration:1
// }}

// className="
// hidden
// lg:flex
// justify-center
// "
// >


// <div
// className="
// relative
// h-[450px]
// w-[450px]
// rounded-full
// border
// border-white/10
// bg-white/5
// backdrop-blur-xl
// flex
// items-center
// justify-center
// "
// >


// <div
// className="
// absolute
// h-[300px]
// w-[300px]
// rounded-full
// border
// border-blue-500/30
// animate-pulse
// "
// />



// <div
// className="
// text-center
// "
// >

// <p
// className="
// text-5xl
// font-bold
// text-white
// "
// >

// BORUF

// </p>


// <p
// className="
// text-blue-400
// tracking-widest
// "
// >

// DIGITIZATION

// </p>


// </div>


// </div>


// </motion.div>



// </div>


// </Container>


// </section>

// )

// }




"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/Container";
import HeroBackground from "./HeroBackground";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";

export default function Hero() {
  const t = useTranslations("Hero");
  const params = useParams();
  const locale = params.locale || "en";

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#020617] pt-32 flex items-center">
      <div className="absolute inset-0 z-0">
        <HeroBackground />
      </div>
      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 mb-6">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              {t("badge")}
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              {t("titleLine1")}
              <span className="block bg-gradient-to-r from-blue-500 to-emerald-400 bg-clip-text text-transparent">
                {t("titleLine2")}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              {t("description")}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href={`/${locale}/contact?type=demo`} className="inline-flex items-center rounded-xl bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 transition">
                {t("ctaDemo")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href={`/${locale}/products/school`}>
                <Button size="lg" variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10">
                  {t("ctaFeatures")}
                </Button>
              </Link>
            </div>
          </motion.div>
          {/* ... visual stays the same ... */}
        </div>
      </Container>
    </section>
  );
}