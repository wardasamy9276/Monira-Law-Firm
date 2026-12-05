"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Scale,
  Gavel,
  Shield,
  Building2,
  FileText,
  ScrollText,
  ClipboardCheck,
} from "lucide-react";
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
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- البيانات ---------- */
const services = [
  {
    id: "service-1",
    ar: {
      title: "الاستشارات القانونية",
      description:
        "تقديم استشارات قانونية متخصصة ودقيقة للأفراد والشركات مبنية على خبرة تشريعية وقانونية تمتد لـ 22 عامًا لضمان سلامة القرارات والخطوات القانونية.",
      points: [
        "دراسة الوقائع والمستندات",
        "بيان الموقف القانوني والخيارات المتاحة",
        "استشارات للأفراد والشركات",
      ],
    },
    en: {
      title: "Legal Consultations",
      description:
        "Specialized and precise legal counsel for individuals and corporations grounded in 22 years of legislative and legal expertise to safeguard decisions.",
      points: [
        "Review of facts and documents",
        "Clarifying your legal position and options",
        "Counsel for individuals and companies",
      ],
    },
    icon: Scale,
  },
  {
    id: "service-2",
    ar: {
      title: "القضايا الجنائية الكبرى",
      description:
        "دفاع جنائي متمرس وترافع احترافي في القضايا الجزائية الكبرى أمام مختلف درجات المحاكم، مع سجل حافل بالنجاحات في إمارة أبوظبي.",
      points: [
        "الدفاع أمام مختلف درجات المحاكم",
        "إعداد المذكرات والدفوع",
        "متابعة الإجراءات الجزائية",
      ],
    },
    en: {
      title: "Major Criminal Cases",
      description:
        "Seasoned criminal defense and courtroom advocacy in major penal cases across all court levels, backed by a proven track record in Abu Dhabi.",
      points: [
        "Defense before all court levels",
        "Preparing pleadings and defenses",
        "Following up on criminal procedures",
      ],
    },
    icon: Gavel,
  },
  {
    id: "service-3",
    ar: {
      title: "القضايا المدنية وقضايا الأسرة",
      description:
        "تمثيل قانوني شامل في المنازعات المدنية وقضايا الأسرة والأحوال الشخصية بأعلى درجات الخصوصية والحكمة القانونية لحماية الحقوق.",
      points: [
        "المنازعات المدنية",
        "قضايا الأسرة والأحوال الشخصية",
        "خصوصية تامة وحماية للحقوق",
      ],
    },
    en: {
      title: "Civil & Family Cases",
      description:
        "Comprehensive legal representation in civil disputes and family matters handled with utmost confidentiality, sensitivity, and legal precision.",
      points: [
        "Civil disputes",
        "Family and personal status matters",
        "Full confidentiality and protection of rights",
      ],
    },
    icon: Shield,
  },
  {
    id: "service-4",
    ar: {
      title: "قضايا الأموال والشركات",
      description:
        "إدارة والترافع في قضايا الأموال والمنازعات التجارية والشركات وحماية المصالح الاستثمارية والمؤسسية بأعلى مستويات الكفاءة.",
      points: [
        "قضايا الأموال",
        "المنازعات التجارية",
        "قضايا الشركات وحماية المصالح المؤسسية",
      ],
    },
    en: {
      title: "Financial & Corporate Cases",
      description:
        "Handling and litigating financial claims, commercial conflicts, and corporate disputes to protect institutional and investment interests.",
      points: [
        "Financial claims",
        "Commercial disputes",
        "Corporate cases and institutional interests",
      ],
    },
    icon: Building2,
  },
  {
    id: "service-5",
    ar: {
      title: "العقود التجارية والمدنية",
      description:
        "صياغة ومراجعة وتدقيق كافة العقود التجارية والمدنية والاتفاقيات بما يحفظ حقوق الأطراف ويمنع نشوء النزاعات المستقبلية.",
      points: [
        "صياغة العقود والاتفاقيات",
        "مراجعة وتدقيق العقود",
        "الوقاية من النزاعات المستقبلية",
      ],
    },
    en: {
      title: "Commercial & Civil Contracts",
      description:
        "Drafting, reviewing, and auditing all commercial and civil contracts and agreements to secure party rights and prevent future disputes.",
      points: [
        "Drafting contracts and agreements",
        "Reviewing and auditing contracts",
        "Preventing future disputes",
      ],
    },
    icon: FileText,
  },
  {
    id: "service-6",
    ar: {
      title: "طعون النقض والتمييز",
      description:
        "إعداد وصياغة صحف الطعون أمام محاكم النقض والتمييز برؤية قانونية معمّقة تتحدث بلسان محامي النقض منذ اللحظة الأولى لنظر القضية.",
      points: [
        "طعون النقض",
        "طعون التمييز",
        "إعداد وصياغة صحف الطعون",
      ],
    },
    en: {
      title: "Cassation & Appeal Challenges",
      description:
        "Drafting and arguing petitions before Cassation Courts with deep legal rigor, pleading with cassation-level precision from day one.",
      points: [
        "Cassation appeals",
        "Appeal challenges",
        "Drafting appeal petitions",
      ],
    },
    icon: ScrollText,
  },
  {
    id: "service-7",
    ar: {
      title: "تنفيذ الأحكام",
      description:
        "متابعة إجراءات تنفيذ الأحكام والسندات التنفيذية بكفاءة وسرعة لضمان استيفاء الحقوق المحكوم بها على أرض الواقع.",
      points: [
        "متابعة تنفيذ الأحكام",
        "السندات التنفيذية",
        "استيفاء الحقوق المحكوم بها",
      ],
    },
    en: {
      title: "Enforcement of Judgments",
      description:
        "Managing and following up on court judgment and writ enforcement procedures efficiently to ensure full recovery of adjudicated rights.",
      points: [
        "Following up on judgment enforcement",
        "Executive instruments",
        "Recovery of adjudicated rights",
      ],
    },
    icon: ClipboardCheck,
  },
];

