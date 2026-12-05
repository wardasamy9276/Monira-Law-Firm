"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

const fileRows = [
  {
    labelAr: "نوع القضايا",
    labelEn: "CASE TYPES",
    valueAr: "القضايا الجزائية الكبرى · قضايا الأموال والشركات",
    valueEn: "Major criminal cases · Financial & corporate cases",
  },
  {
    labelAr: "المنازعات",
    labelEn: "DISPUTES",
    valueAr: "القضايا المدنية وقضايا الأسرة",
    valueEn: "Civil & family cases",
  },
  {
    labelAr: "الترافع",
    labelEn: "PLEADING",
    valueAr: "بلسان محامي النقض منذ اللحظة الأولى لنظر القضية",
    valueEn: "With the voice of a cassation lawyer from the first moment",
  },
  {
    labelAr: "الطعون",
    labelEn: "APPEALS",
    valueAr: "طعون النقض والتمييز",
    valueEn: "Cassation & appeal challenges",
  },
  {
    labelAr: "بعد الحكم",
    labelEn: "AFTER THE RULING",
    valueAr: "تنفيذ الأحكام",
    valueEn: "Enforcement of judgments",
  },
];

const categories = [
  { id: "criminal", ar: "الجزائية", en: "Criminal" },
  { id: "corporate", ar: "الأموال والشركات", en: "Financial & Corporate" },
  { id: "civil", ar: "المدنية والأسرة", en: "Civil & Family" },
  { id: "cassation", ar: "النقض والتمييز", en: "Cassation" },
  { id: "enforcement", ar: "تنفيذ الأحكام", en: "Enforcement" },
];

