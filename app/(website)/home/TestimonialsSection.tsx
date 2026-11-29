
// "use client";

// import { useState } from "react";
// import { useLanguage } from "@/app/context/LanguageContext";

// const testimonials = [
//   {
//     nameAr: "عميل المكتب",
//     nameEn: "Firm Client",
//     roleAr: "عميل في قضية قانونية",
//     roleEn: "Legal Case Client",
//     quoteAr:
//       "تجربة مهنية اتسمت بالاهتمام بالتفاصيل والوضوح في شرح الإجراءات القانونية، مع متابعة دقيقة لمراحل القضية.",
//     quoteEn:
//       "A professional experience marked by attention to detail, clear legal guidance, and careful follow-up throughout the case.",
//   },
//   {
//     nameAr: "عميلة المكتب",
//     nameEn: "Firm Client",
//     roleAr: "عميلة في استشارة قانونية",
//     roleEn: "Legal Consultation Client",
//     quoteAr:
//       "وجدت اهتمامًا حقيقيًا بفهم تفاصيل الموضوع، وشرحًا واضحًا للخيارات والإجراءات القانونية المتاحة.",
//     quoteEn:
//       "I received genuine attention, a clear understanding of my situation, and helpful explanations of the available legal options.",
//   },
//   {
//     nameAr: "عميل المكتب",
//     nameEn: "Firm Client",
//     roleAr: "عميل في قضية تجارية",
//     roleEn: "Corporate Law Client",
//     quoteAr:
//       "تنظيم واحترافية في التعامل، وحرص على توضيح كل خطوة بكل شفافية واهتمام.",
//     quoteEn:
//       "The service was organized and professional, with transparency and care at every stage.",
//   },
// ];

// export default function TestimonialsSection() {
//   const { language } = useLanguage();
//   const isArabic = language === "ar";
//   const [active, setActive] = useState(0);

//   const next = () =>
//     setActive((prev) => (prev + 1) % testimonials.length);

//   const previous = () =>
//     setActive((prev) =>
//       (prev - 1 + testimonials.length) % testimonials.length
//     );

//   const current = testimonials[active];

//   return (
//     <section
//       dir={isArabic ? "rtl" : "ltr"}
//       className="relative overflow-hidden bg-[#050914] py-24 text-white sm:py-28"
//     >
//       <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E5BF78]/[0.06] blur-[130px]" />

//       <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-10">

//         <div className="mb-14 text-center">
//           <div className="mb-5 flex items-center justify-center gap-3">
//             <span className="h-px w-12 bg-[#E5BF78]" />
//             <span className="text-xs font-semibold tracking-[3px] text-[#E5BF78]">
//               {isArabic ? "آراء عملائنا" : "CLIENT TESTIMONIALS"}
//             </span>
//             <span className="h-px w-12 bg-[#E5BF78]" />
//           </div>

//           <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
//             {isArabic ? (
//               <>ثقة عملائنا هي <span className="text-[#E5BF78]">اعتزازنا</span></>
//             ) : (
//               <>Our Clients' Trust Is Our <span className="text-[#E5BF78]">Pride</span></>
//             )}
//           </h2>

//           <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/55 sm:text-base">
//             {isArabic
//               ? "نعتز بثقة عملائنا ونحرص على تقديم تجربة قانونية قائمة على المهنية والوضوح والاهتمام."
//               : "We value our clients' trust and strive to deliver a legal experience built on professionalism, clarity, and care."}
//           </p>
//         </div>

//         <div className="relative rounded-3xl border border-[#E5BF78]/20 bg-[#0B1425]/90 px-7 py-12 text-center shadow-[0_25px_80px_rgba(0,0,0,0.3)] sm:px-14 sm:py-16">

//           <div className="mb-8 text-7xl font-serif leading-none text-[#E5BF78]/70">
//             “
//           </div>

//           <div
//             key={active}
//             className="animate-[fadeIn_0.5s_ease-in-out]"
//           >
//             <p className="mx-auto min-h-[120px] max-w-3xl text-lg leading-[2] text-white/90 sm:text-xl">
//               {isArabic ? current.quoteAr : current.quoteEn}
//             </p>

//             <div className="mx-auto my-9 h-px w-20 bg-[#E5BF78]/50" />

//             <h3 className="text-lg font-bold text-[#E5BF78]">
//               {isArabic ? current.nameAr : current.nameEn}
//             </h3>

//             <p className="mt-2 text-sm text-white/45">
//               {isArabic ? current.roleAr : current.roleEn}
//             </p>
//           </div>

//           <div className="mt-12 flex items-center justify-center gap-6">
//             <button
//               onClick={previous}
//               aria-label={isArabic ? "السابق" : "Previous"}
//               className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5BF78]/40 text-xl text-[#E5BF78] transition-all hover:bg-[#E5BF78] hover:text-[#050914]"
//             >
//               {isArabic ? "→" : "←"}
//             </button>

