// "use client";

// import Link from "next/link";
// import { useLanguage } from "@/app/context/LanguageContext";

// const featuredCases = [
//   {
//     code: "01",
//     ar: {
//       category: "قضايا تجارية وشركات",
//       status: "حكم لصالح الموكل",
//       title: "نزاع شراكة وتصفية حقوق مالية لشركة تجارية",
//       summary:
//         "إعداد مذكرات الدفاع والمستندات المحاسبية والترافع أمام الجهات المختصة لاسترداد كامل المستحقات وحفظ الحصص النظامية للموكل.",
//     },
//     en: {
//       category: "Commercial & Corporate",
//       status: "Favorable Ruling",
//       title: "Partnership Dispute & Financial Rights Settlement",
//       summary:
//         "Prepared comprehensive legal briefs and financial documentation to recover full entitlements and protect the client's statutory equity.",
//     },
//   },
//   {
//     code: "02",
//     ar: {
//       category: "عقود واستثمار",
//       status: "تسوية وحماية قانونية",
//       title: "إبطال بنود مجحفة وتعديل عقد توريد استراتيجي",
//       summary:
//         "مراجعة شاملة لبنود التعاقد وإدارة مفاوضات قانونية منضبطة أسفرت عن تعديل الالتزامات وتجنب مخاطر تعويضية جسيمة.",
//     },
//     en: {
//       category: "Contracts & Investment",
//       status: "Protected & Settled",
//       title: "Contract Restructuring & Risk Mitigation",
//       summary:
//         "Conducted a full contract audit and led structured negotiations to revise onerous clauses and prevent severe liability exposure.",
//     },
//   },
//   {
//     code: "03",
//     ar: {
//       category: "أحوال شخصية وتركات",
//       status: "إنجاز منظم",
//       title: "إدارة وتقسيم تركة عائلية وفق الأنظمة الشرعية",
//       summary:
//         "حصر الأصول وتصفية الالتزامات وتوثيق التوافق بين الورثة بهدوء وشفافية وسرية تامة دون إطالة أمد النزاع.",
//     },
//     en: {
//       category: "Family & Estates",
//       status: "Resolved Discreetly",
//       title: "Structured Family Estate Partition & Settlement",
//       summary:
//         "Inventorying assets, settling obligations, and formalizing amicable distribution with complete confidentiality and legal precision.",
//     },
//   },
// ];

// export default function CasesSection() {
//   const { language } = useLanguage();
//   const isArabic = language === "ar";

//   return (
//     <section
//       id="cases"
//       dir={isArabic ? "rtl" : "ltr"}
//       className="relative w-full overflow-hidden bg-[#050914] py-20 sm:py-24 lg:py-28 text-white"
//     >
//       {/* إضاءة ذهبية خفيفة في الخلفية */}
//       <div className="pointer-events-none absolute top-1/2 start-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E5BF78]/10 blur-[140px]" />

//       <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
//         {/* رأس السيكشن */}
//         <div className="mx-auto mb-14 max-w-[780px] text-center">
//           <div className="mb-4 flex items-center justify-center gap-3">
//             <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#E5BF78]" />
//             <span className="text-xs font-semibold tracking-[2px] text-[#E5BF78] sm:text-sm">
//               {isArabic ? "سجل الخبرة والنتائج" : "PROVEN TRACK RECORD"}
//             </span>
//             <span className="h-[2px] w-10 bg-gradient-to-l from-transparent to-[#E5BF78]" />
//           </div>

//           <h2 className="mb-5 text-3xl font-extrabold leading-[1.32] text-white sm:text-4xl lg:text-5xl">
//             {isArabic ? (
//               <>
//                 قضايا وأحكام <span className="text-[#E5BF78]">تعكس خبرتنا</span>
//               </>
//             ) : (
//               <>
//                 Notable Cases & <span className="text-[#E5BF78]">Legal Outcomes</span>
//               </>
//             )}
//           </h2>

//           <p className="text-base leading-[1.85] text-white/80 sm:text-lg">
//             {isArabic
//               ? "نماذج مختارة من ملفات وقضايا تم التعامل معها باحترافية عالية مع الحفاظ الكامل على سرية وهوية الموكلين."
//               : "Selected examples of matters handled with rigorous legal strategy while strictly preserving client confidentiality and identity."}
//           </p>
//         </div>

//         {/* الكروت بتصميم مختلف: شريط ذهبي جانبي + ترقيم بارز + لوحة داكنة مصقولة */}
//         <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
//           {featuredCases.map((item) => {
//             const content = isArabic ? item.ar : item.en;

//             return (
//               <article
//                 key={item.code}
//                 className="group relative flex flex-col justify-between overflow-hidden rounded-r-2xl rounded-l-md border border-white/10 bg-gradient-to-b from-[#0C1629] via-[#091120] to-[#060B15] ps-7 pe-6 py-7 sm:px-8 sm:py-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#E5BF78]/50 hover:shadow-[0_24px_55px_rgba(0,0,0,0.6)]"
//               >
//                 {/* شريط ذهبي رأسي مميز على حافة الكرت */}
//                 <div className="absolute inset-y-0 start-0 w-[4px] bg-gradient-to-b from-[#E5BF78] via-[#A98752] to-transparent transition-all duration-500 group-hover:w-[6px]" />

//                 {/* توهج داخلي خفيف عند الـ hover */}
//                 <div className="pointer-events-none absolute -top-20 -end-20 h-44 w-44 rounded-full bg-[#E5BF78]/0 blur-2xl transition-all duration-500 group-hover:bg-[#E5BF78]/15" />

//                 <div>
//                   {/* الصف العلوي: رقم الملف + التصنيف */}
//                   <div className="mb-6 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
//                     <span className="font-mono text-2xl font-extrabold tracking-widest text-[#E5BF78]/85 transition-transform duration-300 group-hover:translate-x-1">
//                       #{item.code}
//                     </span>

//                     <span className="rounded-full border border-[#E5BF78]/35 bg-[#E5BF78]/10 px-3.5 py-1 text-[11px] font-bold tracking-wide text-[#E5BF78]">
//                       {content.category}
//                     </span>
//                   </div>

//                   {/* العنوان */}
//                   <h3 className="mb-3.5 text-xl font-bold leading-[1.45] text-white transition-colors duration-300 group-hover:text-[#F2D28C] sm:text-[22px]">
//                     {content.title}
//                   </h3>

