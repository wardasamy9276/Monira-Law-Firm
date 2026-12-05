"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

const levels = [
  {
    ar: {
      short: "الابتدائية",
      title: "المحكمة الابتدائية",
      description:
        "بداية الدعوى: يدرس المكتب الوقائع والمستندات، ويعدّ المذكرات والدفوع، ويترافع منذ اللحظة الأولى لنظر القضية.",
      points: [
        "دراسة الوقائع والمستندات",
        "إعداد المذكرات والدفوع",
        "الترافع منذ الجلسة الأولى",
      ],
    },
    en: {
      short: "First Instance",
      title: "Court of First Instance",
      description:
        "The start of the case: the office studies the facts and documents, prepares pleadings and defenses, and pleads from the very first moment the case is heard.",
      points: [
        "Studying the facts and documents",
        "Preparing pleadings and defenses",
        "Pleading from the first hearing",
      ],
    },
    height: 110,
  },
  {
    ar: {
      short: "الاستئناف",
      title: "محكمة الاستئناف",
      description:
        "مراجعة الحكم الصادر وبناء أسباب الاعتراض عليه، وتمثيل الموكل أمام محكمة الاستئناف بمذكرات دقيقة ومنظمة.",
      points: [
        "مراجعة الحكم الصادر",
        "بناء أسباب الاعتراض",
        "التمثيل أمام محكمة الاستئناف",
      ],
    },
    en: {
      short: "Appeal",
      title: "Court of Appeal",
      description:
        "Reviewing the ruling issued and building the grounds for challenging it, and representing the client before the Court of Appeal with precise, well-organized memoranda.",
      points: [
        "Reviewing the ruling issued",
        "Building the grounds for challenge",
        "Representation before the Court of Appeal",
      ],
    },
    height: 170,
  },
  {
    ar: {
      short: "النقض والتمييز",
      title: "النقض والتمييز",
      description:
        "إعداد وصياغة صحف الطعون برؤية قانونية معمّقة، فالمحامية تتحدث بلسان محامي النقض منذ اللحظة الأولى لنظر القضية.",
      points: [
        "طعون النقض والتمييز",
        "إعداد وصياغة صحف الطعون",
        "رؤية قانونية معمّقة",
      ],
    },
    en: {
      short: "Cassation",
      title: "Cassation & Appeal Challenges",
      description:
        "Drafting and arguing petitions with deep legal rigor, as the advocate pleads with the voice of a cassation lawyer from the very first moment a case is heard.",
      points: [
        "Cassation and appeal challenges",
        "Drafting appeal petitions",
        "Deep legal rigor",
      ],
    },
    height: 230,
  },
  {
    ar: {
      short: "التنفيذ",
      title: "تنفيذ الأحكام",
      description:
        "متابعة إجراءات تنفيذ الأحكام والسندات التنفيذية بكفاءة وسرعة، لضمان استيفاء الحقوق المحكوم بها على أرض الواقع.",
      points: [
        "متابعة تنفيذ الأحكام",
        "السندات التنفيذية",
        "استيفاء الحقوق المحكوم بها",
      ],
    },
    en: {
      short: "Enforcement",
      title: "Enforcement of Judgments",
      description:
        "Following up on judgment and writ enforcement efficiently and quickly, to ensure the adjudicated rights are fully recovered on the ground.",
      points: [
        "Following up on judgment enforcement",
        "Executive instruments",
        "Recovery of adjudicated rights",
      ],
    },
    height: 290,
  },
];

const CONTAINER_HEIGHT = 380;