//             <div className="flex items-center gap-2">
//               {testimonials.map((item, index) => (
//                 <button
//                   key={item.nameAr + index}
//                   onClick={() => setActive(index)}
//                   aria-label={`${isArabic ? "الشهادة" : "Testimonial"} ${index + 1}`}
//                   className={`h-2 rounded-full transition-all duration-300 ${
//                     active === index
//                       ? "w-8 bg-[#E5BF78]"
//                       : "w-2 bg-white/25 hover:bg-white/60"
//                   }`}
//                 />
//               ))}
//             </div>

//             <button
//               onClick={next}
//               aria-label={isArabic ? "التالي" : "Next"}
//               className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5BF78]/40 text-xl text-[#E5BF78] transition-all hover:bg-[#E5BF78] hover:text-[#050914]"
//             >
//               {isArabic ? "←" : "→"}
//             </button>
//           </div>
//         </div>

//         <p className="mt-6 text-center text-xs text-white/30">
//           {isArabic
//             ? "نماذج تصميمية تجريبية – تُستبدل بشهادات العملاء المعتمدة"
//             : "Sample content – to be replaced with verified client testimonials"}
//         </p>

//       </div>
//     </section>
//   );
// }




"use client";

import { useLanguage } from "@/app/context/LanguageContext";

const milestones = [
  {
    year: "2004",
    titleAr: "بداية المسيرة القانونية",
    titleEn: "The Beginning",
    descAr:
      "بدأت المسيرة المهنية في المجال القانوني، مع التركيز على دراسة القضايا وفهم الإجراءات القانونية، واكتساب الخبرة العملية في التعامل مع الملفات والمستندات القانونية.",
    descEn:
      "The professional journey in the legal field began with a focus on case studies, legal procedures, and gaining practical experience in handling legal files and documents.",
  },
  {
    year: "2006",
    titleAr: "بناء الخبرة العملية",
    titleEn: "Building Practical Experience",
    descAr:
      "توسعت الخبرة في متابعة القضايا والإجراءات أمام الجهات المختصة، مع الاهتمام بالبحث القانوني وتحليل الوقائع وصياغة المذكرات بصورة دقيقة ومنظمة.",
    descEn:
      "Experience expanded through case follow-ups and legal procedures, with an emphasis on legal research, fact analysis, and accurate drafting of legal memoranda.",
  },
  {
    year: "2008",
    titleAr: "التخصص والتعمق",
    titleEn: "Specialization",
    descAr:
      "شهدت هذه المرحلة تعمقًا أكبر في دراسة فروع القانون المختلفة، وتطوير القدرة على تحليل النزاعات وتحديد المسارات القانونية المناسبة لكل حالة.",
    descEn:
      "This stage involved deeper study of different legal disciplines and developing the ability to analyze disputes and identify suitable legal approaches.",
  },
  {
    year: "2010",
    titleAr: "تطوير الأداء القانوني",
    titleEn: "Professional Development",
    descAr:
      "العمل على تطوير مهارات إعداد المذكرات والآراء القانونية، والاهتمام بالتفاصيل الدقيقة التي تساعد على بناء رؤية قانونية واضحة لكل ملف.",
    descEn:
      "A focus on strengthening legal drafting and advisory skills, while paying close attention to the details that shape a clear legal strategy for each case.",
  },
  {
    year: "2012",
    titleAr: "مسؤوليات أوسع",
    titleEn: "Greater Responsibilities",
    descAr:
      "تزايدت المسؤوليات المهنية، وأصبحت إدارة الملفات القانونية ومتابعة مراحل العمل المختلفة جزءًا أساسيًا من الممارسة اليومية.",
    descEn:
      "Professional responsibilities grew, making legal file management and the follow-up of different work stages an essential part of daily practice.",
  },
  {
    year: "2014",
    titleAr: "رؤية قانونية أكثر شمولًا",
    titleEn: "A Broader Legal Perspective",
    descAr:
      "تطورت النظرة إلى العمل القانوني لتشمل الربط بين النصوص التشريعية والتطبيق العملي، مع الاهتمام بتقديم حلول واقعية تستند إلى أسس قانونية سليمة.",
    descEn:
      "The approach to legal practice evolved to connect legislative texts with practical application, focusing on realistic solutions grounded in sound legal principles.",
  },
  {
    year: "2016",
    titleAr: "تعزيز الكفاءة المهنية",
    titleEn: "Strengthening Expertise",
    descAr:
      "استمرت رحلة تطوير المهارات المهنية والبحث القانوني، مع تعزيز القدرة على التعامل مع الملفات المتنوعة وفهم أبعادها القانونية والإجرائية.",
    descEn:
      "Professional skills and legal research continued to develop, alongside a stronger ability to handle diverse files and understand their legal and procedural dimensions.",
  },
  {
    year: "2017",
    titleAr: "مرحلة جديدة من التطور",
    titleEn: "A New Stage of Growth",
    descAr:
      "مثلت هذه المرحلة امتدادًا للخبرة المتراكمة، مع الاهتمام بجودة العمل ودقة التحليل والالتزام بالمعايير المهنية في مختلف المهام القانونية.",
    descEn:
      "This stage built upon accumulated experience, emphasizing quality, analytical precision, and professional standards across legal responsibilities.",
  },
  {
    year: "2022",
    titleAr: "الخبرة والنضج المهني",
    titleEn: "Professional Maturity",
    descAr:
      "أصبحت الخبرة المتراكمة أساسًا للتعامل مع الملفات بصورة أكثر شمولًا، مع الجمع بين التحليل القانوني الدقيق وفهم متطلبات كل قضية.",
    descEn:
      "Accumulated experience became the foundation for a more comprehensive approach to legal files, combining precise legal analysis with an understanding of each case's requirements.",
  },
  {
    year: "2026",
    titleAr: "استمرار العطاء والتطور",
    titleEn: "Continuing the Journey",
    descAr:
      "تتواصل المسيرة برؤية تقوم على التطوير المستمر والالتزام المهني، والسعي إلى تقديم عمل قانوني يجمع بين الخبرة والدقة والمسؤولية.",
    descEn:
      "The journey continues with a commitment to ongoing development, professional integrity, and legal work that combines experience, precision, and responsibility.",
  },
];

