"use client";

import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

const services = [
  {
    number: "01",
    ar: {
      title: "الترافع والتمثيل القضائي",
      description:
        "تمثيل قانوني احترافي أمام جميع المحاكم والجهات القضائية بمختلف درجاتها، مع إعداد المذكرات والدفوع القانونية بدقة عالية.",
    },
    en: {
      title: "Litigation & Court Representation",
      description:
        "Professional legal representation before all courts and judicial bodies, supported by meticulously drafted legal briefs and defenses.",
    },
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m14 13-7.5 7.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L11 10" />
        <path d="m16 16 6-6" />
        <path d="m8 8 6-6" />
        <path d="m9 7 8 8" />
        <path d="m21 11-8-8" />
      </svg>
    ),
  },
  {
    number: "02",
    ar: {
      title: "الاستشارات القانونية المتخصصة",
      description:
        "تقديم استشارات قانونية مكتوبة وشفهية مبنية على دراسة متعمقة للأنظمة والتشريعات لمساعدة الأفراد والشركات في اتخاذ قرارات آمنة.",
    },
    en: {
      title: "Specialized Legal Consultancy",
      description:
        "Comprehensive written and oral legal opinions grounded in deep legislative analysis to guide individuals and businesses safely.",
    },
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3v18" />
        <path d="m19 8 3 8a5 5 0 0 1-6 0zV7" />
        <path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" />
        <path d="m5 8 3 8a5 5 0 0 1-6 0zV7" />
        <path d="M7 21h10" />
      </svg>
    ),
  },
  {
    number: "03",
    ar: {
      title: "صياغة ومراجعة العقود",
      description:
        "إعداد وصياغة ومراجعة كافة أنواع العقود التجارية والمدنية وعقود الشراكة والاستثمار بما يضمن حماية كاملة لحقوق جميع الأطراف.",
    },
    en: {
      title: "Contract Drafting & Review",
      description:
        "Drafting and reviewing commercial, civil, partnership, and investment agreements to safeguard your rights and prevent future disputes.",
    },
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
      </svg>
    ),
  },
  {
    number: "04",
    ar: {
      title: "قانون الشركات والأعمال",
      description:
        "تأسيس الشركات، حوكمة الأعمال، صياغة اللوائح الداخلية، ومتابعة كافة الإجراءات القانونية والتنظيمية للمؤسسات.",
    },
    en: {
      title: "Corporate & Business Law",
      description:
        "Company formation, corporate governance, internal regulations, and ongoing legal compliance for enterprises and startups.",
    },
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01" />
        <path d="M16 6h.01" />
        <path d="M12 6h.01" />
        <path d="M12 10h.01" />
        <path d="M12 14h.01" />
        <path d="M16 10h.01" />
        <path d="M16 14h.01" />
        <path d="M8 10h.01" />
        <path d="M8 14h.01" />
      </svg>
    ),
  },
  {
    number: "05",
    ar: {
      title: "قضايا الأحوال الشخصية والتركات",
      description:
        "التعامل بسرية تامة وحكمة قانونية مع قضايا الأسرة والوصايا وتصفية التركات وقسمة الأموال وفق الأنظمة المعتمدة.",
    },
    en: {
      title: "Family Law & Estate Settlement",
      description:
        "Handling family matters, wills, and estate distribution with utmost discretion, sensitivity, and strict legal precision.",
    },
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    number: "06",
    ar: {
      title: "التحكيم وتسوية النزاعات",
      description:
        "إدارة المفاوضات والوساطة والتحكيم التجاري والمدني للوصول إلى تسويات عادلة وسريعة تحفظ الوقت والموارد.",
    },
    en: {
      title: "Arbitration & Dispute Resolution",
      description:
        "Leading negotiations, mediation, and commercial arbitration to achieve fair, timely settlements while preserving business relationships.",
    },
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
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
        <div className="mx-auto mb-14 max-w-[780px] text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#E5BF78]" />
            <span className="text-xs font-semibold tracking-[2px] text-[#E5BF78] sm:text-sm">
              {isArabic ? "مجالات الممارسة" : "PRACTICE AREAS"}
            </span>
            <span className="h-[2px] w-10 bg-gradient-to-l from-transparent to-[#E5BF78]" />
          </div>

          <h2 className="mb-5 text-3xl font-extrabold leading-[1.32] text-white sm:text-4xl lg:text-5xl">
            {isArabic ? (
              <>
                خدماتنا <span className="text-[#E5BF78]">القانونية المتخصصة</span>
              </>
            ) : (
              <>
                Our Specialized <span className="text-[#E5BF78]">Legal Services</span>
              </>
            )}
          </h2>

          <p className="text-base leading-[1.85] text-white/80 sm:text-lg">
            {isArabic
              ? "نقدم منظومة متكاملة من الخدمات القانونية المصممة بعناية لتلبية احتياجات عملائنا وحماية حقوقهم في مختلف القطاعات."
              : "We offer an integrated suite of legal services carefully tailored to meet our clients' needs and safeguard their rights across diverse sectors."}
          </p>
        </div>

        {/* شبكة بطاقات الخدمات */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service) => {
            const content = isArabic ? service.ar : service.en;

            return (
              <div
                key={service.number}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#A98752]/30 bg-[#0B1425]/85 p-7 sm:p-8 transition-all duration-400 hover:-translate-y-1.5 hover:border-[#E5BF78]/75 hover:shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
              >
                {/* خط ذهبي علوي يظهر عند الـ hover */}
                <span className="absolute top-0 start-0 h-[2px] w-0 bg-gradient-to-r from-[#A98752] via-[#F2D28C] to-[#E5BF78] transition-all duration-500 group-hover:w-full" />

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
                  <span className="text-base">
                    {isArabic ? "←" : "→"}
                  </span>
                </Link>
              </div>
            );
          })}
        </div>

        {/* زر عرض جميع الخدمات */}
        <div className="mt-14 text-center">
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 rounded-xl border border-[#E5BF78] bg-[#E5BF78] px-8 py-4 text-sm font-bold text-[#070D1B] shadow-[0_8px_25px_rgba(229,191,120,0.22)] transition-all duration-300 hover:bg-transparent hover:text-[#E5BF78] sm:text-base"
          >
            <span>
              {isArabic ? "استعراض كافة الخدمات القانونية" : "View All Legal Services"}
            </span>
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
        </div>
      </div>

      {/* فاصل ذهبي سفلي */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
    </section>
  );
}