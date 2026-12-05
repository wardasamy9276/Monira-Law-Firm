"use client";

import { useLanguage } from "@/app/context/LanguageContext";

/* ---------- شريط متحرك لا يتوقف ---------- */
function MarqueeRow({
  items,
  reverse = false,
  duration = 40,
}: {
  items: string[];
  reverse?: boolean;
  duration?: number;
}) {
  const track = [...items, ...items, ...items, ...items];

  return (
    <div
      dir="ltr"
      className="overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <div
        className="flex w-max gap-3"
        style={{
          animation: `infinite-marquee ${duration}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {track.map((text, i) => (
          <span
            key={`${text}-${i}`}
            className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-[#E5BF78]/30 bg-[#0B1425]/70 px-5 py-2 text-xs text-white/75 sm:text-sm"
          >
            <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E5BF78]" />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- البيانات ---------- */
const programs = [
  { ar: "دورة التخطيط الفعال لبرامج العمل الذاتية", en: "Effective Planning for Self-Work Programs" },
  { ar: "تقنيات استشراف المستقبل واستراتيجيات الابتكار الحكومي", en: "Future Foresight & Government Innovation Strategies" },
  { ar: "برنامج فن الاتصال والتواصل", en: "Art of Communication Program" },
  { ar: "برنامج المتحدون لصياغة المستقبل", en: "United in Shaping the Future" },
  { ar: "برنامج «خليك إيجابي»", en: "“Stay Positive” Program" },
  { ar: "برنامج مهارات العمل الجماعي", en: "Teamwork Skills Program" },
];

const participations = [
  { ar: "القمة العالمية لرئيسات البرلمانات", en: "World Summit of Women Speakers of Parliament" },
  { ar: "قمة البرلمانات الإسلامية", en: "Islamic Parliaments Summit" },
  { ar: "جائزة الإمارات للريادة في سوق العمل", en: "Emirates Award for Leadership in the Labor Market" },
  { ar: "مؤتمرات ولقاءات ميدانية وبرامج تدريبية", en: "Conferences, field gatherings & training programs" },
];

export default function DualInfiniteMarquee() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#050914] py-16 text-white sm:py-20"
    >
      {/* keyframes الشريط المتحرك */}
      <style>{`
        @keyframes infinite-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>

      {/* إضاءة خلفية */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E5BF78]/[0.07] blur-[130px]" />

      <div className="relative z-10">
        {/* العنوان */}
        <div className="mb-8 px-6 text-center">
          <span className="text-xs font-semibold tracking-[3px] text-[#E5BF78] sm:text-sm">
            {isArabic
              ? "البرامج التدريبية والمشاركات"
              : "TRAINING & PARTICIPATIONS"}
          </span>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#E5BF78]/50" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#E5BF78]" />
            <span className="h-px w-12 bg-[#E5BF78]/50" />
          </div>
        </div>

        {/* الشريطان */}
        <div className="space-y-4">
          <MarqueeRow
            items={programs.map((p) => (isArabic ? p.ar : p.en))}
            duration={45}
          />
          <MarqueeRow
            items={participations.map((p) => (isArabic ? p.ar : p.en))}
            reverse
            duration={38}
          />
        </div>
      </div>

      {/* فاصل ذهبي علوي وسفلي */}
      <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#E5BF78]/30 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#E5BF78]/30 to-transparent" />
    </section>
  );
}