//                   {/* الوصف */}
//                   <p className="mb-7 text-sm leading-[1.9] text-white/75 sm:text-[15px]">
//                     {content.summary}
//                   </p>
//                 </div>

//                 {/* تذييل الكرت: الحالة + رابط التفاصيل */}
//                 <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
//                   <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-300/90">
//                     <span className="h-2 w-2 rounded-full bg-[#E5BF78]" />
//                     {content.status}
//                   </span>

//                   <Link
//                     href="/cases"
//                     className="inline-flex items-center gap-2 rounded-lg border border-[#E5BF78]/40 bg-[#E5BF78]/5 px-3.5 py-2 text-xs font-bold text-[#E5BF78] transition-all duration-300 hover:border-[#E5BF78] hover:bg-[#E5BF78] hover:text-[#070D1B]"
//                   >
//                     <span>{isArabic ? "تفاصيل الملف" : "Case File"}</span>
//                     <span>{isArabic ? "←" : "→"}</span>
//                   </Link>
//                 </div>
//               </article>
//             );
//           })}
//         </div>

//         {/* زر عرض جميع القضايا والأحكام */}
//         <div className="mt-14 text-center">
//           <Link
//             href="/cases"
//             className="group inline-flex items-center gap-3 rounded-xl border border-[#E5BF78] bg-[#E5BF78] px-8 py-4 text-sm font-bold text-[#070D1B] shadow-[0_8px_25px_rgba(229,191,120,0.22)] transition-all duration-300 hover:bg-transparent hover:text-[#E5BF78] sm:text-base"
//           >
//             <span>
//               {isArabic
//                 ? "الاطلاع على كافة القضايا والأحكام"
//                 : "Explore All Cases & Judgments"}
//             </span>
//             <span
//               className={`text-lg transition-transform duration-300 ${
//                 isArabic
//                   ? "group-hover:-translate-x-1"
//                   : "group-hover:translate-x-1"
//               }`}
//             >
//               {isArabic ? "←" : "→"}
//             </span>
//           </Link>
//         </div>
//       </div>

//       {/* فاصل ذهبي سفلي */}
//       <div className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
//     </section>
//   );
// }

// "use client";

// import Link from "next/link";
// import { useLanguage } from "@/app/context/LanguageContext";

// const quickPoints = [
//   {
//     ar: "سرية تامة لبيانات وملفات الموكلين",
//     en: "Strict confidentiality for all client matters",
//   },
//   {
//     ar: "دراسة أولية دقيقة وتوجيه قانوني واضح",
//     en: "Thorough preliminary review & clear guidance",
//   },
//   {
//     ar: "مرونة في حجز المواعيد والاستشارات",
//     en: "Flexible scheduling & consultation options",
//   },
// ];

// export default function ConsultationCtaSection() {
//   const { language } = useLanguage();
//   const isArabic = language === "ar";

//   return (
//     <section
//       id="consultation-cta"
//       dir={isArabic ? "rtl" : "ltr"}
//       className="relative w-full overflow-hidden bg-[#070D1B] py-20 sm:py-24 lg:py-28 text-white"
//     >
//       {/* إضاءة ذهبية ناعمة في الخلفية */}
//       <div className="pointer-events-none absolute top-1/2 start-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E5BF78]/12 blur-[145px]" />

//       <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-16">
//         {/* حاوية الدعوة الرئيسية */}
//         <div className="relative overflow-hidden rounded-3xl border border-[#E5BF78]/40 bg-gradient-to-br from-[#0C172B] via-[#081020] to-[#050914] p-8 sm:p-12 lg:p-16 shadow-[0_25px_70px_rgba(0,0,0,0.55)]">
//           {/* خط ذهبي علوي وزخرفة خفيفة */}
//           <div className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#E5BF78] to-transparent" />
//           <div className="pointer-events-none absolute -top-24 -end-24 h-64 w-64 rounded-full border border-[#E5BF78]/15" />
//           <div className="pointer-events-none absolute -bottom-24 -start-24 h-64 w-64 rounded-full border border-[#A98752]/15" />

//           <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
//             {/* النص والمميزات */}
//             <div className="lg:col-span-8 text-start">
//               <div className="mb-4 flex items-center gap-3">
//                 <span className="h-[2px] w-10 bg-[#E5BF78]" />
//                 <span className="text-xs font-semibold tracking-[2px] text-[#E5BF78] sm:text-sm">
//                   {isArabic ? "استشارة قانونية موثوقة" : "TRUSTED LEGAL COUNSEL"}
//                 </span>
//               </div>

//               <h2 className="mb-5 text-3xl font-extrabold leading-[1.32] text-white sm:text-4xl lg:text-[44px]">
//                 {isArabic ? (
//                   <>
//                     تحتاج إلى مشورة قانونية تحمي{" "}
//                     <span className="text-[#E5BF78]">حقوقك بثقة؟</span>
//                   </>
//                 ) : (
//                   <>
//                     Need Legal Counsel That Protects{" "}
//                     <span className="text-[#E5BF78]">Your Rights with Confidence?</span>
//                   </>
//                 )}
//               </h2>

//               <p className="mb-7 max-w-[720px] text-base leading-[1.9] text-white/80 sm:text-lg">
//                 {isArabic
//                   ? "تواصل مع مكتب المحامية منيرة عبد الله لحجز موعد استشارة أو عرض قضيتك ومستنداتك أمام فريق قانوني يتمتع بخبرة تتجاوز 22 عامًا."
//                   : "Connect with Monira Law Firm to book a consultation or present your legal matter to an experienced team backed by over 22 years of practice."}
//               </p>

