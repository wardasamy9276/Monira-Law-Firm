"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

const services = [
  { id: "service-1", ar: "الاستشارات القانونية", en: "Legal Consultations" },
  { id: "service-2", ar: "القضايا الجنائية الكبرى", en: "Major Criminal Cases" },
  { id: "service-3", ar: "القضايا المدنية وقضايا الأسرة", en: "Civil & Family Cases" },
  { id: "service-4", ar: "قضايا الأموال والشركات", en: "Financial & Corporate Cases" },
  { id: "service-5", ar: "العقود التجارية والمدنية", en: "Commercial & Civil Contracts" },
  { id: "service-6", ar: "طعون النقض والتمييز", en: "Cassation & Appeal Challenges" },
  { id: "service-7", ar: "تنفيذ الأحكام", en: "Enforcement of Judgments" },
];

export default function ServicesHero() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  const enter = (delay: number) => ({
    transitionDelay: `${delay}ms`,
    opacity: mounted ? 1 : 0,
    transform: `translateY(${mounted ? 0 : 24}px)`,
  });

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#050914] pb-20 pt-32 text-white sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-40"
    >
      <style>{`
        @keyframes services-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
      `}</style>

      {/* إضاءة خلفية */}
      <div className="pointer-events-none absolute -top-20 end-0 h-[420px] w-[420px] rounded-full bg-[#E5BF78]/10 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 start-0 h-[340px] w-[340px] rounded-full bg-[#A98752]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-16">
        {/* مسار الصفحة */}
        <nav
          aria-label="breadcrumb"
          style={enter(0)}
          className="mb-10 flex items-center gap-2 text-xs text-white/50 transition-all duration-700 sm:text-sm"
        >
          <Link href="/" className="transition-colors hover:text-[#E5BF78]">
            {isArabic ? "الرئيسية" : "Home"}
          </Link>
          <span className="text-[#E5BF78]/60">/</span>
          <span className="text-[#E5BF78]">
            {isArabic ? "الخدمات القانونية" : "Legal Services"}
          </span>
        </nav>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          {/* ===== العنوان ===== */}
          <div className="text-start lg:col-span-6">
            <div
              style={enter(100)}
              className="mb-5 flex items-center gap-3 transition-all duration-700"
            >
              <span className="h-px w-10 bg-[#E5BF78]" />
              <span className="text-xs font-semibold tracking-[3px] text-[#E5BF78] sm:text-sm">
                {isArabic ? "مجالات الممارسة" : "PRACTICE AREAS"}
              </span>
            </div>

            <h1
              style={enter(200)}
              className="font-serif text-4xl leading-[1.35] text-white transition-all duration-700 sm:text-5xl lg:text-6xl"
            >
              {isArabic ? (
                <>
                  الخدمات{" "}
                  <span className="text-[#E5BF78]">القانونية</span>
                </>
              ) : (
                <>
                  Legal <span className="text-[#E5BF78]">Services</span>
                </>
              )}
            </h1>

            <p
              style={enter(300)}
              className="mt-6 max-w-lg text-sm leading-[2] text-white/65 transition-all duration-700 sm:text-base"
            >
              {isArabic
                ? "يقدّم مكتب المحامية منيرة عبد الله سبت  في أبوظبي خدمات قانونية متنوعة، من الاستشارات والعقود إلى الترافع في القضايا الجزائية والمدنية وقضايا الأموال والشركات وطعون النقض والتمييز وتنفيذ الأحكام."
                : "The office of Monira Abdullah Sabt Al Hammadi in Abu Dhabi offers a range of legal services, from consultations and contracts to pleading in criminal, civil, and financial and corporate cases, cassation appeals, and enforcement of judgments."}
            </p>

            <div
              style={enter(400)}
              className="mt-8 flex flex-wrap items-center gap-4 transition-all duration-700"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full border border-[#E5BF78] bg-[#E5BF78] px-6 py-2.5 text-sm font-bold text-[#070D1B] transition-all duration-300 hover:bg-transparent hover:text-[#E5BF78]"
              >
                <span>{isArabic ? "احجزي استشارتك" : "Book a Consultation"}</span>
                <span
                  className={`transition-transform duration-300 ${
                    isArabic
                      ? "group-hover:-translate-x-1"
                      : "group-hover:translate-x-1"
                  }`}
                >
                  {isArabic ? "←" : "→"}
                </span>
              </Link>

              <span className="text-xs tracking-[2px] text-white/40">
                {isArabic ? "٧ خدمات قانونية" : "7 LEGAL SERVICES"}
              </span>
            </div>
          </div>

          {/* ===== الفهرس ===== */}
          <div className="lg:col-span-6">
            <div
              style={enter(250)}
              className="mb-2 flex items-center justify-between border-b border-[#E5BF78]/30 pb-3 transition-all duration-700"
            >
              <span className="text-[11px] font-semibold tracking-[3px] text-[#E5BF78]">
                {isArabic ? "فهرس الخدمات" : "SERVICES INDEX"}
              </span>
              <span className="font-serif text-sm text-white/35">
                01 — {String(services.length).padStart(2, "0")}
              </span>
            </div>

            <ul>
              {services.map((service, index) => (
                <li
                  key={service.id}
                  style={enter(350 + index * 90)}
                  className="transition-all duration-700"
                >
                  <a
                    href={`#${service.id}`}
                    className="group relative flex items-center gap-5 overflow-hidden border-b border-white/10 py-4 sm:gap-7 sm:py-[18px]"
                  >
                    {/* مسحة ذهبية عند الـ hover */}
                    <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-[#E5BF78]/[0.10] to-transparent transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right rtl:bg-gradient-to-l" />

                    {/* خط يترسم تحت الصف */}
                    <span className="pointer-events-none absolute bottom-0 start-0 h-px w-0 bg-[#E5BF78] transition-all duration-500 group-hover:w-full" />

                    <span className="relative w-9 shrink-0 font-serif text-xl text-white/20 transition-colors duration-500 group-hover:text-[#E5BF78] sm:w-11 sm:text-2xl">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="relative min-w-0 flex-1 text-start text-base text-white/85 transition-all duration-500 group-hover:text-white group-hover:ltr:translate-x-2 group-hover:rtl:-translate-x-2 sm:text-lg">
                      {isArabic ? service.ar : service.en}
                    </span>

                    <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-xs text-[#E5BF78] transition-all duration-500 group-hover:border-[#E5BF78] group-hover:bg-[#E5BF78] group-hover:text-[#070D1B]">
                      {isArabic ? "↙" : "↘"}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* خط ذهبي متحرك أسفل البانر */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden bg-[#A98752]/20">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#E5BF78] to-transparent"
          style={{ animation: "services-sweep 5s linear infinite" }}
        />
      </div>
    </section>
  );
}