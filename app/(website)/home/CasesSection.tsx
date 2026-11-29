
"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

interface FaqItem {
  id: string;
  ar: {
    question: string;
    answer: string;
  };
  en: {
    question: string;
    answer: string;
  };
}

const faqs: FaqItem[] = [
  {
    id: "faq-1",
    ar: {
      question: "كيف يتم ضمان سرية معلومات وملفات الموكلين منذ أول تواصل؟",
      answer:
        "تُعامل جميع الاستشارات والمستندات والوقائع التي يشاركها الموكل بسرية مهنية تامة، ولا يتم الإفصاح عنها لأي جهة خارج نطاق التفويض القانوني.",
    },
    en: {
      question: "How is client confidentiality protected from the first inquiry?",
      answer:
        "Every consultation, document, and factual detail shared with the firm is treated with strict professional confidentiality and is never disclosed without proper legal authorization.",
    },
  },
  {
    id: "faq-2",
    ar: {
      question: "هل يمكن حجز استشارة قانونية أو متابعة ملف عن بُعد؟",
      answer:
        "نعم، يوفر المكتب استشارات قانونية حضورية وعن بُعد، بالإضافة إلى متابعة الملفات ومراجعة المستندات وفقًا لطبيعة كل حالة واحتياجات الموكل.",
    },
    en: {
      question: "Can consultations and case follow-ups be handled remotely?",
      answer:
        "Yes. The firm offers in-person and remote consultations, as well as case follow-ups and document reviews according to each client's needs.",
    },
  },
  {
    id: "faq-3",
    ar: {
      question: "متى يتم تحديد الأتعاب وخطة العمل القانونية؟",
      answer:
        "يتم تحديد الأتعاب وخطة العمل بعد مراجعة طبيعة الموضوع والمستندات الأساسية، مع توضيح الإجراءات المتوقعة والتكاليف بشفافية قبل بدء العمل.",
    },
    en: {
      question: "When are legal fees and the action plan determined?",
      answer:
        "Legal fees and the action plan are determined after reviewing the matter and its essential documents, with all expected procedures and costs explained transparently.",
    },
  },
  {
    id: "faq-4",
    ar: {
      question: "هل يقدم المكتب خدماته للشركات والأفراد على حد سواء؟",
      answer:
        "نعم، يقدم المكتب خدماته للأفراد والشركات والمؤسسات، بما يشمل القضايا المدنية والتجارية وصياغة العقود والمنازعات والاستشارات القانونية.",
    },
    en: {
      question: "Does the firm serve both businesses and individuals?",
      answer:
        "Yes. The firm serves individuals, companies, and institutions through civil and commercial legal services, contract drafting, dispute resolution, and consultations.",
    },
  },
  {
    id: "faq-5",
    ar: {
      question: "ما المستندات المطلوبة قبل حجز الاستشارة القانونية؟",
      answer:
        "يُفضل تجهيز العقود والمراسلات والمستندات المتعلقة بالموضوع، مع ملخص واضح للوقائع، حتى يتمكن المكتب من فهم الحالة وتقييمها بصورة أفضل.",
    },
    en: {
      question: "What documents should I prepare before a legal consultation?",
      answer:
        "It is recommended to prepare relevant contracts, correspondence, supporting documents, and a brief summary of the facts to help the firm assess your matter.",
    },
  },
  {
    id: "faq-6",
    ar: {
      question: "هل يتولى المكتب تمثيل الموكلين أمام المحاكم والجهات المختصة؟",
      answer:
        "نعم، يقدم المكتب خدمات التمثيل القانوني والترافع ومتابعة الإجراءات أمام المحاكم والجهات المختصة، وفقًا لطبيعة القضية والتوكيل القانوني.",
    },
    en: {
      question: "Does the firm represent clients before courts and authorities?",
      answer:
        "Yes. The firm provides legal representation, litigation, and procedural follow-up before courts and relevant authorities, subject to the nature of the case and legal authorization.",
    },
  },
  {
    id: "faq-7",
    ar: {
      question: "هل يمكن مراجعة العقود وصياغتها قبل التوقيع؟",
      answer:
        "نعم، يقدم المكتب خدمات مراجعة وصياغة العقود والاتفاقيات، بهدف توضيح الالتزامات والحقوق وتقليل المخاطر القانونية المحتملة قبل التوقيع.",
    },
    en: {
      question: "Can contracts be reviewed and drafted before signing?",
      answer:
        "Yes. The firm reviews and drafts contracts and agreements to clarify obligations and rights and help reduce potential legal risks before signing.",
    },
  },
  {
    id: "faq-8",
    ar: {
      question: "كيف يمكنني البدء في الحصول على خدمة قانونية؟",
      answer:
        "يمكنك التواصل مع المكتب من خلال صفحة الاتصال أو بيانات التواصل المتاحة بالموقع، وتوضيح طبيعة طلبك ليتم تحديد الخطوة المناسبة.",
    },
    en: {
      question: "How can I get started with a legal service?",
      answer:
        "You can contact the firm through the contact page or the available contact details on the website and explain your needs to determine the appropriate next step.",
    },
  },
];