//               {/* نقاط سريعة */}
//               <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
//                 {quickPoints.map((point) => (
//                   <div
//                     key={point.en}
//                     className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#070D1B]/75 px-4 py-3.5"
//                   >
//                     <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E5BF78]" />
//                     <span className="text-xs leading-relaxed text-white/85 sm:text-sm">
//                       {isArabic ? point.ar : point.en}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* أزرار الحجز والتواصل السريع */}
//             <div className="flex flex-col gap-4 lg:col-span-4 lg:items-stretch">
//               <Link
//                 href="/contact"
//                 className="group inline-flex w-full items-center justify-center gap-3 rounded-xl border border-[#E5BF78] bg-[#E5BF78] px-7 py-4 text-sm font-bold text-[#070D1B] shadow-[0_10px_28px_rgba(229,191,120,0.25)] transition-all duration-300 hover:bg-transparent hover:text-[#E5BF78] sm:text-base"
//               >
//                 <span>
//                   {isArabic ? "احجز استشارة قانونية الآن" : "Book a Legal Consultation"}
//                 </span>
//                 <span
//                   className={`text-lg transition-transform duration-300 ${
//                     isArabic
//                       ? "group-hover:-translate-x-1"
//                       : "group-hover:translate-x-1"
//                   }`}
//                 >
//                   {isArabic ? "←" : "→"}
//                 </span>
//               </Link>

//               <a
//                 href="tel:+201000000000"
//                 className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/35 bg-[#0B1425]/80 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E5BF78] hover:text-[#E5BF78] sm:text-base"
//               >
//                 <svg
//                   width="18"
//                   height="18"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="1.8"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 >
//                   <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
//                 </svg>
//                 <span>{isArabic ? "اتصال مباشر بالمكتب" : "Direct Office Call"}</span>
//               </a>

//               <p className="pt-1 text-center text-xs text-white/60">
//                 {isArabic
//                   ? "الرد على الاستفسارات خلال أوقات العمل الرسمية"
//                   : "Responses provided during official working hours"}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* فاصل ذهبي سفلي */}
//       <div className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
//     </section>
//   );
// }

// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { useLanguage } from "@/app/context/LanguageContext";

// const serviceOptions = [
//   { ar: "استشارة قانونية عامة", en: "General Legal Consultation" },
//   { ar: "قضايا تجارية وشركات", en: "Commercial & Corporate" },
//   { ar: "صياغة ومراجعة عقود", en: "Contracts & Agreements" },
//   { ar: "أحوال شخصية وتركات", en: "Family & Estates" },
// ];

// export default function ConsultationCtaSection() {
//   const { language } = useLanguage();
//   const isArabic = language === "ar";

//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [selectedService, setSelectedService] = useState(0);
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!name.trim() || !phone.trim()) return;
//     setSubmitted(true);
//   };

//   return (
//     <section
//       id="consultation-cta"
//       dir={isArabic ? "rtl" : "ltr"}
//       className="relative w-full overflow-hidden bg-[#050914] py-20 sm:py-24 lg:py-28 text-white"
//     >
//       {/* إضاءة خلفية ناعمة */}
//       <div className="pointer-events-none absolute -top-20 start-1/4 h-80 w-80 rounded-full bg-[#E5BF78]/10 blur-[140px]" />

//       <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-16">
//         <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
//           {/* العمود الأيمن/الأيسر: الرسالة الرئيسية والتواصل المباشر */}
//           <div className="lg:col-span-6 text-start space-y-6">
//             <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E5BF78]/35 bg-[#E5BF78]/10 px-4 py-1.5">
//               <span className="h-2 w-2 rounded-full bg-[#E5BF78]" />
//               <span className="text-xs font-bold tracking-wide text-[#E5BF78]">
//                 {isArabic ? "طلب استشارة سريعة" : "QUICK CONSULTATION REQUEST"}
//               </span>
//             </div>

//             <h2 className="text-3xl font-extrabold leading-[1.3] text-white sm:text-4xl lg:text-[44px]">
//               {isArabic ? (
//                 <>
//                   ابدأ خطوتك القانونية{" "}
//                   <span className="text-[#E5BF78]">بثقة ووضوح</span>
//                 </>
//               ) : (
//                 <>
//                   Take Your Legal Step{" "}
//                   <span className="text-[#E5BF78]">With Confidence</span>
//                 </>
//               )}
//             </h2>

//             <p className="text-base leading-[1.9] text-white/80 sm:text-lg">
//               {isArabic
//                 ? "سواء كنت تحتاج إلى مراجعة عقد، أو متابعة نزاع، أو رأي قانوني مدروس، يضع مكتب المحامية منيرة عبد الله خبرته الممتدة لـ 22 عامًا في خدمة ملفك بسرية كاملة."
//                 : "Whether you need contract review, dispute representation, or a well-founded legal opinion, Monira Law Firm brings 22+ years of experience to your matter in strict confidence."}
//             </p>

//             {/* بطاقتان صغيرتان للتواصل المباشر */}
//             <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
//               <a
//                 href="tel:+201000000000"
//                 className="group flex items-center gap-3.5 rounded-2xl border border-[#A98752]/30 bg-[#0A1324] p-4 transition-all duration-300 hover:border-[#E5BF78]"
//               >
//                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5BF78]/35 bg-[#E5BF78]/10 text-[#E5BF78] transition-colors group-hover:bg-[#E5BF78] group-hover:text-[#070D1B]">
//                   <svg
//                     width="20"
//                     height="20"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="1.8"
//                   >
//                     <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
//                   </svg>
//                 </div>
//                 <div>
//                   <div className="text-xs text-white/60">
//                     {isArabic ? "اتصال هاتفي مباشر" : "Direct Phone"}
//                   </div>
//                   <div className="text-sm font-bold text-[#E5BF78]">
//                     {isArabic ? "تواصل مع المكتب" : "Call the Office"}
//                   </div>
//                 </div>
//               </a>

//               <Link
//                 href="/contact"
//                 className="group flex items-center gap-3.5 rounded-2xl border border-[#A98752]/30 bg-[#0A1324] p-4 transition-all duration-300 hover:border-[#E5BF78]"
//               >
//                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5BF78]/35 bg-[#E5BF78]/10 text-[#E5BF78] transition-colors group-hover:bg-[#E5BF78] group-hover:text-[#070D1B]">
//                   <svg
//                     width="20"
//                     height="20"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="1.8"
//                   >
//                     <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
//                   </svg>
//                 </div>
//                 <div>
//                   <div className="text-xs text-white/60">
//                     {isArabic ? "صفحة التواصل الكاملة" : "Full Contact Page"}
//                   </div>
//                   <div className="text-sm font-bold text-white group-hover:text-[#E5BF78]">
//                     {isArabic ? "حجز موعد مفصل" : "Detailed Booking"}
//                   </div>
//                 </div>
//               </Link>
//             </div>
//           </div>

