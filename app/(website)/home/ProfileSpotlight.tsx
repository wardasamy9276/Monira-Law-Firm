"use client";

import Image from "next/image";
import { useLanguage } from "@/app/context/LanguageContext";

// ضع صورة المحامية في: public/images/lawyer.jpg


const values = [
  {
    id: 1,
    number: "01",
    titleAr: "الدقة",
    titleEn: "Precision",
    descAr: "اهتمام بالتفاصيل في كل مستند ومذكرة وإجراء.",
    descEn: "Attention to detail in every document, pleading, and procedure.",
  },
  {
    id: 2,
    number: "02",
    titleAr: "السرية",
    titleEn: "Confidentiality",
    descAr: "حماية كاملة لمعلومات الموكلين وخصوصية قضاياهم.",
    descEn: "Full protection of client information and case privacy.",
  },
  {
    id: 3,
    number: "03",
    titleAr: "الالتزام",
    titleEn: "Commitment",
    descAr: "متابعة جادة للملفات والتزام بالمواعيد الإجرائية.",
    descEn: "Serious follow-up on files and respect for procedural deadlines.",
  },
  {
    id: 4,
    number: "04",
    titleAr: "الشفافية",
    titleEn: "Transparency",
    descAr: "وضوح في شرح الخيارات القانونية وما يترتب عليها.",
    descEn: "Clarity in explaining legal options and their implications.",
  },
];

export default function ProfileSpotlight() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#0B1424] py-24 md:py-32"
    >
      {/* Background */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#C5A46D]/[0.05] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#C5A46D]/[0.04] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Image side */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              {/* Offset gold frame */}
              <div className="pointer-events-none absolute inset-0 translate-y-5 border border-[#C5A46D]/50 ltr:translate-x-5 rtl:-translate-x-5" />

              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#111C30]">
                <Image
                  src={"/assets/img/Untitled13.jpg"}
                  alt={
                    isArabic
                      ? "المحامية منيرة عبد الله سبت الحمادي"
                      : "Lawyer Monira Abdullah Sabt Al Hammadi"
                  }
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  priority
                  className="object-cover object-top"
                />

                {/* Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1424]/90 via-transparent to-transparent" />

                {/* Corner ornaments */}
                <span className="absolute left-4 top-4 h-6 w-6 border-l border-t border-[#C5A46D]" />
                <span className="absolute bottom-4 right-4 h-6 w-6 border-b border-r border-[#C5A46D]" />
              </div>

              {/* Floating name card */}
              <div className="absolute -bottom-8 z-10 w-[85%] border border-[#C5A46D]/40 bg-[#0B1424]/95 p-5 backdrop-blur-md ltr:-right-4 rtl:-left-4 md:p-6">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A46D]">
                  {isArabic ? "المحامية" : "ATTORNEY AT LAW"}
                </span>
                <p className="mt-2 font-serif text-lg leading-relaxed text-white">
                  {isArabic
                    ? "منيرة عبد الله سبت الحمادي"
                    : "Monira Abdullah Sabt Al Hammadi"}
                </p>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className="mt-10 lg:col-span-7 lg:mt-0">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C5A46D]">
              {isArabic ? "من نحن" : "ABOUT THE PRACTICE"}
            </span>

            <h2 className="mt-5 font-serif text-3xl leading-relaxed text-white md:text-5xl">
              {isArabic
                ? "التزام مهني، ونهج قانوني واضح"
                : "Professional Commitment, a Clear Legal Approach"}
            </h2>

            {/* Quote */}
            <div className="relative mt-8 border-[#C5A46D]/60 py-2 ltr:border-l-2 ltr:pl-6 rtl:border-r-2 rtl:pr-6">
              <span className="absolute -top-6 font-serif text-7xl leading-none text-[#C5A46D]/20 ltr:-left-1 rtl:-right-1">
                “
              </span>
              <p className="relative text-base leading-9 text-white/75 md:text-lg">
                {isArabic
                  ? "نؤمن بأن القانون وسيلة لحماية الحقوق وتحقيق العدالة، وأن كل موكّل يستحق فهمًا دقيقًا لقضيته وحضورًا مهنيًا يوازي أهمية ما يواجهه."
                  : "We believe the law is a means to protect rights and achieve justice, and that every client deserves a precise understanding of their case and professional presence that matches what they face."}
              </p>
            </div>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-white/50 md:text-base">
              {isArabic
                ? "يقدّم المكتب خدمات قانونية متنوعة بمنهجية منظمة، تقوم على البحث الدقيق والتواصل المستمر مع الموكلين في كل مرحلة."
                : "The office provides a range of legal services through an organized methodology, built on careful research and continuous communication with clients at every stage."}
            </p>

            {/* Values */}
            <div className="mt-12 grid grid-cols-1 gap-x-10 border-t border-white/10 sm:grid-cols-2">
              {values.map((item) => (
                <div
                  key={item.id}
                  className="group flex gap-4 border-b border-white/10 py-6 transition-colors duration-300 hover:border-[#C5A46D]/50"
                >
                  <span className="font-serif text-sm text-[#C5A46D]/70">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="text-base font-semibold text-white transition-colors duration-300 group-hover:text-[#C5A46D]">
                      {isArabic ? item.titleAr : item.titleEn}
                    </h3>
                    <p className="mt-2 text-xs leading-7 text-white/45">
                      {isArabic ? item.descAr : item.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-3 bg-[#C5A46D] px-8 py-3.5 text-sm font-semibold text-[#0B1424] transition-all duration-300 hover:bg-white"
              >
                {isArabic ? "احجز استشارتك" : "Book a Consultation"}
                <span className="transition-transform duration-300 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                  {isArabic ? "←" : "→"}
                </span>
              </a>

              <span className="font-serif text-xs tracking-[0.2em] text-[#C5A46D]/70">
                LAW · KNOWLEDGE · JUSTICE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}