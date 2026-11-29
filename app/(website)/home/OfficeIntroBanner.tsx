"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/app/context/LanguageContext";

// ضع صورة الخلفية في: public/images/legal-bg.jpg (أي صورة قانونية داكنة)
const BG_IMAGE = "/images/legal-bg.jpg";

const services = [
  { ar: "الاستشارات القانونية", en: "Legal Consultations" },
  { ar: "القضايا الجنائية الكبرى", en: "Major Criminal Cases" },
  { ar: "القضايا المدنية وقضايا الأسرة", en: "Civil & Family Cases" },
  { ar: "قضايا الأموال والشركات", en: "Financial & Corporate Cases" },
  { ar: "العقود التجارية والمدنية", en: "Commercial & Civil Contracts" },
  { ar: "طعون النقض والتمييز", en: "Cassation & Appeal Challenges" },
  { ar: "تنفيذ الأحكام", en: "Enforcement of Judgments" },
];

const credentials = [
  {
    ar: "جائزة الإمارات للريادة في سوق العمل",
    en: "Emirates Award for Leadership in the Labor Market",
  },
  {
    ar: "برنامج تقنيات استشراف المستقبل واستراتيجيات الابتكار الحكومي",
    en: "Future Foresight Techniques & Government Innovation Strategies Program",
  },
  {
    ar: "دورة التخطيط الفعال لبرامج العمل الذاتية",
    en: "Effective Planning for Self-Work Programs Course",
  },
  {
    ar: "برنامج فن الاتصال والتواصل",
    en: "Art of Communication Program",
  },
  {
    ar: "برنامج المتحدون لصياغة المستقبل",
    en: "United in Shaping the Future Program",
  },
  {
    ar: "برنامج «خليك إيجابي»",
    en: "“Stay Positive” Program",
  },
  {
    ar: "برنامج مهارات العمل الجماعي",
    en: "Teamwork Skills Program",
  },
  {
    ar: "المشاركة في القمة العالمية لرئيسات البرلمانات",
    en: "Participation in the World Summit of Women Speakers of Parliament",
  },
  {
    ar: "المشاركة في قمة البرلمانات الإسلامية",
    en: "Participation in the Islamic Parliaments Summit",
  },
];

const tabs = [
  { id: "office", ar: "عن المكتب", en: "The Office" },
  { id: "lawyer", ar: "عن المحامية", en: "The Lawyer" },
  { id: "services", ar: "الخدمات القانونية", en: "Legal Services" },
  { id: "programs", ar: "البرامج والمشاركات", en: "Programs" },
];

export default function OfficeIntroBanner() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [activeTab, setActiveTab] = useState("office");

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#0B1424] py-14 md:py-20"
    >
      {/* Background image */}
      <Image
        src={BG_IMAGE}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1424]/90 via-[#0B1424]/80 to-[#0B1424]/95" />

      {/* Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[#B58B3A]/[0.08] blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-6 md:px-12">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B58B3A]">
            {isArabic
              ? "مكتب المحامية منيرة الحمادي"
              : "MONIRA AL HAMMADI LAW OFFICE"}
          </span>

          <h2 className="mt-4 font-serif text-2xl leading-relaxed text-white md:text-4xl">
            {isArabic
              ? "هل تبحث عن مكتب محاماة موثوق في أبوظبي، الإمارات العربية المتحدة؟"
              : "Looking for a Trusted Law Office in Abu Dhabi, United Arab Emirates?"}
          </h2>

          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#B58B3A]/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#B58B3A]" />
            <span className="h-px w-12 bg-[#B58B3A]/60" />
          </div>
        </div>

        {/* Main */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Stat card */}
          <div className="relative flex flex-col justify-center border border-[#B58B3A]/40 bg-[#0B1424]/70 p-8 text-center backdrop-blur-md lg:col-span-4">
            <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[#B58B3A]" />
            <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[#B58B3A]" />

            <span className="font-serif text-7xl leading-none text-[#B58B3A] md:text-8xl">
              22
            </span>

            <p className="mt-4 text-sm leading-7 text-white/75">
              {isArabic
                ? "عامًا من الخبرة في جهات حكومية تشريعية وقانونية"
                : "Years of experience in governmental legislative and legal bodies"}
            </p>

            <div className="mx-auto my-5 h-px w-16 bg-[#B58B3A]/50" />

            <p className="text-xs leading-7 text-white/50">
              {isArabic
                ? "بكالوريوس القانون · جائزة الإمارات للريادة في سوق العمل"
                : "Bachelor of Law · Emirates Award for Leadership in the Labor Market"}
            </p>
          </div>

          {/* Tabs panel */}
          <div className="border border-white/10 bg-[#0B1424]/60 p-6 backdrop-blur-md md:p-8 lg:col-span-8">
            {/* Tab navigation */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-white/10">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-3 text-sm transition-colors duration-300 ${
                    activeTab === tab.id
                      ? "text-[#B58B3A]"
                      : "text-white/45 hover:text-white"
                  }`}
                >
                  {isArabic ? tab.ar : tab.en}

                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#B58B3A]" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="min-h-[200px] pt-6 text-start md:min-h-[190px]">
              {activeTab === "office" && (
                <p className="text-sm leading-8 text-white/70">
                  {isArabic
                    ? "يُعد مكتب المحامية منيرة عبد الله سبت الحمادي للمحاماة والاستشارات القانونية، ومقره في الخالدية بأبوظبي، مؤسسة قانونية ذات سمعة طيبة في الأوساط العملية والقانونية، وتُعتبر من أشهر المؤسسات في إمارة أبوظبي في الفترة الأخيرة لما حققته من نجاحات في عدة قضايا شهيرة، خاصة في مجال القضايا الجزائية وقضايا الأموال والشركات."
                    : "Monira Abdullah Sabt Al Hammadi Law Office for Advocacy and Legal Consultations, based in Al Khalidiya, Abu Dhabi, is a legal institution with a strong reputation in professional and legal circles. It has recently become one of the best-known firms in the Emirate of Abu Dhabi for its successes in several prominent cases, particularly in criminal cases and financial and corporate matters."}
                </p>
              )}

              {activeTab === "lawyer" && (
                <p className="text-sm leading-8 text-white/70">
                  {isArabic
                    ? "شخصية عملية قيادية صاحبة تأثير قوي وبصمة واضحة في مجال الأعمال والمجتمع المدني، ولها مشاركات عديدة في المؤتمرات واللقاءات الميدانية والبرامج التدريبية. وهي مترافعة متمكنة جدًا، تتحدث بلسان محامي النقض منذ اللحظة الأولى لنظر القضية."
                    : "A practical and leading figure with strong influence and a clear mark in the business sector and civil society, she has taken part in numerous conferences, field gatherings, and training programs. A highly capable pleader, she argues with the voice of a cassation lawyer from the very first moment a case is heard."}
                </p>
              )}

              {activeTab === "services" && (
                <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {services.map((item) => (
                    <li
                      key={item.en}
                      className="flex items-center gap-3 text-sm text-white/75"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B58B3A]" />
                      {isArabic ? item.ar : item.en}
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === "programs" && (
                <ul className="flex flex-wrap gap-2.5">
                  {credentials.map((item) => (
                    <li
                      key={item.en}
                      className="border border-[#B58B3A]/40 px-3.5 py-1.5 text-xs leading-6 text-white/70 transition-colors duration-300 hover:border-[#B58B3A] hover:text-[#B58B3A]"
                    >
                      {isArabic ? item.ar : item.en}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}