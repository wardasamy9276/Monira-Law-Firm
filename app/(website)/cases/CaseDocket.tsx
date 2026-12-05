"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

const cases = [
  {
    id: "criminal",
    ar: {
      title: "القضايا الجزائية الكبرى",
      summary: "دفاع جنائي متمرس أمام مختلف درجات المحاكم",
      description:
        "دفاع جنائي متمرس وترافع احترافي في القضايا الجزائية الكبرى أمام مختلف درجات المحاكم، مع سجل حافل بالنجاحات في إمارة أبوظبي، وهي من أبرز المجالات التي اشتهر بها المكتب.",
      points: [
        "الدفاع أمام مختلف درجات المحاكم",
        "إعداد المذكرات والدفوع",
        "متابعة الإجراءات الجزائية",
      ],
    },
    en: {
      title: "Major Criminal Cases",
      summary: "Seasoned criminal defense before all court levels",
      description:
        "Seasoned criminal defense and courtroom advocacy in major penal cases across all court levels, backed by a proven track record in Abu Dhabi, and one of the fields the office is best known for.",
      points: [
        "Defense before all court levels",
        "Preparing pleadings and defenses",
        "Following up on criminal procedures",
      ],
    },
  },
  {
    id: "corporate",
    ar: {
      title: "قضايا الأموال والشركات",
      summary: "ترافع في المنازعات التجارية وحماية المصالح",
      description:
        "إدارة والترافع في قضايا الأموال والمنازعات التجارية والشركات، وحماية المصالح الاستثمارية والمؤسسية بأعلى مستويات الكفاءة، ولها نجاحات في عدة قضايا شهيرة في هذا المجال.",
      points: [
        "قضايا الأموال",
        "المنازعات التجارية",
        "قضايا الشركات وحماية المصالح المؤسسية",
      ],
    },
    en: {
      title: "Financial & Corporate Cases",
      summary: "Litigating commercial disputes and protecting interests",
      description:
        "Handling and litigating financial claims, commercial conflicts, and corporate disputes to protect investment and institutional interests, with successes in several prominent cases in this field.",
      points: [
        "Financial claims",
        "Commercial disputes",
        "Corporate cases and institutional interests",
      ],
    },
  },
  {
    id: "civil",
    ar: {
      title: "القضايا المدنية وقضايا الأسرة",
      summary: "تمثيل شامل بأعلى درجات الخصوصية",
      description:
        "تمثيل قانوني شامل في المنازعات المدنية وقضايا الأسرة والأحوال الشخصية، بأعلى درجات الخصوصية والحكمة القانونية لحماية الحقوق.",
      points: [
        "المنازعات المدنية",
        "قضايا الأسرة والأحوال الشخصية",
        "خصوصية تامة وحماية للحقوق",
      ],
    },
    en: {
      title: "Civil & Family Cases",
      summary: "Comprehensive representation with full confidentiality",
      description:
        "Comprehensive legal representation in civil disputes and family and personal status matters, with utmost confidentiality, sensitivity, and legal precision to protect rights.",
      points: [
        "Civil disputes",
        "Family and personal status matters",
        "Full confidentiality and protection of rights",
      ],
    },
  },
  {
    id: "cassation",
    ar: {
      title: "طعون النقض والتمييز",
      summary: "صياغة الطعون برؤية قانونية معمّقة",
      description:
        "إعداد وصياغة صحف الطعون أمام محاكم النقض والتمييز برؤية قانونية معمّقة، فالمحامية تتحدث بلسان محامي النقض منذ اللحظة الأولى لنظر القضية.",
      points: ["طعون النقض", "طعون التمييز", "إعداد وصياغة صحف الطعون"],
    },
    en: {
      title: "Cassation & Appeal Challenges",
      summary: "Drafting challenges with deep legal rigor",
      description:
        "Drafting and arguing petitions before the Cassation and Appeal courts with deep legal rigor, as the advocate pleads with the voice of a cassation lawyer from the very first moment.",
      points: [
        "Cassation appeals",
        "Appeal challenges",
        "Drafting appeal petitions",
      ],
    },
  },
  {
    id: "enforcement",
    ar: {
      title: "تنفيذ الأحكام",
      summary: "استيفاء الحقوق المحكوم بها على أرض الواقع",
      description:
        "متابعة إجراءات تنفيذ الأحكام والسندات التنفيذية بكفاءة وسرعة، لضمان استيفاء الحقوق المحكوم بها على أرض الواقع.",
      points: [
        "متابعة تنفيذ الأحكام",
        "السندات التنفيذية",
        "استيفاء الحقوق المحكوم بها",
      ],
    },
    en: {
      title: "Enforcement of Judgments",
      summary: "Recovering adjudicated rights on the ground",
      description:
        "Following up on judgment and writ enforcement efficiently and quickly, to ensure the adjudicated rights are fully recovered on the ground.",
      points: [
        "Following up on judgment enforcement",
        "Executive instruments",
        "Recovery of adjudicated rights",
      ],
    },
  },
];

