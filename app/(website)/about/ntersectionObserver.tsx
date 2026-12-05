"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";

const pillars = [
  {
    number: "I",
    titleAr: "الخبرة",
    titleEn: "Experience",
    descAr:
      "اثنان وعشرون عامًا من العمل في جهات حكومية تشريعية وقانونية، مدعومة ببكالوريوس القانون.",
    descEn:
      "Twenty-two years in governmental legislative and legal bodies, backed by a bachelor's degree in law.",
    height: 250,
  },
  {
    number: "II",
    titleAr: "الترافع",
    titleEn: "Advocacy",
    descAr:
      "مترافعة تتحدث بلسان محامي النقض منذ اللحظة الأولى لنظر القضية، ونجاحات في القضايا الجزائية وقضايا الأموال والشركات.",
    descEn:
      "A pleader who speaks with the voice of a cassation lawyer from day one, with successes in criminal and financial and corporate cases.",
    height: 310,
  },
  {
    number: "III",
    titleAr: "الريادة",
    titleEn: "Leadership",
    descAr:
      "شخصية قيادية صاحبة بصمة واضحة في الأعمال والمجتمع المدني، وحاصلة على جائزة الإمارات للريادة في سوق العمل.",
    descEn:
      "A leading figure with a clear mark in business and civil society, and recipient of the Emirates Award for Leadership in the Labor Market.",
    height: 270,
  },
];

export default function LegalPillars() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#050914] py-20 text-white sm:py-24 lg:py-32"
    >
      {/* إضاءة خلفية */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[#E5BF78]/[0.07] blur-[150px]" />

      <div
        ref={ref}
        className="relative z-10 mx-auto max-w-[1100px] px-6 sm:px-10 lg:px-16"
      >
        {/* العنوان */}
        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
          <span className="text-xs font-semibold tracking-[3px] text-[#E5BF78] sm:text-sm">
            {isArabic ? "أركان المسيرة" : "THE FOUNDATIONS"}
          </span>

          <h2 className="mt-4 font-serif text-3xl leading-[1.4] text-white sm:text-4xl lg:text-5xl">
            {isArabic ? (
              <>
                ثلاثة أعمدة تقوم عليها{" "}
                <span className="text-[#E5BF78]">الثقة</span>
              </>
            ) : (
              <>
                Three pillars that{" "}
                <span className="text-[#E5BF78]">trust is built on</span>
              </>
            )}
          </h2>
        </div>

        {/* السقف المثلثي */}
        <div className="relative mx-auto mb-1 hidden h-[70px] w-full sm:block">
          <div
            className="absolute inset-0 transition-all duration-1000 ease-out"
            style={{
              clipPath: "polygon(50% 0, 100% 100%, 0 100%)",
              background:
                "linear-gradient(to bottom, rgba(229,191,120,0.55), rgba(229,191,120,0.08))",
              opacity: visible ? 1 : 0,
              transform: `translateY(${visible ? 0 : -20}px)`,
            }}
          />
          <div
            className="absolute inset-[2px] transition-all duration-1000 ease-out"
            style={{
              clipPath: "polygon(50% 0, 100% 100%, 0 100%)",
              background: "#050914",
              opacity: visible ? 1 : 0,
            }}
          />
          <span className="absolute inset-x-0 bottom-2 text-center text-[10px] tracking-[6px] text-[#E5BF78]/80">
            LAW · KNOWLEDGE · JUSTICE
          </span>
        </div>

        {/* العارضة العلوية */}
        <div
          className="mx-auto h-[6px] w-full bg-gradient-to-r from-transparent via-[#E5BF78] to-transparent transition-all duration-1000"
          style={{ opacity: visible ? 1 : 0, transform: `scaleX(${visible ? 1 : 0})` }}
        />

        {/* الأعمدة */}
        <div className="mt-8 grid grid-cols-1 gap-14 sm:grid-cols-3 sm:gap-8 lg:gap-14">
          {pillars.map((pillar, i) => (
            <div key={pillar.number} className="group flex flex-col items-center">
              {/* العمود */}
              <div className="flex w-full max-w-[120px] flex-col items-center sm:max-w-[130px]">
                <div
                  className="flex w-full origin-bottom flex-col items-center transition-all duration-[1400ms] ease-out"
                  style={{
                    transitionDelay: `${i * 250}ms`,
                    transform: `scaleY(${visible ? 1 : 0})`,
                    opacity: visible ? 1 : 0,
                    height: `${pillar.height * 0.7}px`,
                  }}
                >
                  {/* تاج العمود */}
                  <div className="h-[10px] w-full bg-[#E5BF78]/70 transition-colors duration-500 group-hover:bg-[#F2D28C]" />
                  <div className="h-[6px] w-[86%] bg-[#E5BF78]/40" />

                  {/* بدن العمود بخطوط رأسية */}
                  <div
                    className="relative w-[70%] flex-1 border-x border-[#E5BF78]/40 transition-all duration-500 group-hover:border-[#F2D28C] group-hover:shadow-[0_0_40px_rgba(229,191,120,0.25)]"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(229,191,120,0.22) 0, rgba(229,191,120,0.22) 1px, transparent 1px, transparent 9px)",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-[#E5BF78]/[0.12] via-transparent to-[#E5BF78]/[0.08]" />
                    <span className="absolute inset-x-0 top-5 text-center font-serif text-2xl text-[#E5BF78]/90 sm:text-3xl">
                      {pillar.number}
                    </span>
                  </div>

                  {/* قاعدة العمود */}
                  <div className="h-[6px] w-[86%] bg-[#E5BF78]/40" />
                  <div className="h-[10px] w-full bg-[#E5BF78]/70 transition-colors duration-500 group-hover:bg-[#F2D28C]" />
                </div>
              </div>

              {/* النص */}
              <div
                className="mt-8 text-center transition-all duration-1000 ease-out"
                style={{
                  transitionDelay: `${600 + i * 250}ms`,
                  opacity: visible ? 1 : 0,
                  transform: `translateY(${visible ? 0 : 20}px)`,
                }}
              >
                <h3 className="font-serif text-xl text-[#E5BF78] transition-colors duration-300 group-hover:text-white sm:text-2xl">
                  {isArabic ? pillar.titleAr : pillar.titleEn}
                </h3>
                <div className="mx-auto my-4 h-px w-10 bg-[#E5BF78]/50 transition-all duration-500 group-hover:w-20" />
                <p className="mx-auto max-w-[300px] text-sm leading-[2] text-white/65">
                  {isArabic ? pillar.descAr : pillar.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* القاعدة الأرضية */}
        <div className="mt-10 space-y-1.5">
          <div
            className="mx-auto h-[6px] w-full bg-gradient-to-r from-transparent via-[#E5BF78]/70 to-transparent transition-all duration-1000"
            style={{
              transitionDelay: "1200ms",
              opacity: visible ? 1 : 0,
              transform: `scaleX(${visible ? 1 : 0})`,
            }}
          />
          <div
            className="mx-auto h-[6px] w-[94%] bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent transition-all duration-1000"
            style={{
              transitionDelay: "1400ms",
              opacity: visible ? 1 : 0,
              transform: `scaleX(${visible ? 1 : 0})`,
            }}
          />
        </div>
      </div>

      {/* فاصل ذهبي سفلي */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
    </section>
  );
}