//           {/* العمود الآخر: بطاقة حجز سريع */}
//           <div className="lg:col-span-6">
//             <div className="rounded-3xl border border-[#E5BF78]/35 bg-gradient-to-b from-[#0C1629] to-[#070D1B] p-7 sm:p-9 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
//               <div className="mb-6 border-b border-white/10 pb-4">
//                 <h3 className="text-xl font-bold text-white sm:text-2xl">
//                   {isArabic ? "احجز مكالمة استشارية" : "Request a Call Back"}
//                 </h3>
//                 <p className="mt-1 text-xs text-white/65 sm:text-sm">
//                   {isArabic
//                     ? "اترك بياناتك وسيتواصل معك فريق المكتب لتحديد الموعد المناسب."
//                     : "Leave your details and our team will reach out to schedule your session."}
//                 </p>
//               </div>

//               {submitted ? (
//                 <div className="rounded-2xl border border-[#E5BF78]/40 bg-[#E5BF78]/10 p-6 text-center space-y-4">
//                   <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E5BF78] text-lg font-extrabold text-[#070D1B]">
//                     ✓
//                   </div>
//                   <h4 className="text-lg font-bold text-white">
//                     {isArabic
//                       ? "تم استلام طلبك بنجاح"
//                       : "Your Request Has Been Received"}
//                   </h4>
//                   <p className="text-sm leading-relaxed text-white/80">
//                     {isArabic
//                       ? `شكرًا لك يا ${name}، سجلنا اهتمامك بـ (${serviceOptions[selectedService].ar}) وسنتواصل معك قريبًا.`
//                       : `Thank you, ${name}. We noted your inquiry regarding ${serviceOptions[selectedService].en} and will contact you shortly.`}
//                   </p>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setSubmitted(false);
//                       setName("");
//                       setPhone("");
//                     }}
//                     className="inline-flex items-center justify-center rounded-xl border border-[#E5BF78] px-5 py-2.5 text-xs font-bold text-[#E5BF78] transition-colors hover:bg-[#E5BF78] hover:text-[#070D1B] cursor-pointer"
//                   >
//                     {isArabic ? "إرسال طلب آخر" : "Submit Another Request"}
//                   </button>
//                 </div>
//               ) : (
//                 <form onSubmit={handleSubmit} className="space-y-4">
//                   <div>
//                     <label className="mb-1.5 block text-xs font-semibold text-[#E5BF78]">
//                       {isArabic ? "الاسم الكامل" : "Full Name"}
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       value={name}
//                       onChange={(e) => setName(e.target.value)}
//                       placeholder={isArabic ? "اكتب اسمك هنا" : "Enter your name"}
//                       className="w-full rounded-xl border border-white/15 bg-[#050914] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E5BF78] focus:outline-none"
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-1.5 block text-xs font-semibold text-[#E5BF78]">
//                       {isArabic ? "رقم الهاتف أو واتساب" : "Phone or WhatsApp"}
//                     </label>
//                     <input
//                       type="tel"
//                       required
//                       value={phone}
//                       onChange={(e) => setPhone(e.target.value)}
//                       placeholder="+20 1XX XXX XXXX"
//                       className="w-full rounded-xl border border-white/15 bg-[#050914] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E5BF78] focus:outline-none"
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-1.5 block text-xs font-semibold text-[#E5BF78]">
//                       {isArabic ? "نوع الاستشارة" : "Consultation Topic"}
//                     </label>
//                     <select
//                       value={selectedService}
//                       onChange={(e) => setSelectedService(Number(e.target.value))}
//                       className="w-full rounded-xl border border-white/15 bg-[#050914] px-4 py-3 text-sm text-white focus:border-[#E5BF78] focus:outline-none"
//                     >
//                       {serviceOptions.map((opt, idx) => (
//                         <option key={opt.en} value={idx} className="bg-[#070D1B]">
//                           {isArabic ? opt.ar : opt.en}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   <button
//                     type="submit"
//                     className="mt-2 w-full rounded-xl border border-[#E5BF78] bg-[#E5BF78] px-6 py-3.5 text-sm font-extrabold text-[#070D1B] shadow-[0_10px_25px_rgba(229,191,120,0.22)] transition-all duration-300 hover:bg-transparent hover:text-[#E5BF78] sm:text-base cursor-pointer"
//                   >
//                     {isArabic ? "تأكيد طلب الاستشارة" : "Confirm Consultation Request"}
//                   </button>
//                 </form>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* فاصل ذهبي سفلي */}
//       <div className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
//     </section>
//   );
// }






// "use client";

// import Link from "next/link";
// import { useLanguage } from "@/app/context/LanguageContext";

// const infoColumns = [
//   {
//     labelAr: "السرية والانضباط",
//     labelEn: "CONFIDENTIALITY",
//     valueAr: "حفظ كامل لبيانات ومستندات الموكلين من اللحظة الأولى",
//     valueEn: "Complete protection of client records from day one",
//   },
//   {
//     labelAr: "آلية البدء",
//     labelEn: "HOW WE START",
//     valueAr: "مراجعة أولية للملف وتحديد المسار القانوني الأنسب",
//     valueEn: "Initial case review and clear legal roadmap",
//   },
// ];

// export default function ConsultationCtaSection() {
//   const { language } = useLanguage();
//   const isArabic = language === "ar";

//   return (
//     <section
//       id="consultation-cta"
//       dir={isArabic ? "rtl" : "ltr"}
//       className="relative w-full overflow-hidden bg-[#070D1B] py-20 sm:py-24 lg:py-28 text-white"
//     >
//       {/* إضاءة ذهبية خفيفة في المنتصف */}
//       <div className="pointer-events-none absolute inset-x-0 top-1/2 h-64 -translate-y-1/2 bg-[#E5BF78]/8 blur-[150px]" />

//       <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-16">
//         <div className="rounded-3xl border border-[#A98752]/35 bg-[#050914]/90 px-7 py-10 sm:px-12 sm:py-14 shadow-[0_24px_65px_rgba(0,0,0,0.5)]">
//           {/* الجزء العلوي: شارة + عنوان عريض مركزي */}
//           <div className="mx-auto max-w-[860px] text-center">
//             <span className="inline-block rounded-full border border-[#E5BF78]/40 bg-[#E5BF78]/10 px-4 py-1.5 text-[11px] font-bold tracking-[2px] text-[#E5BF78] sm:text-xs">
//               {isArabic ? "مكتب المحامية منيرة عبد الله" : "MONIRA LAW FIRM"}
//             </span>

//             <h2 className="mt-5 text-3xl font-extrabold leading-[1.35] text-white sm:text-4xl lg:text-[46px]">
//               {isArabic ? (
//                 <>
//                   القرار القانوني الصحيح في{" "}
//                   <span className="underline decoration-[#E5BF78]/60 decoration-2 underline-offset-8 text-[#E5BF78]">
//                     التوقيت المناسب
//                   </span>{" "}
//                   يصنع الفارق
//                 </>
//               ) : (
//                 <>
//                   The Right Legal Move at the{" "}
//                   <span className="underline decoration-[#E5BF78]/60 decoration-2 underline-offset-8 text-[#E5BF78]">
//                     Right Moment
//                   </span>{" "}
//                   Makes All the Difference
//                 </>
//               )}
//             </h2>

//             <p className="mx-auto mt-5 max-w-[700px] text-sm leading-[1.9] text-white/75 sm:text-base lg:text-lg">
//               {isArabic
//                 ? "احجز جلستك الاستشارية لمناقشة موقفك القانوني بوضوح وموضوعية مع فريق يجمع بين الخبرة الميدانية والدقة النظامية."
//                 : "Schedule a consultation session to review your position clearly and objectively with seasoned legal counsel."}
//             </p>
//           </div>

//           {/* خط فاصل ذهبي */}
//           <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />

//           {/* الجزء السفلي: عمودان معلوماتيّان + زر الإجراء المباشر */}
//           <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
//             {infoColumns.map((col) => (
//               <div
//                 key={col.labelEn}
//                 className="rounded-2xl border border-white/10 bg-[#0A1324]/80 p-5 text-start lg:col-span-4"
//               >
//                 <div className="text-[11px] font-bold tracking-[1.5px] text-[#E5BF78]">
//                   {isArabic ? col.labelAr : col.labelEn}
//                 </div>
//                 <p className="mt-2 text-sm leading-relaxed text-white/85">
//                   {isArabic ? col.valueAr : col.valueEn}
//                 </p>
//               </div>
//             ))}

//             <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
//               <Link
//                 href="/contact"
//                 className="group flex flex-1 items-center justify-center gap-3 rounded-2xl border border-[#E5BF78] bg-[#E5BF78] px-6 py-4 text-sm font-extrabold text-[#070D1B] shadow-[0_10px_28px_rgba(229,191,120,0.25)] transition-all duration-300 hover:bg-transparent hover:text-[#E5BF78] sm:text-base"
//               >
//                 <span>
//                   {isArabic ? "احجز استشارتك الآن" : "Book Your Consultation"}
//                 </span>
//                 <span
//                   className={`text-lg transition-transform duration-300 ${
//                     isArabic
//                       ? "group-hover:-translate-x-1"
//                       : "group-hover:translate-x-1"
//                   }`}
//                 >
//                   {isArabic ? "←" : "→"}
//                 </span>
//               </Link>

//               <a
//                 href="tel:+201000000000"
//                 className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/25 bg-[#0A1324] px-6 py-3.5 text-xs font-bold text-white/90 transition-all duration-300 hover:border-[#E5BF78] hover:text-[#E5BF78] sm:text-sm"
//               >
//                 <span>{isArabic ? "اتصال مباشر بالمكتب" : "Direct Office Call"}</span>
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* فاصل ذهبي سفلي */}
//       <div className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
//     </section>
//   );
// }



// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { useLanguage } from "@/app/context/LanguageContext";

// const steps = [
//   {
//     step: "01",
//     ar: {
//       tag: "المرحلة الأولى",
//       title: "استلام الملف والاستشارة الأولية",
//       shortDesc: "الاستماع للوقائع ومراجعة المستندات المبدئية بسرية تامة.",
//       details:
//         "نبدأ بجلسة استماع دقيقة لفهم طبيعة النزاع أو التعاقد، وفحص المستندات والوقائع الأولية وتقييم الموقف النظامي قبل اتخاذ أي خطوة.",
//     },
//     en: {
//       tag: "STEP 01",
//       title: "Initial Intake & Case Assessment",
//       shortDesc: "Confidential review of facts and preliminary documents.",
//       details:
//         "We begin with a focused intake session to understand the facts, examine initial documentation, and assess your legal standing before taking action.",
//     },
//   },
//   {
//     step: "02",
//     ar: {
//       tag: "المرحلة الثانية",
//       title: "بناء الاستراتيجية والبحث القانوني",
//       shortDesc: "تحديد المسار النظامي الأنسب وصياغة خطة العمل.",
//       details:
//         "نراجع النصوص والسوابق والأنظمة ذات الصلة لنرسم مسارًا واضحًا سواء بالتفاوض والتسوية الودية، أو بصياغة العقود، أو برفع الدعوى وإعداد المذكرات.",
//     },
//     en: {
//       tag: "STEP 02",
//       title: "Legal Strategy & Research",
//       shortDesc: "Mapping the right legal route and action plan.",
//       details:
//         "We analyze applicable statutes and precedents to define a clear strategy—whether through negotiation, contract structuring, or formal litigation.",
//     },
//   },
//   {
//     step: "03",
//     ar: {
//       tag: "المرحلة الثالثة",
//       title: "التنفيذ والمتابعة المستمرة",
//       shortDesc: "مباشرة الإجراءات وإطلاع الموكل على المستجدات أولاً بأول.",
//       details:
//         "نتولى متابعة الجلسات والمراسلات والطلبات أمام الجهات المختصة مع إبقاء الموكل على اطلاع مستمر وواضح بكل تطور في ملفه.",
//     },
//     en: {
//       tag: "STEP 03",
//       title: "Execution & Active Follow-Up",
//       shortDesc: "Handling proceedings with transparent client updates.",
//       details:
//         "We manage hearings, filings, and official procedures while keeping you informed with clear, timely updates at every stage.",
//     },
//   },
//   {
//     step: "04",
//     ar: {
//       tag: "المرحلة الرابعة",
//       title: "إغلاق الملف وحماية الحقوق",
//       shortDesc: "تحصيل الحكم أو إتمام التسوية وتأمين الحقوق نظامياً.",
//       details:
//         "نستكمل الإجراءات التنفيذية أو توثيق التسويات والالتزامات لضمان وصول الحق إلى صاحبه وحماية مصالحه على المدى الطويل.",
//     },
//     en: {
//       tag: "STEP 04",
//       title: "Resolution & Rights Enforcement",
//       shortDesc: "Securing outcomes and safeguarding long-term interests.",
//       details:
//         "We follow through on enforcement or formal settlement terms to ensure rights are realized and your long-term interests remain protected.",
//     },
//   },
// ];

// export default function LegalProcessTimeline() {
//   const { language } = useLanguage();
//   const isArabic = language === "ar";
//   const [activeIndex, setActiveIndex] = useState(0);

//   const currentStep = steps[activeIndex];
//   const currentContent = isArabic ? currentStep.ar : currentStep.en;

//   return (
//     <section
//       id="legal-process"
//       dir={isArabic ? "rtl" : "ltr"}
//       className="relative w-full overflow-hidden bg-[#070D1B] py-20 sm:py-24 lg:py-28 text-white"
//     >
//       {/* إضاءة ذهبية خفيفة في الخلفية */}
//       <div className="pointer-events-none absolute top-1/2 start-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E5BF78]/10 blur-[145px]" />

//       <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
//         {/* العنوان الرئيسي */}
//         <div className="mx-auto mb-14 max-w-[780px] text-center">
//           <div className="mb-4 flex items-center justify-center gap-3">
//             <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#E5BF78]" />
//             <span className="text-xs font-semibold tracking-[2px] text-[#E5BF78] sm:text-sm">
//               {isArabic ? "منهجية العمل القانوني" : "HOW WE WORK"}
//             </span>
//             <span className="h-[2px] w-10 bg-gradient-to-l from-transparent to-[#E5BF78]" />
//           </div>

//           <h2 className="mb-4 text-3xl font-extrabold leading-[1.32] text-white sm:text-4xl lg:text-5xl">
//             {isArabic ? (
//               <>
//                 كيف نتعامل مع{" "}
//                 <span className="text-[#E5BF78]">ملفك القانوني؟</span>
//               </>
//             ) : (
//               <>
//                 How We Handle{" "}
//                 <span className="text-[#E5BF78]">Your Legal Matter</span>
//               </>
//             )}
//           </h2>

//           <p className="text-base leading-[1.85] text-white/75 sm:text-lg">
//             {isArabic
//               ? "آلية عمل منظمة تبدأ بدراسة الوقائع بدقة وتنتهي بحماية حقوقك وفق الأنظمة."
//               : "A structured workflow starting with careful fact review and ending with enforceable protection of your rights."}
//           </p>
//         </div>

//         {/* شريط المراحل التفاعلي */}
//         <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
//           {steps.map((item, idx) => {
//             const content = isArabic ? item.ar : item.en;
//             const isSelected = idx === activeIndex;

//             return (
//               <button
//                 key={item.step}
//                 type="button"
//                 onClick={() => setActiveIndex(idx)}
//                 className={`group relative text-start rounded-2xl border p-6 transition-all duration-300 cursor-pointer ${
//                   isSelected
//                     ? "border-[#E5BF78] bg-gradient-to-b from-[#101D36] to-[#081020] shadow-[0_18px_45px_rgba(229,191,120,0.14)] -translate-y-1"
//                     : "border-white/10 bg-[#050914]/85 hover:border-[#A98752]/60 hover:bg-[#0A1324]"
//                 }`}
//               >
//                 <div className="mb-4 flex items-center justify-between">
//                   <span
//                     className={`flex h-11 w-11 items-center justify-center rounded-xl font-mono text-sm font-extrabold transition-colors duration-300 ${
//                       isSelected
//                         ? "bg-[#E5BF78] text-[#070D1B]"
//                         : "border border-[#E5BF78]/35 bg-[#E5BF78]/10 text-[#E5BF78] group-hover:bg-[#E5BF78]/20"
//                     }`}
//                   >
//                     {item.step}
//                   </span>

//                   <span className="text-[11px] font-bold tracking-wider text-[#E5BF78]">
//                     {content.tag}
//                   </span>
//                 </div>

//                 <h3
//                   className={`mb-2 text-lg font-bold leading-snug transition-colors ${
//                     isSelected ? "text-[#E5BF78]" : "text-white group-hover:text-[#F2D28C]"
//                   }`}
//                 >
//                   {content.title}
//                 </h3>

//                 <p className="text-xs leading-relaxed text-white/70 sm:text-sm">
//                   {content.shortDesc}
//                 </p>

//                 {/* مؤشر سفلي للمرحلة النشطة */}
//                 <div
//                   className={`mt-5 h-[2px] rounded-full transition-all duration-300 ${
//                     isSelected
//                       ? "w-full bg-gradient-to-r from-[#A98752] via-[#F2D28C] to-[#E5BF78]"
//                       : "w-8 bg-white/15 group-hover:w-16 group-hover:bg-[#E5BF78]/50"
//                   }`}
//                 />
//               </button>
//             );
//           })}
//         </div>

//         {/* لوحة توضيح المرحلة المختارة */}
//         <div className="mt-8 rounded-2xl border border-[#A98752]/35 bg-[#050914]/95 p-6 sm:p-8 lg:p-10">
//           <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
//             <div className="max-w-[820px] text-start">
//               <div className="mb-2 flex items-center gap-3">
//                 <span className="font-mono text-sm font-extrabold text-[#E5BF78]">
//                   {currentStep.step}
//                 </span>
//                 <span className="h-4 w-[1px] bg-white/20" />
//                 <span className="text-sm font-bold text-[#E5BF78]">
//                   {currentContent.title}
//                 </span>
//               </div>

//               <p className="text-sm leading-[1.9] text-white/80 sm:text-base lg:text-lg">
//                 {currentContent.details}
//               </p>
//             </div>

//             <div className="flex shrink-0 items-center gap-3">
//               <button
//                 type="button"
//                 onClick={() =>
//                   setActiveIndex((prev) => (prev === 0 ? steps.length - 1 : prev - 1))
//                 }
//                 className="rounded-xl border border-white/20 bg-[#0A1324] px-4 py-3 text-xs font-bold text-white/85 transition-colors hover:border-[#E5BF78] hover:text-[#E5BF78] cursor-pointer"
//               >
//                 {isArabic ? "السابق" : "Prev"}
//               </button>

//               <button
//                 type="button"
//                 onClick={() =>
//                   setActiveIndex((prev) => (prev === steps.length - 1 ? 0 : prev + 1))
//                 }
//                 className="rounded-xl border border-white/20 bg-[#0A1324] px-4 py-3 text-xs font-bold text-white/85 transition-colors hover:border-[#E5BF78] hover:text-[#E5BF78] cursor-pointer"
//               >
//                 {isArabic ? "التالي" : "Next"}
//               </button>

//               <Link
//                 href="/contact"
//                 className="rounded-xl border border-[#E5BF78] bg-[#E5BF78] px-5 py-3 text-xs font-extrabold text-[#070D1B] transition-all hover:bg-transparent hover:text-[#E5BF78] sm:text-sm"
//               >
//                 {isArabic ? "ابدأ الآن" : "Start Now"}
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* فاصل ذهبي سفلي */}
//       <div className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
//     </section>
//   );
// }


