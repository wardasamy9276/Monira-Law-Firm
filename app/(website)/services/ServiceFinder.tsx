"use client";

import { useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";

const WHATSAPP = "971555999558";

const needs = [
  {
    ar: {
      need: "استشارة قانونية قبل اتخاذ قرار",
      service: "الاستشارات القانونية",
      description:
        "استشارات متخصصة ودقيقة للأفراد والشركات، مبنية على خبرة تشريعية وقانونية تمتد 22 عامًا، لضمان سلامة القرارات والخطوات القانونية.",
    },
    en: {
      need: "legal advice before making a decision",
      service: "Legal Consultations",
      description:
        "Specialized, precise counsel for individuals and companies, grounded in 22 years of legislative and legal expertise, to safeguard every decision and step.",
    },
  },
  {
    ar: {
      need: "الدفاع في قضية جزائية كبرى",
      service: "القضايا الجنائية الكبرى",
      description:
        "دفاع جنائي متمرس وترافع احترافي أمام مختلف درجات المحاكم، مع سجل حافل بالنجاحات في إمارة أبوظبي.",
    },
    en: {
      need: "defense in a major criminal case",
      service: "Major Criminal Cases",
      description:
        "Seasoned criminal defense and courtroom advocacy across all court levels, backed by a proven track record in Abu Dhabi.",
    },
  },
  {
    ar: {
      need: "حل نزاع مدني أو مسألة أسرية",
      service: "القضايا المدنية وقضايا الأسرة",
      description:
        "تمثيل قانوني شامل في المنازعات المدنية وقضايا الأسرة والأحوال الشخصية بأعلى درجات الخصوصية لحماية الحقوق.",
    },
    en: {
      need: "resolving a civil dispute or family matter",
      service: "Civil & Family Cases",
      description:
        "Comprehensive representation in civil disputes and family and personal status matters, with utmost confidentiality to protect your rights.",
    },
  },
  {
    ar: {
      need: "قضية تخص الأموال أو الشركات",
      service: "قضايا الأموال والشركات",
      description:
        "إدارة والترافع في قضايا الأموال والمنازعات التجارية والشركات، وحماية المصالح الاستثمارية والمؤسسية.",
    },
    en: {
      need: "a financial or corporate case",
      service: "Financial & Corporate Cases",
      description:
        "Handling and litigating financial claims, commercial conflicts, and corporate disputes to protect investment and institutional interests.",
    },
  },
  {
    ar: {
      need: "عقد أريد صياغته أو مراجعته",
      service: "العقود التجارية والمدنية",
      description:
        "صياغة ومراجعة وتدقيق العقود التجارية والمدنية والاتفاقيات بما يحفظ حقوق الأطراف ويمنع نشوء النزاعات المستقبلية.",
    },
    en: {
      need: "drafting or reviewing a contract",
      service: "Commercial & Civil Contracts",
      description:
        "Drafting, reviewing, and auditing commercial and civil contracts and agreements to secure party rights and prevent future disputes.",
    },
  },
  {
    ar: {
      need: "الطعن في حكم أمام النقض أو التمييز",
      service: "طعون النقض والتمييز",
      description:
        "إعداد وصياغة صحف الطعون أمام محاكم النقض والتمييز، برؤية قانونية معمّقة تتحدث بلسان محامي النقض منذ اللحظة الأولى.",
    },
    en: {
      need: "challenging a judgment before the Cassation Court",
      service: "Cassation & Appeal Challenges",
      description:
        "Drafting and arguing petitions before the Cassation Courts with deep legal rigor, pleading with cassation-level precision from day one.",
    },
  },
  {
    ar: {
      need: "تنفيذ حكم صدر لصالحي",
      service: "تنفيذ الأحكام",
      description:
        "متابعة إجراءات تنفيذ الأحكام والسندات التنفيذية بكفاءة وسرعة لضمان استيفاء الحقوق المحكوم بها على أرض الواقع.",
    },
    en: {
      need: "enforcing a judgment issued in my favor",
      service: "Enforcement of Judgments",
      description:
        "Following up on judgment and writ enforcement efficiently, to ensure the adjudicated rights are fully recovered on the ground.",
    },
  },
];

const checklist = [
  { ar: "العقود والمراسلات المتعلقة بالموضوع", en: "Relevant contracts and correspondence" },
  { ar: "أي مستندات داعمة للوقائع", en: "Any documents supporting the facts" },
  { ar: "ملخص واضح للوقائع بالترتيب", en: "A clear, ordered summary of the facts" },
];

export default function ServiceFinder() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [active, setActive] = useState(0);
  const current = isArabic ? needs[active].ar : needs[active].en;

  const message = isArabic
    ? `مرحبًا، أحتاج إلى خدمة: ${current.service}`
    : `Hello, I need the service: ${current.service}`;

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#050914] py-20 text-white sm:py-24 lg:py-32"
    >
      <style>{`
        @keyframes finder-in {
          from { opacity: 0; transform: translateY(14px); filter: blur(4px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes finder-tick {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>

      {/* إضاءة خلفية */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[640px] -translate-x-1/2 rounded-full bg-[#E5BF78]/[0.07] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1100px] px-6 sm:px-10 lg:px-16">
        {/* العنوان */}
        <div className="mb-10 text-center sm:mb-14">
          <span className="text-xs font-semibold tracking-[3px] text-[#E5BF78] sm:text-sm">
            {isArabic ? "ما الذي تحتاجينه؟" : "WHAT DO YOU NEED?"}
          </span>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#E5BF78]/50" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#E5BF78]" />
            <span className="h-px w-12 bg-[#E5BF78]/50" />
          </div>
        </div>

        {/* الجملة الكبيرة */}
        <h2 className="text-center font-serif text-3xl leading-[1.6] text-white/90 sm:text-4xl lg:text-5xl lg:leading-[1.55]">
          {isArabic ? "أحتاج إلى " : "I need "}
          <span
            key={`need-${active}`}
            className="inline-block text-[#E5BF78]"
            style={{ animation: "finder-in 0.6s ease-out both" }}
          >
            <span className="border-b-2 border-[#E5BF78]/50 pb-1">
              {current.need}
            </span>
          </span>
        </h2>

        {/* الأزرار */}
        <div
          role="group"
          aria-label={isArabic ? "اختاري حالتك" : "Choose your situation"}
          className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5 sm:mt-12 sm:gap-3"
        >
          {needs.map((item, index) => {
            const label = isArabic ? item.ar.service : item.en.service;
            const isActive = index === active;

            return (
              <button
                key={item.en.service}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(index)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 sm:px-5 sm:text-sm ${
                  isActive
                    ? "border-[#E5BF78] bg-[#E5BF78] text-[#070D1B] shadow-[0_0_24px_rgba(229,191,120,0.35)]"
                    : "border-white/20 text-white/65 hover:border-[#E5BF78]/70 hover:text-[#E5BF78]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* لوحة النتيجة */}
        <div
          key={`panel-${active}`}
          className="relative mt-12 overflow-hidden border border-[#E5BF78]/25 bg-gradient-to-br from-[#10192E] via-[#0A1224] to-[#070D1B] p-7 sm:mt-14 sm:p-10 lg:p-12"
          style={{ animation: "finder-in 0.7s ease-out both" }}
        >
          <span className="absolute start-3 top-3 h-6 w-6 border-s border-t border-[#E5BF78]" />
          <span className="absolute bottom-3 end-3 h-6 w-6 border-b border-e border-[#E5BF78]" />

          {/* الرقم المفرّغ */}
          <span
            dir="ltr"
            className="pointer-events-none absolute -top-4 end-4 select-none font-serif text-[120px] font-bold leading-none text-transparent sm:text-[170px]"
            style={{ WebkitTextStroke: "1.5px rgba(229,191,120,0.16)" }}
          >
            {String(active + 1).padStart(2, "0")}
          </span>

          <div className="relative grid grid-cols-1 gap-10 text-start lg:grid-cols-12 lg:gap-14">
            {/* الخدمة */}
            <div className="lg:col-span-7">
              <span className="text-[11px] font-semibold tracking-[3px] text-[#E5BF78]/80">
                {isArabic ? "الخدمة المناسبة لك" : "THE RIGHT SERVICE FOR YOU"}
              </span>
              <h3 className="mt-3 font-serif text-2xl leading-[1.5] text-white sm:text-3xl">
                {current.service}
              </h3>
              <div className="my-5 h-px w-16 bg-[#E5BF78]/60" />
              <p className="max-w-xl text-sm leading-[2] text-white/70 sm:text-base">
                {current.description}
              </p>
            </div>

            {/* القائمة */}
            <div className="lg:col-span-5">
              <span className="text-[11px] font-semibold tracking-[3px] text-[#E5BF78]/80">
                {isArabic ? "جهّزي قبل التواصل" : "PREPARE BEFORE YOU REACH OUT"}
              </span>

              <ul className="mt-4 space-y-4">
                {checklist.map((item, i) => (
                  <li key={item.en} className="flex items-start gap-3">
                    <svg
                      viewBox="0 0 24 24"
                      className="mt-1 h-5 w-5 shrink-0 text-[#E5BF78]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" opacity="0.35" />
                      <path
                        d="M7 12.5l3.2 3.2L17 9"
                        strokeDasharray="24"
                        style={{
                          animation: `finder-tick 0.5s ease-out ${
                            0.35 + i * 0.2
                          }s both`,
                        }}
                      />
                    </svg>
                    <span className="text-sm leading-[1.9] text-white/80">
                      {isArabic ? item.ar : item.en}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-2 rounded-full border border-[#E5BF78] bg-[#E5BF78] px-6 py-2.5 text-sm font-bold text-[#070D1B] transition-all duration-300 hover:bg-transparent hover:text-[#E5BF78]"
              >
                <span>
                  {isArabic ? "تواصلي عبر واتساب" : "Chat on WhatsApp"}
                </span>
                <span
                  className={`transition-transform duration-300 ${
                    isArabic
                      ? "group-hover:-translate-x-1"
                      : "group-hover:translate-x-1"
                  }`}
                >
                  {isArabic ? "←" : "→"}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* فاصل ذهبي سفلي */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
    </section>
  );
}