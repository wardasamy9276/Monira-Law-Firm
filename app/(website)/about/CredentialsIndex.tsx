"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";

/* ---------- ظهور تدريجي عند النزول ---------- */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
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
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- البيانات ---------- */
type Category = "award" | "summit" | "training";

const items: {
  category: Category;
  ar: string;
  en: string;
}[] = [
  {
    category: "award",
    ar: "جائزة الإمارات للريادة في سوق العمل",
    en: "Emirates Award for Leadership in the Labor Market",
  },
  {
    category: "summit",
    ar: "المشاركة في القمة العالمية لرئيسات البرلمانات",
    en: "World Summit of Women Speakers of Parliament",
  },
  {
    category: "summit",
    ar: "المشاركة في قمة البرلمانات الإسلامية",
    en: "Islamic Parliaments Summit",
  },
  {
    category: "training",
    ar: "تقنيات استشراف المستقبل واستراتيجيات الابتكار الحكومي",
    en: "Future Foresight Techniques & Government Innovation Strategies",
  },
  {
    category: "training",
    ar: "دورة التخطيط الفعال لبرامج العمل الذاتية",
    en: "Effective Planning for Self-Work Programs",
  },
  {
    category: "training",
    ar: "البرنامج التدريبي لفن الاتصال والتواصل",
    en: "Art of Communication Training Program",
  },
  {
    category: "training",
    ar: "البرنامج التدريبي «المتحدون لصياغة المستقبل»",
    en: "“United in Shaping the Future” Training Program",
  },
  {
    category: "training",
    ar: "البرنامج التدريبي «خليك إيجابي»",
    en: "“Stay Positive” Training Program",
  },
  {
    category: "training",
    ar: "برنامج مهارات العمل الجماعي",
    en: "Teamwork Skills Program",
  },
];

const categoryLabels: Record<Category, { ar: string; en: string }> = {
  award: { ar: "جائزة", en: "Award" },
  summit: { ar: "قمة", en: "Summit" },
  training: { ar: "برنامج تدريبي", en: "Training" },
};

const tabs: { id: "all" | Category; ar: string; en: string }[] = [
  { id: "all", ar: "الكل", en: "All" },
  { id: "award", ar: "الجوائز", en: "Awards" },
  { id: "summit", ar: "القمم", en: "Summits" },
  { id: "training", ar: "البرامج", en: "Programs" },
];