export default function CourtLevelsStaircase() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  /* تحريك تلقائي يتوقف عند أول ضغطة */
  useEffect(() => {
    if (!auto) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % levels.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [auto]);

  const select = (index: number) => {
    setAuto(false);
    setActive(index);
  };

  const current = isArabic ? levels[active].ar : levels[active].en;
  const markerShift = isArabic ? "50%" : "-50%";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#050914] py-20 text-white sm:py-24 lg:py-32"
    >
      <style>{`
        @keyframes stair-in {
          from { opacity: 0; transform: translateY(16px); filter: blur(4px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes marker-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
      `}</style>

      {/* إضاءة خلفية */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[640px] -translate-x-1/2 rounded-full bg-[#E5BF78]/[0.07] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1100px] px-6 sm:px-10 lg:px-16">
        {/* العنوان */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <span className="text-xs font-semibold tracking-[3px] text-[#E5BF78] sm:text-sm">
            {isArabic ? "درجات التقاضي" : "LEVELS OF LITIGATION"}
          </span>

          <h2 className="mt-4 font-serif text-3xl leading-[1.5] text-white sm:text-4xl lg:text-5xl">
            {isArabic ? (
              <>
                مع قضيتك في كل <span className="text-[#E5BF78]">درجة</span>
              </>
            ) : (
              <>
                With your case at every <span className="text-[#E5BF78]">level</span>
              </>
            )}
          </h2>

          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#E5BF78]/50" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#E5BF78]" />
            <span className="h-px w-12 bg-[#E5BF78]/50" />
          </div>
        </div>

        {/* ===== السلم ===== */}
        <div
          className="relative mx-auto max-w-[860px]"
          style={{ height: CONTAINER_HEIGHT }}
          role="tablist"
          aria-label={isArabic ? "درجات التقاضي" : "Levels of litigation"}
        >
          {/* المعلّم الذهبي القافز */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-20 transition-all duration-700 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
            style={{
              insetInlineStart: `${((active + 0.5) / levels.length) * 100}%`,
              bottom: levels[active].height + 14,
              transform: `translateX(${markerShift})`,
            }}
          >
            <div style={{ animation: "marker-bob 1.8s ease-in-out infinite" }}>
              <div className="h-4 w-4 rotate-45 border border-[#FFF0C2] bg-[#E5BF78] shadow-[0_0_24px_6px_rgba(229,191,120,0.75)]" />
            </div>
          </div>

          {/* الدرجات */}
          <div className="absolute inset-x-0 bottom-0 flex items-end gap-2 sm:gap-3">
            {levels.map((level, index) => {
              const content = isArabic ? level.ar : level.en;
              const isActive = index === active;
              const passed = index < active;

              return (
                <button
                  key={level.en.short}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => select(index)}
                  className="group relative flex-1 overflow-hidden text-start transition-all duration-700 ease-out"
                  style={{ height: level.height }}
                >
                  {/* جسم الدرجة */}
                  <span
                    className={`absolute inset-0 border transition-all duration-700 ${
                      isActive
                        ? "border-[#E5BF78] bg-gradient-to-t from-[#E5BF78]/30 via-[#E5BF78]/15 to-[#E5BF78]/5 shadow-[0_0_50px_rgba(229,191,120,0.25)]"
                        : passed
                        ? "border-[#E5BF78]/40 bg-[#E5BF78]/[0.08]"
                        : "border-white/15 bg-white/[0.03] group-hover:border-[#E5BF78]/50"
                    }`}
                  />

                  {/* خط علوي لامع للدرجة */}
                  <span
                    className={`absolute inset-x-0 top-0 h-[3px] transition-all duration-700 ${
                      isActive ? "bg-[#FFF0C2]" : passed ? "bg-[#E5BF78]/60" : "bg-white/20"
                    }`}
                  />

                  {/* الرقم المفرّغ */}
                  <span
                    dir="ltr"
                    className="pointer-events-none absolute bottom-1 end-2 select-none font-serif text-6xl font-bold leading-none sm:text-8xl"
                    style={{
                      WebkitTextStroke: `1.5px ${
                        isActive ? "rgba(255,240,194,0.55)" : "rgba(229,191,120,0.2)"
                      }`,
                      color: "transparent",
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* اسم الدرجة */}
                  <span className="relative block px-2.5 pt-3.5 sm:px-4 sm:pt-5">
                    <span
                      className={`block text-[11px] font-semibold leading-5 transition-colors duration-500 sm:text-base ${
                        isActive ? "text-[#FFF0C2]" : "text-white/75 group-hover:text-[#E5BF78]"
                      }`}
                    >
                      {content.short}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* خط الأرضية */}
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E5BF78]/60 to-transparent" />
        </div>

        {/* ===== لوحة التفاصيل ===== */}
        <div
          key={active}
          className="relative mx-auto mt-10 max-w-[860px] border border-[#E5BF78]/25 bg-gradient-to-br from-[#10192E] via-[#0A1224] to-[#070D1B] p-7 sm:mt-12 sm:p-10"
          style={{ animation: "stair-in 0.7s ease-out both" }}
        >
          <span className="absolute start-3 top-3 h-5 w-5 border-s border-t border-[#E5BF78]/70" />
          <span className="absolute bottom-3 end-3 h-5 w-5 border-b border-e border-[#E5BF78]/70" />

          <div className="grid grid-cols-1 gap-8 text-start md:grid-cols-12 md:gap-12">
            <div className="md:col-span-7">
              <span className="text-[11px] font-semibold tracking-[3px] text-[#E5BF78]/80">
                {isArabic
                  ? `الدرجة ${String(active + 1).padStart(2, "0")}`
                  : `LEVEL ${String(active + 1).padStart(2, "0")}`}
              </span>
              <h3 className="mt-2 font-serif text-2xl leading-[1.5] text-white sm:text-3xl">
                {current.title}
              </h3>
              <div className="my-4 h-px w-14 bg-[#E5BF78]/60" />
              <p className="text-sm leading-[2.1] text-white/70 sm:text-base">
                {current.description}
              </p>
            </div>

            <div className="md:col-span-5">
              <span className="text-[11px] font-semibold tracking-[3px] text-[#E5BF78]/80">
                {isArabic ? "دور المكتب" : "THE OFFICE'S ROLE"}
              </span>
              <ul className="mt-4 space-y-3.5">
                {current.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-[1.9] text-white/80"
                  >
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E5BF78]" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* شريط التقدم */}
          <div className="mt-8 flex items-center gap-4">
            <span className="text-[11px] tracking-[2px] text-white/40">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(levels.length).padStart(2, "0")}
            </span>
            <div className="h-px flex-1 bg-white/10">
              <div
                className="h-px bg-[#E5BF78] transition-all duration-700"
                style={{ width: `${((active + 1) / levels.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* زرار ختامي */}
        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full border border-[#E5BF78]/60 px-6 py-2.5 text-sm font-semibold text-[#E5BF78] transition-all duration-300 hover:border-[#E5BF78] hover:bg-[#E5BF78] hover:text-[#070D1B]"
          >
            <span>{isArabic ? "اعرضي قضيتك على المكتب" : "Present your case to the office"}</span>
            <span
              className={`transition-transform duration-300 ${
                isArabic ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"
              }`}
            >
              {isArabic ? "←" : "→"}
            </span>
          </Link>
        </div>
      </div>

      {/* فاصل ذهبي سفلي */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
    </section>
  );
}