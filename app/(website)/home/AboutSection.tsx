"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

const stats = [
  {
    valueAr: "+22",
    valueEn: "22+",
    labelAr: "عامًا من الخبرة القانونية",
    labelEn: "Years of Legal Experience",
  },
  {
    valueAr: "+1500",
    valueEn: "1,500+",
    labelAr: "قضية واستشارة قانونية",
    labelEn: "Cases & Consultations",
  },
  {
    valueAr: "100%",
    valueEn: "100%",
    labelAr: "التزام بالسرية والنزاهة",
    labelEn: "Commitment to Integrity",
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
                  src="/assets/img/Untitled4.jpg"
                  alt={
                    isArabic
                      ? "مكتب المحامية منيرة عبد الله"
                      : "Counselor Monira Law Firm"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-top transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/75 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* المحتوى والنصوص */}
          <div className="lg:col-span-7 text-start">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#E5BF78]" />
              <span className="text-xs font-semibold tracking-[2px] text-[#E5BF78] sm:text-sm">
                {isArabic ? "من نحن" : "ABOUT THE FIRM"}
              </span>
            </div>

            <h2 className="mb-6 text-3xl font-extrabold leading-[1.3] text-white sm:text-4xl lg:text-5xl">
              {isArabic ? (
                <>
                  رؤية قانونية راسخة لحماية{" "}
                  <span className="text-[#E5BF78]">حقوقكم ومصالحكم</span>
                </>
              ) : (
                <>
                  Firm Legal Vision Protecting{" "}
                  <span className="text-[#E5BF78]">Your Rights & Interests</span>
                </>
              )}
            </h2>

            <p className="mb-5 text-base leading-[1.9] text-white/85 sm:text-lg">
              {isArabic
                ? "يحرص مكتب المحامية منيرة عبد الله على تقديم تمثيل قانوني واستشارات دقيقة تجمع بين العمق التشريعي، والخبرة العملية الممتدة، والالتزام الكامل بأخلاقيات المهنة وسرية معلومات الموكلين."
                : "Monira Law Firm delivers precise legal representation and counsel combining legislative depth, extensive practical experience, and strict adherence to professional ethics and client confidentiality."}
            </p>

            <p className="mb-9 text-base leading-[1.9] text-white/75 sm:text-lg">
              {isArabic
                ? "نعمل على دراسة كل ملف بعناية فائقة وصياغة استراتيجيات قانونية واضحة تناسب الأفراد والشركات في مختلف مراحل النزاع والتعاقد."
                : "We examine every case with thorough care and craft clear legal strategies tailored for individuals and businesses across contracts and disputes."}
            </p>

            {/* إحصائيات سريعة */}
            <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map((item) => (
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

            {/* أزرار الإجراء */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 rounded-xl border border-[#E5BF78] bg-[#E5BF78] px-7 py-3.5 text-sm font-bold text-[#070D1B] transition-all duration-300 hover:bg-transparent hover:text-[#E5BF78] sm:text-base"
              >
                <span>{isArabic ? "المزيد عن المكتب" : "More About Us"}</span>
                <span
                  className={`text-lg transition-transform duration-300 ${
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
                className="inline-flex items-center justify-center rounded-xl border border-white/35 bg-[#0B1425]/60 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E5BF78] hover:text-[#E5BF78] sm:text-base"
              >
                {isArabic ? "استعرض الخدمات" : "Explore Services"}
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