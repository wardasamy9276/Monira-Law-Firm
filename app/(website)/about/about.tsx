"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

/* ---------- هوك: يكشف ظهور العنصر في الشاشة ---------- */
function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/* ---------- عدّاد يبدأ من صفر عند الظهور ---------- */
function useCountUp(target: number, start: boolean, duration = 1600) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    const begin = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - begin) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target, duration]);

  return value;
}

/* ---------- ظهور تدريجي للعناصر ---------- */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- البيانات ---------- */
const highlights = [
  {
    ar: "خبرة اثنين وعشرين عامًا من العمل في جهات حكومية تشريعية وقانونية.",
    en: "Twenty-two years of work in governmental legislative and legal bodies.",
  },
  {
    ar: "حاصلة على بكالوريوس القانون.",
    en: "Holds a bachelor's degree in law.",
  },
  {
    ar: "تقود مؤسسة قانونية ذات سمعة طيبة في الأوساط العملية والقانونية، وتُعد من أشهر المؤسسات في إمارة أبوظبي في الفترة الأخيرة.",
    en: "Leads a legal institution with a strong reputation in professional circles, counted among the best-known firms in Abu Dhabi in recent times.",
  },
  {
    ar: "نجاحات في عدة قضايا شهيرة، خاصة في القضايا الجزائية وقضايا الأموال والشركات.",
    en: "Successes in several prominent cases, especially criminal cases and financial and corporate matters.",
  },
  {
    ar: "حاصلة على جائزة الإمارات للريادة في سوق العمل.",
    en: "Recipient of the Emirates Award for Leadership in the Labor Market.",
  },
];

export default function ArchPortraitFeature() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const badge = useInView<HTMLDivElement>(0.4);
  const years = useCountUp(22, badge.inView);

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#050914] py-20 text-white sm:py-24 lg:py-32"
    >
      {/* إضاءة خلفية */}
      <div className="pointer-events-none absolute -top-20 start-0 h-[380px] w-[380px] rounded-full bg-[#E5BF78]/10 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 end-0 h-[340px] w-[340px] rounded-full bg-[#A98752]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
          {/* ===== الصورة داخل قوس ===== */}
          <Reveal className="flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-[360px]">
              {/* حلقة ذهبية متقطعة تدور ببطء */}
              <div className="pointer-events-none absolute -inset-5 animate-[spin_40s_linear_infinite] rounded-t-[999px] rounded-b-3xl border border-dashed border-[#E5BF78]/30" />

              {/* إطار القوس بالإزاحة */}
              <div className="pointer-events-none absolute inset-0 translate-y-4 rounded-t-[999px] rounded-b-2xl border border-[#E5BF78]/40 ltr:translate-x-4 rtl:-translate-x-4" />

              {/* القوس + الصورة */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-2xl border border-[#E5BF78]/50 bg-[#0B1425]">
                <Image
                  src="/assets/img/Untitled1.jpg"
                  alt={
                    isArabic
                      ? "المحامية منيرة عبد الله سبت"
                      : "Advocate Monira Abdullah Sabt Al Hammadi"
                  }
                  fill
                  sizes="(min-width: 1024px) 360px, 90vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/70 via-transparent to-transparent" />
              </div>

              {/* شارة السنوات (عدّاد) */}
              <div
                ref={badge.ref}
                className="absolute -bottom-8 z-10 flex h-28 w-28 items-center justify-center rounded-full border border-[#E5BF78]/50 bg-[#070D1B] shadow-[0_0_40px_rgba(229,191,120,0.18)] ltr:-right-4 rtl:-left-4 sm:h-32 sm:w-32"
              >
                <div className="absolute inset-1.5 animate-[spin_14s_linear_infinite] rounded-full border border-dashed border-[#E5BF78]/50" />
                <div className="text-center leading-tight">
                  <span className="block text-3xl font-extrabold text-[#E5BF78] sm:text-4xl">
                    {years}
                  </span>
                  <span className="mt-0.5 block text-[10px] text-white/70 sm:text-xs">
                    {isArabic ? "عامًا من الخبرة" : "Years of Practice"}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ===== النص ===== */}
          <div className="text-start lg:col-span-7">
            <Reveal>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-10 bg-[#E5BF78]" />
                <span className="text-xs font-semibold tracking-[3px] text-[#E5BF78] sm:text-sm">
                  {isArabic ? "عن المحامية" : "THE ADVOCATE"}
                </span>
              </div>

              <h2 className="font-serif text-3xl leading-[1.4] text-white sm:text-4xl lg:text-5xl">
                {isArabic ? (
                  <>
                    المحامية{" "}
                    <span className="text-[#E5BF78]">منيرة عبد الله سبت </span>
                  </>
                ) : (
                  <>
                    Advocate{" "}
                    <span className="text-[#E5BF78]">
                      Monira Abdullah Sabt Al Hammadi
                    </span>
                  </>
                )}
              </h2>
            </Reveal>

            {/* اقتباس */}
            <Reveal delay={120}>
              <div className="relative mt-8 border-[#E5BF78]/50 py-1 ltr:border-l-2 ltr:pl-6 rtl:border-r-2 rtl:pr-6">
                <span className="pointer-events-none absolute -top-5 font-serif text-6xl leading-none text-[#E5BF78]/25 ltr:-left-1 rtl:-right-1">
                  “
                </span>
                <p className="font-serif text-lg leading-[1.9] text-white/90 sm:text-xl">
                  {isArabic
                    ? "مترافعة جيدة جدًا، تتحدث بلسان محامي النقض منذ اللحظة الأولى لنظر القضية."
                    : "A highly capable pleader, speaking with the voice of a cassation lawyer from the very first moment a case is heard."}
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-7 max-w-2xl text-sm leading-[2] text-white/70 sm:text-base">
                {isArabic
                  ? "شخصية عملية قيادية صاحبة تأثير قوي وبصمة واضحة في مجال الأعمال والمجتمع المدني، ولها مشاركات عديدة في المؤتمرات واللقاءات الميدانية والبرامج التدريبية."
                  : "A practical, leading figure with strong influence and a clear mark in business and civil society, with numerous participations in conferences, field gatherings, and training programs."}
              </p>
            </Reveal>

            {/* نقاط التميّز */}
            <ul className="mt-8 space-y-4">
              {highlights.map((item, i) => (
                <li key={item.en}>
                  <Reveal delay={260 + i * 110}>
                    <div className="group flex items-start gap-4">
                      <span className="mt-2.5 flex h-2 w-2 shrink-0 rotate-45 bg-[#E5BF78] transition-transform duration-300 group-hover:scale-150" />
                      <p className="text-sm leading-[1.9] text-white/75 transition-colors duration-300 group-hover:text-white sm:text-base">
                        {isArabic ? item.ar : item.en}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            {/* زرار بسيط */}
            <Reveal delay={800}>
              <div className="mt-9">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#E5BF78]/60 px-6 py-2.5 text-sm font-semibold text-[#E5BF78] transition-all duration-300 hover:border-[#E5BF78] hover:bg-[#E5BF78] hover:text-[#070D1B]"
                >
                  <span>
                    {isArabic ? "احجز استشارتك" : "Book a Consultation"}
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
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* فاصل ذهبي سفلي */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
    </section>
  );
}