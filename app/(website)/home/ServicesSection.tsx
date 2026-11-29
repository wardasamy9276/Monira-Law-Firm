"use client";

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

const services = [
  {
    number: "01",
    ar: {
      title: "الاستشارات القانونية",
      description:
        "تقديم استشارات قانونية متخصصة ودقيقة للأفراد والشركات مبنية على خبرة تشريعية وقانونية تمتد لـ 22 عامًا لضمان سلامة القرارات والخطوات القانونية.",
    },
    en: {
      title: "Legal Consultations",
      description:
        "Specialized and precise legal counsel for individuals and corporations grounded in 22 years of legislative and legal expertise to safeguard decisions.",
    },
    icon: <Scale className="h-7 w-7" strokeWidth={1.6} />,
  },
  {
    number: "02",
    ar: {
      title: "القضايا الجنائية الكبرى",
      description:
        "دفاع جنائي متمرس وترافع احترافي في القضايا الجزائية الكبرى أمام مختلف درجات المحاكم، مع سجل حافل بالنجاحات في إمارة أبوظبي.",
    },
    en: {
      title: "Major Criminal Cases",
      description:
        "Seasoned criminal defense and courtroom advocacy in major penal cases across all court levels, backed by a proven track record in Abu Dhabi.",
    },
    icon: <Gavel className="h-7 w-7" strokeWidth={1.6} />,
  },
  {
    number: "03",
    ar: {
      title: "القضايا المدنية وقضايا الأسرة",
      description:
        "تمثيل قانوني شامل في المنازعات المدنية وقضايا الأسرة والأحوال الشخصية بأعلى درجات الخصوصية والحكمة القانونية لحماية الحقوق.",
    },
    en: {
      title: "Civil & Family Cases",
      description:
        "Comprehensive legal representation in civil disputes and family matters handled with utmost confidentiality, sensitivity, and legal precision.",
    },
    icon: <Shield className="h-7 w-7" strokeWidth={1.6} />,
  },
  {
    number: "04",
    ar: {
      title: "قضايا الأموال والشركات",
      description:
        "إدارة والترافع في قضايا الأموال والمنازعات التجارية والشركات وحماية المصالح الاستثمارية والمؤسسية بأعلى مستويات الكفاءة.",
    },
    en: {
      title: "Financial & Corporate Disputes",
      description:
        "Handling and litigating financial claims, commercial conflicts, and corporate disputes to protect institutional and investment interests.",
    },
    icon: <Building2 className="h-7 w-7" strokeWidth={1.6} />,
  },
  {
    number: "05",
    ar: {
      title: "العقود التجارية والمدنية",
      description:
        "صياغة ومراجعة وتدقيق كافة العقود التجارية والمدنية والاتفاقيات بما يحفظ حقوق الأطراف ويمنع نشوء النزاعات المستقبلية.",
    },
    en: {
      title: "Commercial & Civil Contracts",
      description:
        "Drafting, reviewing, and auditing all commercial and civil contracts and agreements to secure party rights and prevent future disputes.",
    },
    icon: <FileText className="h-7 w-7" strokeWidth={1.6} />,
  },
  {
    number: "06",
    ar: {
      title: "طعون النقض والتمييز",
      description:
        "إعداد وصياغة صحف الطعون أمام محاكم النقض والتمييز برؤية قانونية معمّقة تتحدث بلسان محامي النقض منذ اللحظة الأولى لنظر القضية.",
    },
    en: {
      title: "Cassation & Appeal Petitions",
      description:
        "Drafting and arguing petitions before Cassation Courts with deep legal rigor, pleading with cassation-level precision from day one.",
    },
    icon: <ScrollText className="h-7 w-7" strokeWidth={1.6} />,
  },
  // {
  //   number: "07",
  //   ar: {
  //     title: "تنفيذ الأحكام",
  //     description:
  //       "متابعة إجراءات تنفيذ الأحكام والسندات التنفيذية بكفاءة وسرعة لضمان استيفاء الحقوق المحكوم بها على أرض الواقع.",
  //   },
  //   en: {
  //     title: "Judgment Enforcement",
  //     description:
  //       "Managing and following up on court judgment and writ enforcement procedures efficiently to ensure full recovery of adjudicated rights.",
  //   },
  //   icon: <ClipboardCheck className="h-7 w-7" strokeWidth={1.6} />,
  // },
];