"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

interface FaqItem {
  id: string;
  index: string;
  isCustom?: boolean;
  ar: {
    question: string;
    answer: string;
  };
  en: {
    question: string;
    answer: string;
  };
}

const initialFaqs: FaqItem[] = [
  {
    id: "faq-1",
    index: "01",
    ar: {
      question: "كيف يتم ضمان سرية معلومات وملفات الموكلين منذ أول تواصل؟",
      answer:
        "تُعامل جميع الاستشارات والمستندات والوقائع التي يشاركها الموكل بسرية مهنية تامة ولا يتم تداولها أو الإفصاح عنها لأي جهة خارج نطاق التفويض القانوني الصريح.",
    },
    en: {
      question: "How is client confidentiality protected from the first inquiry?",
      answer:
        "Every consultation, document, and factual detail shared with the firm is kept strictly confidential and never disclosed outside explicit legal authorization.",
    },
  },
  {
    id: "faq-2",
    index: "02",
    ar: {
      question: "هل يمكن حجز استشارة قانونية أو متابعة ملف عن بُعد؟",
      answer:
        "نعم، نوفر جلسات استشارية ومراجعات قانونية حضورية داخل المكتب أو عن بُعد حسب طبيعة الموضوع ومكان إقامة الموكل لتسهيل الإجراءات وتوفير الوقت.",
    },
    en: {
      question: "Can consultations and case follow-ups be handled remotely?",
      answer:
        "Yes, we offer both in-office and remote consultations and legal reviews depending on the nature of the matter and client convenience.",
    },
  },
  {
    id: "faq-3",
    index: "03",
    ar: {
      question: "متى يتم تحديد الأتعاب وخطة العمل بدقة؟",
      answer:
        "بعد الاطلاع المبدئي على طبيعة القضية أو العقد ومراجعة المستندات الأساسية، يتم توضيح المسار القانوني المقترح وتحديد الأتعاب بشفافية تامة قبل البدء.",
    },
    en: {
      question: "When are legal fees and the action plan defined clearly?",
      answer:
        "Once we review the initial facts and core documents, we outline the recommended legal path and transparent fee terms before formal engagement.",
    },
  },
  {
    id: "faq-4",
    index: "04",
    ar: {
      question: "هل يقدم المكتب خدماته للشركات والأفراد على حد سواء؟",
      answer:
        "نعم، يخدم المكتب الشركات والمؤسسات التجارية في صياغة العقود والحوكمة والمنازعات، كما يخدم الأفراد في القضايا المدنية والتجارية والتركات والأحوال الشخصية.",
    },
    en: {
      question: "Does the firm serve both corporate entities and individuals?",
      answer:
        "Yes, we advise corporations and businesses on contracts, governance, and disputes, while assisting individuals across civil, commercial, estate, and family matters.",
    },
  },
];

