"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Typewriter from "typewriter-effect";
import { useLanguage } from "@/app/context/LanguageContext";

const slides = [
  {
    image: "/assets/img/image.png",
    ar: {
      label: "التعريف والخبرة التشريعية والقانونية • 22 عامًا",
      title: "حاصلة على بكالوريوس القانون",
      highlight: "القانون",
      description:
        "أنا المحامية منيرة عبد الله سبت الحمادي؛ أمتلك خبرة تمتد لاثنين وعشرين عامًا من العمل في جهات حكومية تشريعية وقانونية، وأقود مؤسسة قانونية مرموقة في إمارة أبوظبي ذات بصمة مؤثرة في المجتمع والأعمال.",
    },
    en: {
      label: "LEGISLATIVE & LEGAL EXPERTISE • 22 YEARS",
      title: "Holder of a Bachelor of Laws",
      highlight: "Laws",
      description:
        "I am Lawyer Monira Abdullah Sabt Al Hammadi, bringing 22 years of experience across legislative and legal government entities, leading a reputable legal firm in Abu Dhabi with a strong impact in business and civil society.",
    },
  },
  {
    image: "/assets/imge/Gemini_Generated_Image_io9feeio9feeio9f.jpg",
    ar: {
      label: "الترافع وقضايا النقض والتمييز",
      title: "أترافع بلسان محامي النقض",
      highlight: "النقض",
      description:
        "مترافعة متمرسة أتحدث بلسان محامي النقض منذ اللحظة الأولى لنظر القضية، مع سجل حافل من النجاحات في القضايا الجزائية الكبرى، وقضايا الأموال والشركات، والمدنية والأسرة، وطعون النقض والتمييز وتنفيذ الأحكام.",
    },
    en: {
      label: "PLEADING & CASSATION APPEALS",
      title: "Pleading With Cassation Precision",
      highlight: "Cassation",
      description:
        "An accomplished litigator pleading with the rigor of a cassation lawyer from day one, with proven success in major criminal cases, financial and corporate disputes, civil and family matters, appeals, and enforcement.",
    },
  },
  {
    image: "/assets/img/image.png",
    ar: {
      label: "القيادة والريادة والمشاركات الدولية",
      title: "جائزة الإمارات للريادة في سوق العمل",
      highlight: "الريادة",
      description:
        "شخصية قيادية عملية حائزة على جائزة الإمارات للريادة في سوق العمل، شاركت في القمة العالمية لرئيسات البرلمانات وقمة البرلمانات الإسلامية، وصقلت مسيرتي ببرامج استشراف المستقبل، الابتكار الحكومي، والتخطيط الفعال.",
    },
    en: {
      label: "LEADERSHIP, EXCELLENCE & GLOBAL FORUMS",
      title: "Emirates Labor Market Pioneer Award",
      highlight: "Pioneer",
      description:
        "A practical leader honored with the Emirates Labor Market Pioneer Award, participant in global and Islamic parliamentary summits, and trained in foresight, government innovation, effective planning, and communication.",
    },
  },
  {
    image: "/assets/imge/image.png",
    ar: {
      label: "الاستشارات والعقود والعمل المؤسسي",
      title: "حلول قانونية متكاملة وموثوقة",
      highlight: "متكاملة",
      description:
        "أقدم الاستشارات القانونية وصياغة العقود التجارية والمدنية بروح العمل الجماعي والإيجابية، عبر مؤتمرات وبرامج تدريبية ولقاءات ميدانية تضع الخبرة والنزاهة في خدمة حماية حقوق موكلينا.",
    },
    en: {
      label: "CONSULTANCY, CONTRACTS & INSTITUTIONAL WORK",
      title: "Comprehensive Legal Solutions",
      highlight: "Comprehensive",
      description:
        "I deliver legal consultancy and commercial and civil contracts through teamwork, positivity, conferences, and training programs, putting seasoned expertise and integrity at the service of protecting clients' rights.",
    },
  },
];

function formatHighlightedTitle(title: string, highlight: string) {
  if (!highlight || !title.includes(highlight)) {
    return title;
  }

  return title.replace(
    highlight,
    `<span class="mx-1 inline-block text-[#E5BF78] underline decoration-[#E5BF78]/50 decoration-2 underline-offset-8 sm:mx-2">${highlight}</span>`
  );
}