export default function ServiceRows() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#050914] py-20 text-white sm:py-24 lg:py-32"
    >
      {/* إضاءة خلفية */}
      <div className="pointer-events-none absolute -top-10 start-0 h-[380px] w-[380px] rounded-full bg-[#E5BF78]/[0.07] blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 end-0 h-[340px] w-[340px] rounded-full bg-[#A98752]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-16">
        {/* الخط الرأسي الأوسط */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#E5BF78]/30 to-transparent lg:block" />

        <div className="space-y-24 sm:space-y-28 lg:space-y-36">
          {services.map((service, index) => {
            const content = isArabic ? service.ar : service.en;
            const Icon = service.icon;
            const flip = index % 2 === 1;

            return (
              <article
                key={service.id}
                id={service.id}
                className="relative scroll-mt-28"
              >
                {/* عقدة ذهبية على الخط الأوسط */}
                <span className="absolute left-1/2 top-1/2 z-10 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#E5BF78] bg-[#050914] shadow-[0_0_14px_rgba(229,191,120,0.6)] lg:block" />

                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-24">
                  {/* ===== اللوحة (الأيقونة + الرقم) ===== */}
                  <Reveal className={flip ? "lg:order-2" : "lg:order-1"}>
                    <div className="group relative mx-auto flex aspect-[5/4] w-full max-w-[440px] items-center justify-center overflow-hidden border border-[#E5BF78]/25 bg-gradient-to-br from-[#10192E] via-[#0A1224] to-[#070D1B]">
                      {/* زوايا ذهبية */}
                      <span className="absolute start-3 top-3 h-6 w-6 border-s border-t border-[#E5BF78]" />
                      <span className="absolute bottom-3 end-3 h-6 w-6 border-b border-e border-[#E5BF78]" />

                      {/* الرقم المفرّغ العملاق */}
                      <span
                        dir="ltr"
                        className="pointer-events-none absolute -bottom-6 end-2 select-none font-serif text-[150px] font-bold leading-none text-transparent sm:text-[190px]"
                        style={{ WebkitTextStroke: "1.5px rgba(229,191,120,0.22)" }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* هالة */}
                      <div className="absolute h-44 w-44 rounded-full bg-[#E5BF78]/15 blur-3xl transition-all duration-700 group-hover:scale-125" />

                      {/* الأيقونة داخل حلقتين */}
                      <div className="relative flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40">
                        <div className="absolute inset-0 animate-[spin_30s_linear_infinite] rounded-full border border-dashed border-[#E5BF78]/50" />
                        <div className="absolute inset-3 animate-[spin_20s_linear_infinite_reverse] rounded-full border border-[#E5BF78]/25" />
                        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#E5BF78]/60 bg-[#070D1B] text-[#E5BF78] transition-all duration-500 group-hover:bg-[#E5BF78] group-hover:text-[#070D1B] sm:h-24 sm:w-24">
                          <Icon className="h-9 w-9 sm:h-10 sm:w-10" strokeWidth={1.5} />
                        </div>
                      </div>
                    </div>
                  </Reveal>

                  {/* ===== النص ===== */}
                  <div
                    className={`text-start ${flip ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <Reveal delay={100}>
                      <div className="mb-4 flex items-center gap-3">
                        <span className="h-px w-10 bg-[#E5BF78]" />
                        <span className="text-xs font-semibold tracking-[3px] text-[#E5BF78]">
                          {isArabic
                            ? `الخدمة ${String(index + 1).padStart(2, "0")}`
                            : `SERVICE ${String(index + 1).padStart(2, "0")}`}
                        </span>
                      </div>

                      <h2 className="font-serif text-2xl leading-[1.45] text-white sm:text-3xl lg:text-4xl">
                        {content.title}
                      </h2>

                      <p className="mt-5 max-w-xl text-sm leading-[2] text-white/65 sm:text-base">
                        {content.description}
                      </p>
                    </Reveal>

                    <ul className="mt-6 space-y-3">
                      {content.points.map((point, i) => (
                        <li key={point}>
                          <Reveal delay={220 + i * 100}>
                            <div className="group/item flex items-start gap-3">
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E5BF78] transition-transform duration-300 group-hover/item:scale-150" />
                              <span className="text-sm leading-[1.9] text-white/80 transition-colors duration-300 group-hover/item:text-white sm:text-base">
                                {point}
                              </span>
                            </div>
                          </Reveal>
                        </li>
                      ))}
                    </ul>

                    <Reveal delay={560}>
                      <Link
                        href="/contact"
                        className="group/cta mt-8 inline-flex items-center gap-2 border-b border-[#E5BF78]/50 pb-1 text-sm font-semibold text-[#E5BF78] transition-all duration-300 hover:gap-3 hover:border-[#E5BF78] hover:text-white"
                      >
                        <span>
                          {isArabic ? "اطلبي هذه الخدمة" : "Request this service"}
                        </span>
                        <span>{isArabic ? "←" : "→"}</span>
                      </Link>
                    </Reveal>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* فاصل ذهبي سفلي */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
    </section>
  );
}