export default function LegalJourney() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#0B1424] py-20 md:py-28"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-[#C5A46D]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        {/* Section Heading */}
        <div className="mb-16 text-center md:mb-20">
          <span className="mb-4 inline-block text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C5A46D]">
            {isArabic ? "رحلة من الخبرة والتميز" : "A Journey of Experience"}
          </span>

          <h2 className="font-serif text-3xl font-medium leading-tight text-white md:text-5xl">
            {isArabic ? "مسيرتنا القانونية" : "Our Legal Journey"}
          </h2>

          <div className="mx-auto mt-6 h-[2px] w-16 bg-[#C5A46D]" />

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/55 md:text-base">
            {isArabic
              ? "محطات متتابعة من العمل والتطور والخبرة، صنعت رؤية قانونية تقوم على الدقة والالتزام."
              : "A series of milestones shaped by practice, growth, and experience, building a legal vision founded on precision and commitment."}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#C5A46D]/70 to-transparent md:block" />

          <div className="space-y-10 md:space-y-0">
            {milestones.map((item, index) => {
              const isRight = index % 2 === 0;

              return (
                <div
                  key={item.year}
                  className="relative grid grid-cols-1 items-center md:min-h-[145px] md:grid-cols-[1fr_60px_1fr]"
                >
                  {/* Right Content */}
                  <div
                    className={`hidden md:block ${
                      isRight
                        ? "md:col-start-3 md:row-start-1"
                        : "md:col-start-1 md:row-start-1"
                    }`}
                  >
                    {isRight && (
                      <div
                        className={`max-w-[430px] py-5 ${
                          isArabic ? "mr-auto text-right" : "ml-auto text-left"
                        }`}
                      >
                        <span className="font-serif text-3xl font-semibold text-[#C5A46D]">
                          {item.year}
                        </span>

                        <h3 className="mt-2 text-lg font-semibold text-white">
                          {isArabic ? item.titleAr : item.titleEn}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-white/55">
                          {isArabic ? item.descAr : item.descEn}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Center Marker */}
                  <div className="relative hidden h-full items-center justify-center md:col-start-2 md:row-start-1 md:flex">
                    <span className="relative z-10 flex h-3 w-3 items-center justify-center rounded-full border-2 border-[#C5A46D] bg-[#0B1424]">
                      <span className="h-1 w-1 rounded-full bg-[#C5A46D]" />
                    </span>
                  </div>

                  {/* Left Content */}
                  <div
                    className={`hidden md:block ${
                      !isRight
                        ? "md:col-start-1 md:row-start-1"
                        : "md:col-start-3 md:row-start-1"
                    }`}
                  >
                    {!isRight && (
                      <div
                        className={`max-w-[430px] py-5 ${
                          isArabic ? "ml-auto text-left" : "mr-auto text-right"
                        }`}
                      >
                        <span className="font-serif text-3xl font-semibold text-[#C5A46D]">
                          {item.year}
                        </span>

                        <h3 className="mt-2 text-lg font-semibold text-white">
                          {isArabic ? item.titleAr : item.titleEn}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-white/55">
                          {isArabic ? item.descAr : item.descEn}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Mobile Content */}
                  <div className="relative border-r border-[#C5A46D]/50 py-2 pr-6 md:hidden">
                    <span className="absolute -right-[5px] top-4 h-[9px] w-[9px] rounded-full border border-[#C5A46D] bg-[#0B1424]" />

                    <span className="font-serif text-2xl font-semibold text-[#C5A46D]">
                      {item.year}
                    </span>

                    <h3 className="mt-2 text-base font-semibold text-white">
                      {isArabic ? item.titleAr : item.titleEn}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-white/55">
                      {isArabic ? item.descAr : item.descEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