function buildSmartLegalReply(questionText: string, isArabic: boolean): string {
  const q = questionText.toLowerCase();

  if (
    q.includes("أتعاب") ||
    q.includes("تكلفة") ||
    q.includes("رسوم") ||
    q.includes("fee") ||
    q.includes("cost") ||
    q.includes("price")
  ) {
    return isArabic
      ? "تمت إضافة سؤالك حول الأتعاب: تُحدَّد الأتعاب القانونية بعد مراجعة أولية للوقائع والمستندات وطبيعة الإجراء المطلوب، مع توضيح كافة التفاصيل والدفعات بشفافية تامة قبل بدء العمل."
      : "Added your question on fees: legal fees are determined after an initial review of the facts, documents, and required scope, with transparent terms clarified before work begins.";
  }

  if (
    q.includes("مدة") ||
    q.includes("وقت") ||
    q.includes("جلسة") ||
    q.includes("duration") ||
    q.includes("time") ||
    q.includes("how long")
  ) {
    return isArabic
      ? "تمت إضافة سؤالك حول المدة الزمنية: تختلف المدة بحسب طبيعة الإجراء (استشارة، مراجعة عقد، تسوية ودية، أو تقاضٍ أمام الجهات المختصة)، ويتم تقدير المراحل المتوقعة بعد فحص الملف."
      : "Added your question on timeline: duration depends on whether the matter involves a consultation, contract review, amicable settlement, or formal proceedings, with milestones estimated after file review.";
  }

  if (
    q.includes("عقد") ||
    q.includes("شركة") ||
    q.includes("مستند") ||
    q.includes("ورق") ||
    q.includes("contract") ||
    q.includes("company") ||
    q.includes("document")
  ) {
    return isArabic
      ? "تمت إضافة سؤالك: يُنصح بتجهيز المستندات والعقود والمراسلات ذات الصلة بالواقعة قبل الجلسة الاستشارية ليتمكن الفريق القانوني من تقييم الموقف بدقة وتحديد الخطوة النظامية المناسبة."
      : "Added your question: preparing relevant contracts, correspondence, and supporting documents ahead of your consultation enables an accurate assessment and clear next legal steps.";
  }

  return isArabic
    ? "تمت إضافة سؤالك إلى القائمة: تم تسجيل استفسارك للمراجعة القانونية الأولية. للحصول على رأي قانوني ملزم ومفصّل لحالتك الخاصة، يُنصح بحجز جلسة استشارية وعرض المستندات المرتبطة بالواقعة."
    : "Added your question to the list: your inquiry has been recorded for initial review. For tailored legal advice on your specific facts, booking a consultation with your supporting documents is recommended.";
}