export default function CredentialsIndex() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [active, setActive] = useState<"all" | Category>("all");

  const filtered =
    active === "all" ? items : items.filter((i) => i.category === active);

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full bg-[#050914] py-20 text-white sm:py-24 lg:py-32"
    >
      {/* إضاءة خلفية */}
      <div className="pointer-events-none absolute end-0 top-1/3 h-[380px] w-[380px] rounded-full bg-[#E5BF78]/[0.07] blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 start-0 h-[320px] w-[320px] rounded-full bg-[#A98752]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
          {/* ===== العمود الثابت ===== */}
          <div className="lg:col-span-4">
            <div className="text-start lg:sticky lg:top-28">
              <Reveal>
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-10 bg-[#E5BF78]" />
                  <span className="text-xs font-semibold tracking-[3px] text-[#E5BF78] sm:text-sm">
                    {isArabic ? "الفهرس" : "THE INDEX"}
                  </span>
                </div>

                <h2 className="font-serif text-3xl leading-[1.4] text-white sm:text-4xl lg:text-5xl">
                  {isArabic ? (
                    <>
                      جوائز، قمم،{" "}
                      <span className="text-[#E5BF78]">وبرامج صقلت الخبرة</span>
                    </>
                  ) : (
                    <>
                      Awards, summits, and programs that{" "}
                      <span className="text-[#E5BF78]">shaped expertise</span>
                    </>
                  )}
                </h2>

                <p className="mt-6 text-sm leading-[2] text-white/60 sm:text-base">
                  {isArabic
                    ? "مشاركات ودورات متنوعة عززت المسيرة المهنية للمحامية منيرة عبد الله سبت  في مجالات القيادة والاتصال والابتكار الحكومي."
                    : "A range of participations and courses that strengthened the professional path of Monira Abdullah Sabt Al Hammadi in leadership, communication, and government innovation."}
                </p>

                {/* عدّاد العناصر */}
                <div className="mt-8 flex items-end gap-3 border-b border-[#E5BF78]/30 pb-4">
                  <span
                    key={filtered.length}
                    className="font-serif text-6xl leading-none text-[#E5BF78]"
                  >
                    {String(filtered.length).padStart(2, "0")}
                  </span>
                  <span className="pb-1 text-xs leading-6 text-white/50">
                    {isArabic ? "إنجازًا ومشاركة" : "Achievements & participations"}
                  </span>
                </div>
              </Reveal>
            </div>
          </div>

          {/* ===== القائمة ===== */}
          <div className="lg:col-span-8">
            {/* التبويبات */}
            <Reveal delay={100}>
              <div className="mb-2 flex flex-wrap gap-x-7 gap-y-3 border-b border-white/10">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActive(tab.id)}
                    className={`relative pb-3 text-sm transition-colors duration-300 ${
                      active === tab.id
                        ? "text-[#E5BF78]"
                        : "text-white/45 hover:text-white"
                    }`}
                  >
                    {isArabic ? tab.ar : tab.en}
                    {active === tab.id && (
                      <span className="absolute bottom-0 start-0 h-[2px] w-full bg-[#E5BF78]" />
                    )}
                  </button>
                ))}
              </div>
            </Reveal>

            {/* الصفوف */}
            <ul key={active}>
              {filtered.map((item, index) => (
                <li
                  key={item.en}
                  className="animate-[row-in_0.6s_ease-out_both]"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <div className="group relative flex cursor-default items-center gap-5 overflow-hidden border-b border-white/10 py-6 sm:gap-8 sm:py-7">
                    {/* مسحة ذهبية تمر عند الـ hover */}
                    <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-[#E5BF78]/[0.10] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100 rtl:origin-right rtl:bg-gradient-to-l" />

                    {/* خط ذهبي يترسم أسفل الصف */}
                    <span className="pointer-events-none absolute bottom-0 start-0 h-px w-0 bg-[#E5BF78] transition-all duration-500 group-hover:w-full" />

                    {/* الرقم */}
                    <span className="relative w-12 shrink-0 font-serif text-3xl text-white/15 transition-colors duration-500 group-hover:text-[#E5BF78] sm:w-16 sm:text-4xl">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* النص */}
                    <div className="relative min-w-0 flex-1 text-start transition-transform duration-500 group-hover:ltr:translate-x-2 group-hover:rtl:-translate-x-2">
                      <span className="mb-1.5 inline-block text-[10px] font-semibold tracking-[2px] text-[#E5BF78]/80">
                        {isArabic
                          ? categoryLabels[item.category].ar
                          : categoryLabels[item.category].en.toUpperCase()}
                      </span>
                      <h3 className="text-base font-semibold leading-[1.7] text-white/90 transition-colors duration-300 group-hover:text-white sm:text-lg">
                        {isArabic ? item.ar : item.en}
                      </h3>
                    </div>

                    {/* السهم */}
                    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm text-[#E5BF78] transition-all duration-500 group-hover:border-[#E5BF78] group-hover:bg-[#E5BF78] group-hover:text-[#070D1B]">
                      <span className="transition-transform duration-500 group-hover:ltr:translate-x-0.5 group-hover:rtl:-translate-x-0.5">
                        {isArabic ? "←" : "→"}
                      </span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* keyframes الدخول */}
      <style>{`
        @keyframes row-in {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* فاصل ذهبي سفلي */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
    </section>
  );
}