const stages = [
  { ar: "دراسة الملف", en: "File review" },
  { ar: "المذكرات", en: "Pleadings" },
  { ar: "الترافع", en: "Litigation" },
  { ar: "الحكم والمتابعة", en: "Ruling & follow-up" },
];

export default function CaseDocket() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [openId, setOpenId] = useState<string | null>(cases[0].id);
  const sectionRef = useRef<HTMLElement | null>(null);

  /* فتح الصف تلقائيًا لو الرابط فيه #criminal ... */
  useEffect(() => {
    const syncWithHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash || !cases.some((c) => c.id === hash)) return;

      setOpenId(hash);
      setTimeout(() => {
        document
          .getElementById(hash)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    };

    syncWithHash();
    window.addEventListener("hashchange", syncWithHash);
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, []);

  return (
    <section
      ref={sectionRef}
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#050914] py-20 text-white sm:py-24 lg:py-32"
    >
      {/* إضاءة خلفية */}
      <div className="pointer-events-none absolute -top-10 start-0 h-[380px] w-[380px] rounded-full bg-[#E5BF78]/[0.07] blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 end-0 h-[340px] w-[340px] rounded-full bg-[#A98752]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1100px] px-6 sm:px-10 lg:px-16">
        {/* العنوان */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#E5BF78]/25 pb-8 sm:mb-16 md:flex-row md:items-end">
          <div className="text-start">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#E5BF78]" />
              <span className="text-xs font-semibold tracking-[3px] text-[#E5BF78] sm:text-sm">
                {isArabic ? "جدول القضايا" : "THE DOCKET"}
              </span>
            </div>

            <h2 className="font-serif text-3xl leading-[1.45] text-white sm:text-4xl lg:text-5xl">
              {isArabic ? (
                <>
                  خمسة مجالات <span className="text-[#E5BF78]">للترافع</span>
                </>
              ) : (
                <>
                  Five fields of <span className="text-[#E5BF78]">advocacy</span>
                </>
              )}
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-[2] text-white/55">
            {isArabic
              ? "اضغطي على أي نوع لتعرفي كيف يتعامل المكتب مع قضاياه."
              : "Select any field to see how the office handles its cases."}
          </p>
        </div>

        {/* الصفوف */}
        <ul>
          {cases.map((item, index) => {
            const content = isArabic ? item.ar : item.en;
            const isOpen = openId === item.id;

            return (
              <li key={item.id} id={item.id} className="scroll-mt-28">
                <div className="group relative border-b border-white/10">
                  {/* خط ذهبي يترسم عند الفتح */}
                  <span
                    className="pointer-events-none absolute bottom-[-1px] start-0 h-px bg-[#E5BF78] transition-all duration-700 ease-out"
                    style={{ width: isOpen ? "100%" : "0%" }}
                  />

                  {/* رأس الصف */}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="relative flex w-full items-center gap-4 overflow-hidden py-6 text-start sm:gap-8 sm:py-8"
                  >
                    {/* مسحة ذهبية عند الـ hover */}
                    <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-[#E5BF78]/[0.08] to-transparent transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right rtl:bg-gradient-to-l" />

                    {/* الرقم المفرّغ */}
                    <span
                      dir="ltr"
                      className="relative w-16 shrink-0 font-serif text-4xl font-bold leading-none transition-all duration-500 sm:w-24 sm:text-6xl"
                      style={{
                        WebkitTextStroke: `1.5px ${
                          isOpen ? "#E5BF78" : "rgba(229,191,120,0.3)"
                        }`,
                        color: isOpen ? "#E5BF78" : "transparent",
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="relative min-w-0 flex-1">
                      <span
                        className={`block font-serif text-xl leading-[1.5] transition-colors duration-300 sm:text-3xl ${
                          isOpen ? "text-[#E5BF78]" : "text-white group-hover:text-[#E5BF78]"
                        }`}
                      >
                        {content.title}
                      </span>
                      <span className="mt-1 block text-xs text-white/45 sm:text-sm">
                        {content.summary}
                      </span>
                    </span>

                    {/* علامة + تلف */}
                    <span
                      className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xl transition-all duration-500 sm:h-12 sm:w-12 ${
                        isOpen
                          ? "rotate-45 border-[#E5BF78] bg-[#E5BF78] text-[#070D1B]"
                          : "border-white/20 text-[#E5BF78] group-hover:border-[#E5BF78]"
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {/* المحتوى المفتوح */}
                  <div
                    className="grid transition-all duration-700 ease-in-out"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-1 gap-10 pb-10 ps-0 text-start sm:ps-32 lg:grid-cols-12 lg:gap-14">
                        {/* الوصف والنقاط */}
                        <div className="lg:col-span-7">
                          <p className="text-sm leading-[2.1] text-white/75 sm:text-base">
                            {content.description}
                          </p>

                          <ul className="mt-6 space-y-3">
                            {content.points.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-3 text-sm leading-[1.9] text-white/80 sm:text-base"
                              >
                                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E5BF78]" />
                                {point}
                              </li>
                            ))}
                          </ul>

                          <Link
                            href="/contact"
                            className="group/cta mt-8 inline-flex items-center gap-2 border-b border-[#E5BF78]/50 pb-1 text-sm font-semibold text-[#E5BF78] transition-all duration-300 hover:gap-3 hover:border-[#E5BF78] hover:text-white"
                          >
                            <span>
                              {isArabic ? "استشيري المكتب في قضيتك" : "Consult the office on your case"}
                            </span>
                            <span>{isArabic ? "←" : "→"}</span>
                          </Link>
                        </div>

                        {/* مراحل القضية */}
                        <div className="lg:col-span-5">
                          <span className="text-[11px] font-semibold tracking-[3px] text-[#E5BF78]/80">
                            {isArabic ? "مسار العمل على القضية" : "HOW A CASE IS HANDLED"}
                          </span>

                          <ol className="relative mt-5 space-y-5">
                            <span className="absolute inset-y-2 start-[7px] w-px bg-white/10" />
                            {stages.map((stage, i) => (
                              <li
                                key={stage.en}
                                className="relative flex items-center gap-4 transition-all duration-700"
                                style={{
                                  transitionDelay: isOpen ? `${300 + i * 120}ms` : "0ms",
                                  opacity: isOpen ? 1 : 0,
                                  transform: `translateX(${isOpen ? 0 : isArabic ? 14 : -14}px)`,
                                }}
                              >
                                <span className="relative z-10 h-[15px] w-[15px] shrink-0 rotate-45 border border-[#E5BF78] bg-[#050914]" />
                                <span className="text-sm text-white/80">
                                  {isArabic ? stage.ar : stage.en}
                                </span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* فاصل ذهبي سفلي */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
    </section>
  );
}