export default function ServicesSection() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  return (
    <section
      id="services"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#070D1B] py-20 sm:py-24 lg:py-28 text-white"
    >
      {/* إضاءة خلفية خفيفة */}
      <div className="pointer-events-none absolute top-0 end-0 h-[360px] w-[360px] rounded-full bg-[#E5BF78]/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 start-0 h-[320px] w-[320px] rounded-full bg-[#A98752]/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* رأس السيكشن */}
        <div className="mx-auto mb-14 max-w-[820px] text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#E5BF78]" />
            <span className="text-xs font-semibold tracking-[2px] text-[#E5BF78] sm:text-sm">
              {isArabic ? "مجالات الممارسة والخدمات" : "PRACTICE AREAS & SERVICES"}
            </span>
            <span className="h-[2px] w-10 bg-gradient-to-l from-transparent to-[#E5BF78]" />
          </div>

          <h2 className="mb-5 text-3xl font-extrabold leading-[1.32] text-white sm:text-4xl lg:text-5xl">
            {isArabic ? (
              <>
                الخدمات القانونية لمكتب{" "}
                <span className="text-[#E5BF78]">المحامية منيرة عبد الله سبت</span>
              </>
            ) : (
              <>
                Legal Services of{" "}
                <span className="text-[#E5BF78]">Monira Abdullah Sabt Law Firm</span>
              </>
            )}
          </h2>

          <p className="text-base leading-[1.85] text-white/80 sm:text-lg">
            {isArabic
              ? "نقدم منظومة متكاملة من الخدمات القانونية والترافع أمام مختلف درجات التقاضي في إمارة أبوظبي ودولة الإمارات وفق أعلى معايير الدقة والمهنية."
              : "We deliver a comprehensive range of legal services and courtroom advocacy across Abu Dhabi and the UAE with the highest standards of precision and professionalism."}
          </p>
        </div>

        {/* شبكة بطاقات الخدمات */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service, index) => {
            const content = isArabic ? service.ar : service.en;

            return (
              // الإطار الخارجي: خلفية خافتة تمثل الحد الثابت + الخط الذهبي الدوّار فوقه
              <div
                key={service.number}
                className="group relative flex overflow-hidden rounded-2xl bg-[#A98752]/25 p-[1.5px] transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
              >
                {/* الخط الذهبي الرفيع الدائر حول الكارت (لا يتوقف أبدًا) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-full animate-[spin_7s_linear_infinite]"
                  style={{
                    animationDelay: `-${index * 1.4}s`,
                    background:
                      "conic-gradient(from 0deg, transparent 0%, transparent 72%, #A98752 86%, #F2D28C 96%, #FFF0C2 100%)",
                  }}
                />

                {/* محتوى الكارت */}
                <div className="relative flex flex-1 flex-col justify-between rounded-[calc(1rem-1.5px)] bg-[#0B1425] p-7 sm:p-8">
                  <div>
                    {/* الأيقونة والرقم */}
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#E5BF78]/35 bg-[#E5BF78]/10 text-[#E5BF78] transition-all duration-300 group-hover:bg-[#E5BF78] group-hover:text-[#070D1B]">
                        {service.icon}
                      </div>

                      <span className="text-2xl font-extrabold tracking-wider text-white/15 transition-colors duration-300 group-hover:text-[#E5BF78]/45">
                        {service.number}
                      </span>
                    </div>

                    {/* العنوان والوصف */}
                    <h3 className="mb-3 text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#E5BF78] sm:text-2xl">
                      {content.title}
                    </h3>

                    <p className="mb-7 text-sm leading-[1.85] text-white/75 sm:text-base">
                      {content.description}
                    </p>
                  </div>

                  {/* رابط التفاصيل */}
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#E5BF78] transition-all duration-300 group-hover:gap-3.5"
                  >
                    <span>{isArabic ? "تفاصيل الخدمة" : "Service Details"}</span>
                    <span className="text-base">{isArabic ? "←" : "→"}</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* زر عرض جميع الخدمات: بسيط وعلى قد الكلمة */}
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full border border-[#E5BF78]/60 px-5 py-2 text-sm font-semibold text-[#E5BF78] transition-all duration-300 hover:border-[#E5BF78] hover:bg-[#E5BF78] hover:text-[#070D1B]"
          >
            <span>
              {isArabic
                ? "استعراض كافة الخدمات"
                : "View All Services"}
            </span>
            <span
              className={`text-base leading-none transition-transform duration-300 ${
                isArabic
                  ? "group-hover:-translate-x-1"
                  : "group-hover:translate-x-1"
              }`}
            >
              {isArabic ? "←" : "→"}
            </span>
          </Link>
        </div>
      </div>

      {/* فاصل ذهبي سفلي */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
    </section>
  );
}