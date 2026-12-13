
// src/components/home/RoleTabs.tsx
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { UserCog, ShieldCheck, GraduationCap, Calculator, Users, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const roles = [
  { id: "admin", icon: ShieldCheck, color: "text-blue-400" },
  { id: "principal", icon: UserCog, color: "text-emerald-400" },
  { id: "teacher", icon: GraduationCap, color: "text-purple-400" },
  { id: "accountant", icon: Calculator, color: "text-amber-400" },
  { id: "parent", icon: Users, color: "text-pink-400" },
];

export default function RoleTabs() {
  const t = useTranslations("SchoolPage");
  const [activeTab, setActiveTab] = useState("admin");

  const activeRole = roles.find((r) => r.id === activeTab);
  const features = t.raw(`roles.${activeTab}Features`) as string[];

  return (
    <div className="w-full max-w-6xl mx-auto mt-12">
      {/* Tab Buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {roles.map((role) => {
          const Icon = role.icon;
          const isActive = activeTab === role.id;
          return (
            <button
              key={role.id}
              onClick={() => setActiveTab(role.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25 scale-105"
                  : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-white" : role.color}`} />
              {t(`roles.${role.id}`)}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-12 relative overflow-hidden min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Text Side */}
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                {t(`roles.${activeTab}`)} Dashboard
              </h3>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                {t(`roles.${activeTab}Desc`)}
              </p>
              
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Image Side (Screenshots) */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#0f172a] aspect-video flex items-center justify-center">
              {/* PLACEHOLDER: Replace this div with the actual Image component when you have screenshots */}
              <div className="text-center p-6">
                <p className="text-slate-400 font-medium mb-2">Dashboard Screenshot</p>
                <p className="text-slate-600 text-sm">(Upload {activeTab} image to /public/images/)</p>
              </div>
              
              {/* Once you have the screenshots, uncomment this and update the src: */}
              <Image 
                src={`/images/${activeTab}-dashboard.png`} 
                alt={`${activeTab} Dashboard`} 
                fill 
                className="object-cover object-top"
              />
             
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}