export default function LegalFaqIndex() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [faqs, setFaqs] = useState<FaqItem[]>(initialFaqs);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [questionInput, setQuestionInput] = useState("");
  const [answerInput, setAnswerInput] = useState("");
  const [showCustomAnswerField, setShowCustomAnswerField] = useState(false);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const handleAddOrAskQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedQuestion = questionInput.trim();
    if (!trimmedQuestion) return;

    const nextNumber = String(faqs.length + 1).padStart(2, "0");
    const manualAnswer = answerInput.trim();
    const autoReply = buildSmartLegalReply(trimmedQuestion, isArabic);

    const newItem: FaqItem = {
      id: `faq-custom-${Date.now()}`,
      index: nextNumber,
      isCustom: true,
      ar: {
        question: trimmedQuestion,
        answer:
          manualAnswer ||
          autoReply,
      },
      en: {
        question: trimmedQuestion,
        answer:
          manualAnswer ||
          buildSmartLegalReply(trimmedQuestion, false),
      },
    };

    setFaqs((prev) => [...prev, newItem]);
    setOpenIndex(faqs.length);
    setQuestionInput("");
    setAnswerInput("");
  };

  return (
    <section
      id="faq-index"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#050914] py-20 sm:py-24 lg:py-28 text-white"
    >
      {/* إضاءة ذهبية خفيفة في الخلفية */}
      <div className="pointer-events-none absolute -bottom-24 start-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#E5BF78]/10 blur-[145px]" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16">
        {/* رأس السيكشن */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div className="text-start">
            <span className="text-xs font-bold tracking-[2.5px] text-[#E5BF78] sm:text-sm">
              {isArabic ? "الأسئلة والضمانات" : "COMMON QUESTIONS"}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.3] text-white sm:text-4xl lg:text-5xl">
              {isArabic ? (
                <>
                  إجابات واضحة قبل{" "}
                  <span className="text-[#E5BF78]">بدء الإجراء</span>
                </>
              ) : (
                <>
                  Clear Answers Before{" "}
                  <span className="text-[#E5BF78]">You Begin</span>
                </>
              )}
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 self-start md:self-auto text-sm font-bold text-[#E5BF78] transition-all duration-300 hover:gap-3"
          >
            <span>
              {isArabic
                ? "لديك سؤال خاص؟ احجز استشارة"
                : "Need a specific legal review? Book now"}
            </span>
            <span>{isArabic ? "←" : "→"}</span>
          </Link>
        </div>

        {/* شريط إضافة سؤال وطرح استفسار داخل الأكورديون */}
        <form
          onSubmit={handleAddOrAskQuestion}
          className="mb-8 rounded-2xl border border-[#A98752]/35 bg-[#0A1324]/90 p-5 sm:p-6"
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <input
              type="text"
              value={questionInput}
              onChange={(e) => setQuestionInput(e.target.value)}
              placeholder={
                isArabic
                  ? "اكتب سؤالك أو أضف سؤالًا جديدًا إلى الأكورديون..."
                  : "Ask a question or add a new item to the accordion..."
              }
              className="flex-1 rounded-xl border border-white/15 bg-[#050914] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#E5BF78] focus:outline-none"
            />

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowCustomAnswerField((prev) => !prev)}
                className="rounded-xl border border-white/20 bg-[#070D1B] px-4 py-3 text-xs font-semibold text-white/85 transition-colors hover:border-[#E5BF78] hover:text-[#E5BF78] cursor-pointer"
              >
                {isArabic
                  ? showCustomAnswerField
                    ? "إخفاء حقل الإجابة"
                    : "+ إجابة مخصصة"
                  : showCustomAnswerField
                  ? "Hide Answer Field"
                  : "+ Custom Answer"}
              </button>

              <button
                type="submit"
                className="rounded-xl border border-[#E5BF78] bg-[#E5BF78] px-6 py-3 text-xs font-extrabold text-[#070D1B] transition-all duration-300 hover:bg-transparent hover:text-[#E5BF78] sm:text-sm cursor-pointer"
              >
                {isArabic ? "إضافة واسأل" : "Add & Ask"}
              </button>
            </div>
          </div>

          {showCustomAnswerField && (
            <div className="mt-3.5">
              <textarea
                rows={2}
                value={answerInput}
                onChange={(e) => setAnswerInput(e.target.value)}
                placeholder={
                  isArabic
                    ? "اختياري: اكتب إجابة محددة للسؤال، أو اتركه فارغًا لتوليد رد توضيحي تلقائي..."
                    : "Optional: write a custom answer, or leave blank for an automatic response..."
                }
                className="w-full rounded-xl border border-white/15 bg-[#050914] px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#E5BF78] focus:outline-none"
              />
            </div>
          )}
        </form>

        {/* قائمة فهرسية بأرقام وفواصل رفيعة */}
        <div className="divide-y divide-white/10 border-b border-white/10">
          {faqs.map((item, idx) => {
            const content = isArabic ? item.ar : item.en;
            const isOpen = openIndex === idx;

            return (
              <div key={item.id} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-4 text-start cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                    <span
                      className={`font-mono text-sm font-extrabold transition-colors duration-300 sm:text-base ${
                        isOpen
                          ? "text-[#E5BF78]"
                          : "text-[#A98752]/75 group-hover:text-[#E5BF78]"
                      }`}
                    >
                      {item.index}
                    </span>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`text-base font-bold leading-snug transition-colors duration-300 sm:text-lg lg:text-xl ${
                          isOpen
                            ? "text-[#E5BF78]"
                            : "text-white group-hover:text-[#F2D28C]"
                        }`}
                      >
                        {content.question}
                      </span>

                      {item.isCustom && (
                        <span className="rounded-full border border-[#E5BF78]/40 bg-[#E5BF78]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#E5BF78]">
                          {isArabic ? "سؤال مُضاف" : "Added"}
                        </span>
                      )}
                    </div>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-[#E5BF78] bg-[#E5BF78] text-[#070D1B]"
                        : "border-white/20 text-[#E5BF78] group-hover:border-[#E5BF78]"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* المحتوى القابل للفتح */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 pt-4"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="ps-9 sm:ps-12 max-w-[900px] text-sm leading-[1.9] text-white/75 sm:text-base">
                      {content.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}