// نفس كلاسات العنوان المتحرك والعنوان "الشبحي" الذي يحجز المساحة
const animatedTitleClasses =
  "col-start-1 row-start-1 text-xl font-extrabold leading-[1.4] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-3xl md:text-4xl lg:text-[52px]";

export default function Hero() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  // حالة أنيميشن البداية عند فتح الموقع أو عمل Refresh
  const [showIntro, setShowIntro] = useState(true);
  const [introStage, setIntroStage] = useState<"enter" | "exit">("enter");

  const [activeSlide, setActiveSlide] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setShowIntro(true);
    setIntroStage("enter");

    const exitTimer = setTimeout(() => {
      setIntroStage("exit");
    }, 2300);

    const hideTimer = setTimeout(() => {
      setShowIntro(false);
    }, 3050);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const dismissIntroEarly = () => {
    setIntroStage("exit");
    setTimeout(() => {
      setShowIntro(false);
    }, 450);
  };

  const changeSlide = (nextIndex: number) => {
    if (nextIndex === activeSlide || isLeaving) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setIsLeaving(true);
    timeoutRef.current = setTimeout(() => {
      setActiveSlide(nextIndex);
      setIsLeaving(false);
    }, 550);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const next = (activeSlide + 1) % slides.length;
      changeSlide(next);
    }, 7000);

    return () => clearInterval(interval);
  }, [activeSlide, isLeaving]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const currentSlide = slides[activeSlide];
  const content = isArabic ? currentSlide.ar : currentSlide.en;

  const titleStrings = [
    formatHighlightedTitle(content.title, content.highlight),
  ];

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative min-h-[640px] w-full overflow-hidden bg-[#050914] sm:min-h-[760px] lg:h-[92vh] lg:max-h-[1050px]"
    >
      {/* شاشة الافتتاح المتحركة عند فتح الموقع أو عمل Refresh */}
      {showIntro && (
        <div
          onClick={dismissIntroEarly}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") dismissIntroEarly();
          }}
          aria-label={isArabic ? "تخطي المقدمة" : "Skip intro"}
          className={`fixed inset-0 z-[999] flex cursor-pointer items-center justify-center overflow-hidden bg-[#050914] transition-all duration-700 ease-in-out ${
            introStage === "exit"
              ? "opacity-0 scale-105 pointer-events-none"
              : "opacity-100 scale-100"
          }`}
        >
          {/* هالة ذهبية متحركة في الخلفية */}
          <div
            className={`absolute h-[320px] w-[320px] rounded-full bg-[#E5BF78]/15 blur-[110px] transition-all duration-1000 sm:h-[420px] sm:w-[420px] sm:blur-[130px] ${
              introStage === "enter"
                ? "scale-110 opacity-100"
                : "scale-75 opacity-0"
            }`}
          />

          {/* خطان ذهبيان علوي وسفلي */}
          <div
            className={`absolute top-0 left-0 h-[3px] bg-gradient-to-r from-transparent via-[#E5BF78] to-transparent transition-all duration-1000 ${
              introStage === "enter" ? "w-full opacity-80" : "w-0 opacity-0"
            }`}
          />
          <div
            className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-transparent via-[#E5BF78] to-transparent transition-all duration-1000 ${
              introStage === "enter" ? "w-full opacity-80" : "w-0 opacity-0"
            }`}
          />

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            {/* إطار صورة المحامية المتحرك */}
            <div
              className={`relative mb-6 h-32 w-32 rounded-full bg-gradient-to-tr from-[#9e762c] via-[#E5BF78] to-[#fff0c2] p-[3px] shadow-[0_0_55px_rgba(229,191,120,0.35)] transition-all duration-1000 ease-out sm:mb-7 sm:h-52 sm:w-52 md:h-60 md:w-60 ${
                introStage === "enter"
                  ? "opacity-100 scale-100 translate-y-0 rotate-0"
                  : "opacity-0 scale-90 -translate-y-6"
              }`}
            >
              {/* حلقة خارجية تدور ببطء */}
              <div className="absolute -inset-3 rounded-full border border-dashed border-[#E5BF78]/45 animate-[spin_18s_linear_infinite]" />

              <div className="relative h-full w-full overflow-hidden rounded-full bg-[#0A1224]">
                <Image
                  src="/assets/img/Untitled1.jpg"
                  alt={isArabic ? "المستشارة منيرة" : "Counselor Monira"}
                  fill
                  priority
                  sizes="260px"
                  className="object-cover object-top transition-transform duration-[2200ms] ease-out scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/55 via-transparent to-transparent" />
              </div>
            </div>

            {/* اسم المكتب / العنوان الافتتاحي */}
            <div
              className={`transition-all duration-700 delay-200 ${
                introStage === "enter"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              <p className="mb-2 text-[11px] font-semibold tracking-[3px] text-[#E5BF78] sm:text-sm">
                {isArabic ? "أهلاً بكم في" : "WELCOME TO"}
              </p>
              <h2 className="text-lg font-extrabold leading-snug text-white sm:text-4xl md:text-5xl">
                {isArabic
                  ? "مكتب الأستاذة المحامية منيرة عبد الله سبت الحمادي"
                  : "Monira Abdullah Sabt Al Hammadi Law Firm"}
              </h2>
            </div>

            {/* خط ذهبي يتمدد أسفل الاسم */}
            <div
              className={`my-4 h-[2px] bg-[#E5BF78] transition-all duration-1000 delay-300 ${
                introStage === "enter"
                  ? "w-28 sm:w-48 opacity-100"
                  : "w-0 opacity-0"
              }`}
            />

            <p
              className={`text-xs text-white/75 transition-all duration-700 delay-300 sm:text-base ${
                introStage === "enter"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              {isArabic
                ? "خبرة قانونية • نزاهة • دفاع راسخ عن الحقوق"
                : "Legal Expertise • Integrity • Firm Defense of Rights"}
            </p>
          </div>
        </div>
      )}

      {/* Background Images with Smooth Zoom & Fade */}
      {slides.map((slide, index) => (
        <div
          key={`${slide.image}-${index}`}
          className={`absolute inset-0 transition-all duration-[1500ms] ease-out ${
            activeSlide === index
              ? "opacity-100 scale-105 z-0"
              : "opacity-0 scale-100 -z-10"
          }`}
        >
          <Image
            src={slide.image}
            alt={isArabic ? slide.ar.title : slide.en.title}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      {/* طبقات تظليل قوية ومتوازنة لحماية النص فوق الصور البيضاء أو الفاتحة */}
      <div className="absolute inset-0 z-[1] bg-[#050914]/65" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-[#050914]/85 via-[#070D1B]/70 to-[#050914]/90" />
      <div
        className="absolute inset-0 z-[3]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(5,9,20,0.72) 0%, rgba(5,9,20,0.35) 65%, rgba(5,9,20,0.8) 100%)",
        }}
      />

      {/* Centered Content */}
      <div className="relative z-[4] flex min-h-[inherit] items-center justify-center py-24 text-center sm:py-28 lg:h-full">
        <div className="mx-auto w-full max-w-[1150px] px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col items-center">
            {/* ===== اسم المحامية: عنوان ثابت لا يتحرك أبدًا ===== */}
            <div className="mb-5 flex flex-col items-center sm:mb-6">
              <h1 className="text-lg font-extrabold leading-snug text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] sm:text-2xl md:text-3xl lg:text-[40px]">
                {isArabic ? (
                  <>
                    مكتب الأستاذة المحامية{" "}
                    <span className="text-[#E5BF78]">منيرة عبد الله سبت</span>
                  </>
                ) : (
                  <>
                    Advocate{" "}
                    <span className="text-[#E5BF78]">
                      Monira Abdullah Sabt Al Hammadi
                    </span>
                  </>
                )}
              </h1>
            </div>

            {/* Label: كل السلايدات متراصة في نفس المكان لحجز أكبر ارتفاع */}
            <div className="mb-4 flex flex-col items-center gap-2 sm:mb-5 sm:gap-2.5">
              <span className="h-[2px] w-14 bg-gradient-to-r from-transparent via-[#E5BF78] to-transparent sm:w-16" />
              <div className="grid">
                {slides.map((slide, index) => {
                  const text = isArabic ? slide.ar.label : slide.en.label;
                  const isActive = index === activeSlide;

                  return (
                    <p
                      key={`label-${index}`}
                      aria-hidden={!isActive}
                      className={`col-start-1 row-start-1 text-[11px] font-semibold tracking-[1px] text-[#E5BF78] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] transition-all duration-700 ease-out sm:text-sm sm:tracking-[1.5px] md:text-base ${
                        isActive
                          ? isLeaving
                            ? "opacity-0 -translate-y-3"
                            : "opacity-100 translate-y-0"
                          : "invisible opacity-0"
                      }`}
                    >
                      {text}
                    </p>
                  );
                })}
              </div>
            </div>

            {/* Typewriter Title: عناوين شبحية تحجز الارتفاع + العنوان المتحرك فوقها */}
            <div
              className={`mb-5 w-full transition-opacity duration-700 ease-out sm:mb-6 ${
                isLeaving ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className="grid">
                {slides.map((slide, index) => {
                  const slideContent = isArabic ? slide.ar : slide.en;

                  return (
                    <h2
                      key={`ghost-${index}`}
                      aria-hidden="true"
                      className={`${animatedTitleClasses} invisible`}
                      dangerouslySetInnerHTML={{
                        __html: formatHighlightedTitle(
                          slideContent.title,
                          slideContent.highlight
                        ),
                      }}
                    />
                  );
                })}

                <h2
                  key={`title-tw-${activeSlide}-${language}`}
                  className={animatedTitleClasses}
                >
                  <Typewriter
                    options={{
                      strings: titleStrings,
                      autoStart: true,
                      loop: true,
                      delay: 65,
                      deleteSpeed: 40,
                    }}
                  />
                </h2>
              </div>
            </div>

            {/* Description: كل الأوصاف متراصة لحجز أكبر ارتفاع */}
            <div className="mb-8 grid max-w-[840px] sm:mb-10">
              {slides.map((slide, index) => {
                const text = isArabic
                  ? slide.ar.description
                  : slide.en.description;
                const isActive = index === activeSlide;

                return (
                  <p
                    key={`desc-${index}`}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 text-sm font-normal leading-[1.9] text-white/95 drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] transition-all duration-700 ease-out sm:text-base md:text-lg ${
                      isActive
                        ? isLeaving
                          ? "opacity-0 translate-y-4"
                          : "opacity-100 translate-y-0"
                        : "invisible opacity-0"
                    }`}
                  >
                    {text}
                  </p>
                );
              })}
            </div>

            {/* Centered Buttons */}
            <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-5">
              <Link
                href="/contact"
                className="group inline-flex w-full max-w-[300px] items-center justify-center gap-3 rounded-full border border-[#E5BF78] bg-[#E5BF78] px-5 py-3 text-sm font-bold text-[#070D1B] shadow-[0_8px_25px_rgba(229,191,120,0.25)] transition-all duration-300 hover:bg-[#070D1B]/90 hover:text-[#E5BF78] sm:w-auto sm:min-w-[260px] sm:px-7 sm:py-4 sm:text-base"
              >
                <span>
                  {isArabic ? "احجز استشارتك القانونية" : "Book a Consultation"}
                </span>

                <span
                  className={`text-lg leading-none transition-transform duration-300 ${
                    isArabic
                      ? "group-hover:-translate-x-1.5"
                      : "group-hover:translate-x-1.5"
                  }`}
                >
                  {isArabic ? "←" : "→"}
                </span>
              </Link>

              {/* <Link
                href="/about"
                className="inline-flex w-full max-w-[300px] items-center justify-center gap-2.5 rounded-full border border-white/45 bg-[#070D1B]/55 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E5BF78] hover:text-[#E5BF78] sm:w-auto sm:min-w-[260px] sm:px-7 sm:py-4 sm:text-base"
              >
                <span>{isArabic ? "تعرف علينا" : "Discover More"}</span>
              </Link> */}
            </div>

            {/* Centered Slide Indicators */}
            <div className="mt-8 flex items-center justify-center gap-3 sm:mt-12">
              {slides.map((slide, index) => (
                <button
                  key={`${slide.image}-dot-${index}`}
                  type="button"
                  onClick={() => changeSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-[4px] cursor-pointer transition-all duration-500 ${
                    activeSlide === index
                      ? "w-12 bg-[#E5BF78] sm:w-16"
                      : "w-6 bg-white/45 hover:bg-white sm:w-8"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gold Line */}
      <div className="absolute bottom-0 left-0 z-[5] h-[2px] w-full bg-gradient-to-r from-transparent via-[#E5BF78]/70 to-transparent" />
    </section>
  );
}