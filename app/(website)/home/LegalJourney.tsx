"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/app/context/LanguageContext";

// ضع صورة المحامية في: public/images/lawyer.jpg
// const LAWYER_IMAGE = "/images/lawyer.jpg";

const areas = [
  {
    id: 1,
    number: "01",
    titleAr: "القضايا الجزائية",
    titleEn: "Criminal Defense",
    descAr:
      "دفاع قانوني متقن في مختلف مراحل التحقيق والمحاكمة، مع الحرص على ضمانات المتهم وحقه في محاكمة عادلة.",
    descEn:
      "Skilled legal defense at every stage of investigation and trial, safeguarding the accused's rights to a fair hearing.",
    itemsAr: ["مرحلة التحقيق", "المرافعات أمام المحاكم", "الطعون الجزائية"],
    itemsEn: ["Investigation stage", "Court pleadings", "Criminal appeals"],
    icon: "⚖",
    image: "/assets/img/Untitled1.jpg",
    imagePosition: "center top",
  },
  {
    id: 2,
    number: "02",
    titleAr: "الشركات والأموال",
    titleEn: "Corporate & Finance",
    descAr:
      "استشارات قانونية للشركات والمعاملات المالية، من التأسيس إلى فض المنازعات وحماية الحقوق والالتزامات.",
    descEn:
      "Legal counsel for companies and financial transactions, from formation to dispute resolution and protection of obligations.",
    itemsAr: ["تأسيس الشركات", "المنازعات التجارية", "المعاملات المالية"],
    itemsEn: ["Company formation", "Commercial disputes", "Financial transactions"],
    icon: "▤",
    image: "/assets/img/Untitled1.jpg",
    imagePosition: "center top",
  },
  {
    id: 3,
    number: "03",
    titleAr: "المدني والأسرة",
    titleEn: "Civil & Family",
    descAr:
      "معالجة المنازعات المدنية ومسائل الأسرة بحساسية ومهنية، مع التركيز على الحلول العادلة والحفاظ على الحقوق.",
    descEn:
      "Handling civil disputes and family matters with sensitivity and professionalism, focused on fair solutions and protected rights.",
    itemsAr: ["المنازعات المدنية", "قضايا الأحوال الشخصية", "التعويضات"],
    itemsEn: ["Civil disputes", "Personal status cases", "Compensation claims"],
    icon: "◈",
    image: "/assets/img/Untitled7.jpg",
    imagePosition: "center top",
  },
  {
    id: 4,
    number: "04",
    titleAr: "العقود القانونية",
    titleEn: "Legal Contracts",
    descAr:
      "صياغة ومراجعة العقود التجارية والمدنية بدقة عالية، لتجنب النزاعات المستقبلية وضمان حماية أطراف التعاقد.",
    descEn:
      "Drafting and reviewing commercial and civil contracts with precision, to prevent future disputes and protect all parties.",
    itemsAr: ["صياغة العقود", "مراجعة الاتفاقيات", "إنهاء العقود وفسخها"],
    itemsEn: ["Contract drafting", "Agreement review", "Termination & rescission"],
    icon: "✧",
    image:"/assets/img/Untitled14.jpg" ,
    imagePosition: "center top",
  },
];