export default function LegalFaqIndex() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq-index"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#050914] py-20 sm:py-24 lg:py-28 text-white"
    >
      {/* الإضاءة الخلفية */}
      <div className="pointer-events-none absolute -bottom-24 start-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#E5BF78]/10 blur-[145px]" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16">

        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">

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

            <p className="mt-4 max-w-xl text-sm leading-8 text-white/55 sm:text-base">
              {isArabic
                ? "كل ما تحتاج إلى معرفته حول خدماتنا وإجراءاتنا القانونية."
                : "Everything you need to know about our legal services and procedures."}
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 self-start text-sm font-bold text-[#E5BF78] transition-all duration-300 hover:gap-3 md:self-auto"
          >
            <span>
              {isArabic
                ? "لديك سؤال خاص؟ احجز استشارة"
                : "Have a specific question? Book a consultation"}
            </span>
            <span>{isArabic ? "←" : "→"}</span>
          </Link>
        </div>

        {/* FAQ Accordion */}
        <div className="divide-y divide-white/10 border-b border-white/10">
          {faqs.map((item, idx) => {
            const content = isArabic ? item.ar : item.en;
            const isOpen = openIndex === idx;

            return (
              <div
                key={item.id}
                className="group py-6 sm:py-7"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 text-start cursor-pointer"
                >
                  <div className="flex items-start gap-4 sm:items-center sm:gap-6">

                    {/* Number */}
                    <span
                      className={`shrink-0 font-mono text-sm font-extrabold transition-colors duration-300 sm:text-base ${
                        isOpen
                          ? "text-[#E5BF78]"
                          : "text-[#A98752]/75 group-hover:text-[#E5BF78]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    {/* Question */}
                    <span
                      className={`text-base font-bold leading-[1.8] transition-colors duration-300 sm:text-lg lg:text-xl ${
                        isOpen
                          ? "text-[#E5BF78]"
                          : "text-white group-hover:text-[#F2D28C]"
                      }`}
                    >
                      {content.question}
                    </span>
                  </div>

                  {/* Toggle Icon */}
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xl transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-[#E5BF78] bg-[#E5BF78] text-[#070D1B]"
                        : "border-white/20 text-[#E5BF78] group-hover:border-[#E5BF78]"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 pt-4"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[900px] ps-9 text-sm leading-[2] text-white/65 sm:ps-12 sm:text-base">
                      {content.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="mt-9 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="max-w-xl text-xs leading-7 text-white/40 sm:text-sm">
            {isArabic
              ? "تختلف الإجراءات القانونية وفقًا لطبيعة كل حالة وظروفها."
              : "Legal procedures may vary depending on the circumstances of each case."}
          </p>

          <Link
            href="/contact"
            className="border-b border-[#E5BF78]/50 pb-1 text-sm font-bold text-[#E5BF78] transition-colors hover:border-[#E5BF78] hover:text-white"
          >
            {isArabic ? "تواصل مع المكتب" : "Contact the Firm"}
          </Link>
        </div>

      </div>
    </section>
  );
}
