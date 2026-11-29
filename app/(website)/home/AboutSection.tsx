"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

const highlights = [
  {
    valueAr: "+22",
    valueEn: "22+",
    labelAr: "عامًا في الجهات الحكومية التشريعية والقانونية",
    labelEn: "Years in Legislative & Legal Gov. Entities",
  },
  {
    valueAr: "أبوظبي",
    valueEn: "Abu Dhabi",
    labelAr: "مؤسسة قانونية بارزة في القضايا الجزائية والشركات",
    labelEn: "Renowned Firm in Criminal & Corporate Law",
  },
  {
    valueAr: "ريادة",
    valueEn: "Awarded",
    labelAr: "جائزة الإمارات للريادة في سوق العمل",
    labelEn: "Emirates Labor Market Pioneer Award",
  },
];

const credentials = [
  {
    ar: "حاصلة على بكالوريوس القانون، ومترافعة تتحدث بلسان محامي النقض منذ اللحظة الأولى لنظر القضية.",
    en: "Holder of a Bachelor of Laws, pleading with the precision of a cassation lawyer from day one.",
  },
  {
    ar: "شخصية قيادية عملية صاحبة بصمة مؤثرة في قطاع الأعمال والمجتمع المدني والمؤتمرات واللقاءات الميدانية.",
    en: "A practical leader with a clear footprint in business, civil society, conferences, and field forums.",
  },
  {
    ar: "مشاركات دولية في القمة العالمية لرئيسات البرلمانات وقمة البرلمانات الإسلامية، وبرامج استشراف المستقبل والابتكار الحكومي.",
    en: "Participant in Global & Islamic Parliamentary Summits, trained in future foresight and government innovation.",
  },
];

export default function AboutSection() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  return (
    <section
      id="about"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#050914] py-20 sm:py-24 lg:py-28 text-white"
    >
      {/* هالة ذهبية خفيفة في الخلفية */}
      <div className="pointer-events-none absolute -top-24 start-1/2 h-[340px] w-[340px] -translate-x-1/2 rounded-full bg-[#E5BF78]/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* صورة المكتب / المستشارة بإطار ذهبي */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[460px]">
              {/* إطار مزخرف خلفي */}
              <div className="absolute -inset-3 rounded-2xl border border-[#E5BF78]/25 bg-[#0A1224]/40" />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#E5BF78]/40 bg-[#0B1425] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                <Image
                  src="/assets/img/Untitled.jpg"
                  alt={
                    isArabic
                      ? "مكتب المحامية منيرة عبد الله سبت الحمادي"
                      : "Monira Abdullah Sabt Al Hammadi Law Firm"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-top transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/85 via-transparent to-transparent" />

                {/* شارة تعريفية أسفل الصورة */}
                <div className="absolute bottom-4 inset-x-4 rounded-xl border border-[#E5BF78]/35 bg-[#070D1B]/85 px-4 py-3 backdrop-blur-md">
                  <p className="text-xs font-semibold text-[#E5BF78]">
                    {isArabic
                      ? "المحامية والمستشارة القانونية"
                      : "Advocate & Legal Consultant"}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-white sm:text-base">
                    {isArabic
                      ? "منيرة عبد الله سبت الحمادي"
                      : "Monira Abdullah Sabt Al Hammadi"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* المحتوى والنصوص */}
          <div className="lg:col-span-7 text-start">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#E5BF78]" />
              <span className="text-xs font-semibold tracking-[2px] text-[#E5BF78] sm:text-sm">
                {isArabic ? "من نحن • نبذة عن المؤسسة" : "ABOUT THE FIRM"}
              </span>
            </div>

            <h2 className="mb-6 text-3xl font-extrabold leading-[1.3] text-white sm:text-4xl lg:text-5xl">
              {isArabic ? (
                <>
                  مؤسسة قانونية رائدة في{" "}
                  <span className="text-[#E5BF78]">إمارة أبوظبي</span>
                </>
              ) : (
                <>
                  A Leading Legal Institution in{" "}
                  <span className="text-[#E5BF78]">Abu Dhabi</span>
                </>
              )}
            </h2>

            <p className="mb-5 text-base leading-[1.9] text-white/90 sm:text-lg">
              {isArabic
                ? "يقود مكتب المحامية منيرة عبد الله سبت الحمادي مسيرة قانونية تمتد لاثنين وعشرين عامًا من العمل في الجهات الحكومية التشريعية والقانونية، ويُعد من أبرز المؤسسات القانونية ذات السمعة المرموقة في إمارة أبوظبي بفضل ما حققه من نجاحات نوعية في القضايا الجزائية وقضايا الأموال والشركات."
                : "Monira Abdullah Sabt Al Hammadi Law Firm builds on 22 years of experience across legislative and legal government entities, standing among Abu Dhabi's most reputable legal institutions with landmark achievements in criminal, financial, and corporate cases."}
            </p>

            {/* نقاط الخبرة والاعتمادات */}
            <ul className="mb-8 space-y-3 text-sm leading-relaxed text-white/80 sm:text-base">
              {credentials.map((item) => (
                <li key={item.en} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#E5BF78]" />
                  <span>{isArabic ? item.ar : item.en}</span>
                </li>
              ))}
            </ul>

            {/* بطاقات أبرز المرتكزات */}
            <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item.labelEn}
                  className="rounded-xl border border-[#A98752]/30 bg-[#0B1425]/80 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-[#E5BF78]/60"
                >
                  <div className="text-2xl font-extrabold text-[#E5BF78] sm:text-3xl">
                    {isArabic ? item.valueAr : item.valueEn}
                  </div>
                  <div className="mt-1.5 text-xs leading-relaxed text-white/80 sm:text-sm">
                    {isArabic ? item.labelAr : item.labelEn}
                  </div>
                </div>
              ))}
            </div>

            {/* أزرار الإجراء المتساوية */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="group inline-flex min-w-[220px] items-center justify-center gap-3 rounded-full border border-[#E5BF78] bg-[#E5BF78] px-6 py-4 text-sm font-bold text-[#070D1B] transition-all duration-300 hover:bg-transparent hover:text-[#E5BF78] sm:min-w-[240px] sm:px-7 sm:text-base"
              >
                <span>{isArabic ? "المزيد عن المسيرة" : "More About Us"}</span>
                <span
                  className={`text-lg leading-none transition-transform duration-300 ${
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
                className="inline-flex min-w-[220px] items-center justify-center rounded-full border border-white/35 bg-[#0B1425]/60 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E5BF78] hover:text-[#E5BF78] sm:min-w-[240px] sm:px-7 sm:text-base"
              >
                <span>{isArabic ? "استعرض الخدمات" : "Explore Services"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* خط ذهبي سفلي ناعم */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
    </section>
  );
}