export default function PracticeAreas() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [activeId, setActiveId] = useState(1);

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#0B1424] py-24 md:py-32"
    >
      {/* Background */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-[#C5A46D]/[0.05] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C5A46D]">
              {isArabic ? "مجالات الممارسة" : "PRACTICE AREAS"}
            </span>

            <h2 className="mt-5 font-serif text-3xl leading-relaxed text-white md:text-5xl">
              {isArabic ? "خبرة قانونية متخصصة" : "Specialized Legal Expertise"}
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-8 text-white/50">
            {isArabic
              ? "نغطي أبرز المجالات القانونية بمنهجية دقيقة وخبرة عملية."
              : "We cover key legal fields with a precise methodology and practical experience."}
          </p>
        </div>

        {/* Expanding panels */}
        <div className="flex flex-col gap-3 lg:h-[560px] lg:flex-row">
          {areas.map((area) => {
            const isActive = area.id === activeId;

            return (
              <article
                key={area.id}
                onMouseEnter={() => setActiveId(area.id)}
                onClick={() => setActiveId(area.id)}
                className={`group relative min-h-[300px] cursor-pointer overflow-hidden border bg-[#111C30] transition-all duration-700 ease-out ${
                  isActive
                    ? "border-[#C5A46D]/50 lg:flex-[3]"
                    : "border-white/10 hover:border-[#C5A46D]/30 lg:flex-1"
                }`}
              >
                {/* Image */}
                <Image
                  src={area.image}
                  alt={
                    isArabic
                      ? "المحامية منيرة عبد الله سبت الحمادي"
                      : "Lawyer Monira Abdullah Sabt Al Hammadi"
                  }
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  style={{ objectPosition: area.imagePosition }}
                  className={`object-cover transition-all duration-700 ease-out ${
                    isActive
                      ? "scale-105 opacity-50 grayscale-0"
                      : "scale-100 opacity-20 grayscale"
                  }`}
                />

                {/* Dark overlay for readability */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1424] via-[#0B1424]/75 to-[#0B1424]/30" />

                {/* Gold glow when active */}
                <div
                  className={`pointer-events-none absolute -top-20 h-56 w-56 rounded-full bg-[#C5A46D]/10 blur-[80px] transition-opacity duration-700 ltr:-right-10 rtl:-left-10 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                <div className="relative z-10 flex h-full flex-col justify-between p-7 md:p-9">
                  {/* Top */}
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center border text-2xl backdrop-blur-sm transition-all duration-500 ${
                        isActive
                          ? "border-[#C5A46D] bg-[#C5A46D] text-[#0B1424]"
                          : "border-[#C5A46D]/30 bg-[#0B1424]/40 text-[#C5A46D]"
                      }`}
                    >
                      {area.icon}
                    </div>

                    <span
                      className={`font-serif text-4xl transition-colors duration-500 ${
                        isActive ? "text-[#C5A46D]/60" : "text-white/20"
                      }`}
                    >
                      {area.number}
                    </span>
                  </div>

                  {/* Bottom */}
                  <div className="mt-10 lg:mt-0">
                    <h3
                      className={`font-serif text-xl transition-colors duration-500 md:text-2xl ${
                        isActive ? "text-white" : "text-white/80"
                      }`}
                    >
                      {isArabic ? area.titleAr : area.titleEn}
                    </h3>

                    {/* Expanded content */}
                    <div
                      className={`grid transition-all duration-700 ease-out ${
                        isActive
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0 lg:grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="mt-4 max-w-lg text-sm leading-8 text-white/70">
                          {isArabic ? area.descAr : area.descEn}
                        </p>

                        <ul className="mt-6 flex flex-wrap gap-3">
                          {(isArabic ? area.itemsAr : area.itemsEn).map(
                            (item) => (
                              <li
                                key={item}
                                className="border border-[#C5A46D]/40 bg-[#0B1424]/50 px-4 py-1.5 text-xs text-[#C5A46D] backdrop-blur-sm"
                              >
                                {item}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>

                    <div
                      className={`mt-6 h-[2px] bg-[#C5A46D] transition-all duration-700 ${
                        isActive ? "w-16" : "w-0"
                      }`}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer statement */}
        <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-[#C5A46D]/20 pt-8 md:flex-row md:items-center">
          <p className="max-w-2xl text-xs leading-8 text-white/40">
            {isArabic
              ? "لكل قضية خصوصيتها، ولذلك نبدأ دائمًا بفهم تفاصيلها قبل اختيار المسار القانوني الأنسب."
              : "Every case is unique, so we always begin by understanding its details before choosing the most suitable legal path."}
          </p>

          <span className="font-serif text-xs tracking-[0.2em] text-[#C5A46D]/70">
            LAW · KNOWLEDGE · JUSTICE
          </span>
        </div>
      </div>
    </section>
  );
}