export default function CasesHero() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const enter = (delay: number) => ({
    transitionDelay: `${delay}ms`,
    opacity: mounted ? 1 : 0,
    transform: `translateY(${mounted ? 0 : 22}px)`,
  });

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#050914] pb-24 pt-32 text-white sm:pb-28 sm:pt-36 lg:pb-32 lg:pt-40"
    >
      <style>{`
        @keyframes cases-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
        @keyframes seal-spin {
          to { transform: rotate(360deg); }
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
            {isArabic ? "القضايا والأحكام" : "Cases & Judgments"}
          </span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
          {/* ===== النص ===== */}
          <div className="text-start lg:col-span-6">
            <div
              style={enter(100)}
              className="mb-5 flex items-center gap-3 transition-all duration-700"
            >
              <span className="h-px w-10 bg-[#E5BF78]" />
              <span className="text-xs font-semibold tracking-[3px] text-[#E5BF78] sm:text-sm">
                {isArabic ? "ملفات وأحكام" : "FILES & JUDGMENTS"}
              </span>
            </div>

            <h1
              style={enter(200)}
              className="font-serif text-4xl leading-[1.4] text-white transition-all duration-700 sm:text-5xl lg:text-6xl"
            >
              {isArabic ? (
                <>
                  القضايا <span className="text-[#E5BF78]">والأحكام</span>
                </>
              ) : (
                <>
                  Cases <span className="text-[#E5BF78]">& Judgments</span>
                </>
              )}
            </h1>

            <p
              style={enter(300)}
              className="mt-6 max-w-lg text-sm leading-[2] text-white/70 transition-all duration-700 sm:text-base"
            >
              {isArabic
                ? "حقق مكتب المحامية منيرة عبد الله سبت الحمادي نجاحات في عدة قضايا شهيرة، خاصة في مجال القضايا الجزائية وقضايا الأموال والشركات، بترافع يتحدث بلسان محامي النقض منذ اللحظة الأولى لنظر القضية."
                : "The office of Monira Abdullah Sabt Al Hammadi has achieved successes in several prominent cases, particularly in criminal cases and financial and corporate matters, pleading with the voice of a cassation lawyer from the first moment a case is heard."}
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

              <Link
                href="/services"
                className="inline-flex items-center rounded-full border border-white/30 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E5BF78] hover:text-[#E5BF78]"
              >
                {isArabic ? "الخدمات القانونية" : "Legal Services"}
              </Link>
            </div>
          </div>

          {/* ===== ورقة الدوسييه ===== */}
          <div className="lg:col-span-6">
            <div
              style={enter(250)}
              className="relative mx-auto w-full max-w-[520px] transition-all duration-700"
            >
              {/* ختم دائري يدور */}
              <div className="absolute -top-10 z-20 h-28 w-28 sm:h-32 sm:w-32 ltr:-right-3 rtl:-left-3">
                <svg
                  viewBox="0 0 200 200"
                  className="h-full w-full"
                  style={{ animation: "seal-spin 24s linear infinite" }}
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="hero-seal-circle"
                      d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
                    />
                  </defs>
                  <circle cx="100" cy="100" r="96" fill="#070D1B" stroke="#E5BF78" strokeOpacity="0.6" strokeWidth="1.5" />
                  <circle cx="100" cy="100" r="62" fill="none" stroke="#E5BF78" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 4" />
                  <text fill="#E5BF78" fontSize="15" letterSpacing="4" fontWeight="600">
                    <textPath href="#hero-seal-circle">
                      MONIRA AL HAMMADI · LAW OFFICE · ABU DHABI ·
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-serif text-3xl leading-none text-[#E5BF78] sm:text-4xl">
                    22
                  </span>
                  <span className="mt-0.5 text-[9px] tracking-[2px] text-white/60 sm:text-[10px]">
                    {isArabic ? "عامًا" : "YEARS"}
                  </span>
                </div>
              </div>

              {/* لسان الملف */}
              <div className="ms-6 inline-flex items-center gap-2 rounded-t-lg border border-b-0 border-[#E5BF78]/40 bg-[#10192E] px-4 py-1.5 text-[10px] font-semibold tracking-[3px] text-[#E5BF78]">
                <span className="h-1.5 w-1.5 rotate-45 bg-[#E5BF78]" />
                {isArabic ? "ملف قضية" : "CASE FILE"}
              </div>

              {/* الورقة */}
              <div className="relative overflow-hidden border border-[#E5BF78]/40 bg-gradient-to-br from-[#10192E] via-[#0A1224] to-[#070D1B] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.55)] sm:p-8">
                <span className="absolute start-3 top-3 h-5 w-5 border-s border-t border-[#E5BF78]/70" />
                <span className="absolute bottom-3 end-3 h-5 w-5 border-b border-e border-[#E5BF78]/70" />

                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-[10px] tracking-[3px] text-white/40">
                    {isArabic ? "مكتب المحامية منيرة الحمادي" : "MONIRA AL HAMMADI OFFICE"}
                  </span>
                  <span className="text-[10px] tracking-[2px] text-[#E5BF78]/70">
                    {isArabic ? "سري" : "CONFIDENTIAL"}
                  </span>
                </div>

                <ul className="space-y-5">
                  {fileRows.map((row, i) => (
                    <li key={row.labelEn} className="text-start">
                      <span className="block text-[10px] font-semibold tracking-[2px] text-[#E5BF78]/80">
                        {isArabic ? row.labelAr : row.labelEn}
                      </span>

                      <div className="relative mt-1.5 overflow-hidden">
                        <p className="text-sm leading-[1.9] text-white/85 sm:text-[15px]">
                          {isArabic ? row.valueAr : row.valueEn}
                        </p>

                        {/* الشريط الأسود الذي ينزلق ويكشف النص */}
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 bg-[#E5BF78] transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] ltr:origin-right rtl:origin-left"
                          style={{
                            transitionDelay: `${700 + i * 260}ms`,
                            transform: mounted ? "scaleX(0)" : "scaleX(1)",
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                  <span className="h-px flex-1 bg-gradient-to-r from-[#E5BF78]/50 to-transparent rtl:bg-gradient-to-l" />
                  <span className="text-[10px] tracking-[3px] text-white/35">
                    LAW · KNOWLEDGE · JUSTICE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== أزرار التصنيفات ===== */}
        <div
          style={enter(900)}
          className="mt-16 transition-all duration-700 sm:mt-20"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#E5BF78]/60" />
            <span className="text-[11px] font-semibold tracking-[3px] text-[#E5BF78]">
              {isArabic ? "تصفّحي حسب النوع" : "BROWSE BY TYPE"}
            </span>
          </div>

          <ul className="flex flex-wrap gap-3">
            {categories.map((cat, i) => (
              <li key={cat.id}>
                <a
                  href={`#${cat.id}`}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-white/75 transition-all duration-300 hover:border-[#E5BF78] hover:bg-[#E5BF78] hover:text-[#070D1B] sm:text-sm"
                >
                  <span className="font-serif text-[11px] text-[#E5BF78] transition-colors duration-300 group-hover:text-[#070D1B]/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {isArabic ? cat.ar : cat.en}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* خط ذهبي متحرك أسفل الهيرو */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden bg-[#A98752]/20">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#E5BF78] to-transparent"
          style={{ animation: "cases-sweep 5s linear infinite" }}
        />
      </div>
    </section>
  );
}