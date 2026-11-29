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
      label: "مكتب منيرة للمحاماة والاستشارات القانونية",
      title: "حماية الحقوق وصناعة العدالة",
      highlight: "العدالة",
      description:
        "نقدم حلولًا قانونية متكاملة تستند إلى الخبرة والمعرفة والدقة في التعامل مع مختلف القضايا.",
    },
    en: {
      label: "MONIRA LAW FIRM",
      title: "Protecting Rights and Building Justice",
      highlight: "Justice",
      description:
        "We provide comprehensive legal solutions based on experience, knowledge, and precision.",
    },
  },
  {
    image: "/assets/imge/Gemini_Generated_Image_io9feeio9feeio9f.jpg",
    ar: {
      label: "خبرة قانونية تمتد لأكثر من 22 عامًا",
      title: "خبرة قانونية تصنع الفارق",
      highlight: "الفارق",
      description:
        "خبرة ممتدة في المجالات التشريعية والقانونية لخدمة عملائنا وحماية مصالحهم.",
    },
    en: {
      label: "OVER 22 YEARS OF EXPERIENCE",
      title: "Legal Experience That Makes a Difference",
      highlight: "Difference",
      description:
        "Extensive experience in legislative and legal fields to protect our clients' interests.",
    },
  },
  {
    image: "/assets/img/image.png",
    ar: {
      label: "الثقة والنزاهة المهنية",
      title: "ثقة راسخة وحلول قانونية",
      highlight: "ثقة",
      description:
        "نؤمن بأن الثقة والنزاهة والاحترافية هي أساس العلاقة الناجحة بين المحامي وموكله.",
    },
    en: {
      label: "TRUST AND PROFESSIONAL INTEGRITY",
      title: "Trusted Legal Solutions",
      highlight: "Trusted",
      description:
        "We believe trust, integrity, and professionalism are the foundation of every successful legal relationship.",
    },
  },
  {
    image: "/assets/imge/image.png",
    ar: {
      label: "نحن هنا للدفاع عن حقوقكم",
      title: "نحو مستقبل أكثر أمانًا",
      highlight: "أمانًا",
      description:
        "نضع خبرتنا القانونية في خدمتكم، ونعمل على تقديم الدعم القانوني بكل مسؤولية واهتمام.",
    },
    en: {
      label: "WE ARE HERE TO PROTECT YOUR RIGHTS",
      title: "Towards a More Secure Future",
      highlight: "Secure",
      description:
        "We put our legal expertise at your service, providing dedicated and responsible legal support.",
    },
  },
];

function formatHighlightedTitle(title: string, highlight: string) {
  if (!highlight || !title.includes(highlight)) {
    return title;
  }

  return title.replace(
    highlight,
    `<span class="mx-2 inline-block text-[#E5BF78] underline decoration-[#E5BF78]/50 decoration-2 underline-offset-8">${highlight}</span>`
  );
}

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
      className="relative min-h-[800px] h-[92vh] max-h-[1050px] w-full overflow-hidden bg-[#050914]"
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
            className={`absolute h-[420px] w-[420px] rounded-full bg-[#E5BF78]/15 blur-[130px] transition-all duration-1000 ${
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
              className={`relative mb-7 h-44 w-44 sm:h-52 sm:w-52 md:h-60 md:w-60 rounded-full p-[3px] bg-gradient-to-tr from-[#9e762c] via-[#E5BF78] to-[#fff0c2] shadow-[0_0_55px_rgba(229,191,120,0.35)] transition-all duration-1000 ease-out ${
                introStage === "enter"
                  ? "opacity-100 scale-100 translate-y-0 rotate-0"
                  : "opacity-0 scale-90 -translate-y-6"
              }`}
            >
              {/* حلقة خارجية تدور ببطء */}
              <div className="absolute -inset-3 rounded-full border border-dashed border-[#E5BF78]/45 animate-[spin_18s_linear_infinite]" />

              <div className="relative h-full w-full overflow-hidden rounded-full bg-[#0A1224]">
                <Image
                  src="/assets/img/Untitled4.jpg"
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
              <p className="mb-2 text-xs font-semibold tracking-[3px] text-[#E5BF78] sm:text-sm">
                {isArabic ? "أهلاً بكم في" : "WELCOME TO"}
              </p>
              <h2 className="text-2xl font-extrabold text-white sm:text-4xl md:text-5xl">
                {isArabic ? "مكتب منيرة للمحاماة" : "Monira Law Firm"}
              </h2>
            </div>

            {/* خط ذهبي يتمدد أسفل الاسم */}
            <div
              className={`my-4 h-[2px] bg-[#E5BF78] transition-all duration-1000 delay-300 ${
                introStage === "enter"
                  ? "w-36 sm:w-48 opacity-100"
                  : "w-0 opacity-0"
              }`}
            />

            <p
              className={`text-sm text-white/75 sm:text-base transition-all duration-700 delay-300 ${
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
      <div className="relative z-[4] flex min-h-[800px] h-full items-center justify-center text-center">
        <div className="mx-auto w-full max-w-[1150px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col items-center">
            {/* Label */}
            <div
              className={`mb-6 flex flex-col items-center gap-3 transition-all duration-700 ease-out ${
                isLeaving
                  ? "opacity-0 -translate-y-4"
                  : "opacity-100 translate-y-0 delay-100"
              }`}
            >
              <span className="h-[2px] w-16 bg-gradient-to-r from-transparent via-[#E5BF78] to-transparent" />
              <p className="text-sm font-semibold tracking-[1.5px] text-[#E5BF78] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-base md:text-lg">
                {content.label}
              </p>
            </div>

            {/* Typewriter Title */}
            <div
              className={`mb-7 w-full transition-all duration-700 ease-out ${
                isLeaving
                  ? "opacity-0 translate-y-4"
                  : "opacity-100 translate-y-0 delay-200"
              }`}
            >
              <h1
                key={`title-tw-${activeSlide}-${language}`}
                className="text-4xl font-extrabold leading-[1.32] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-5xl md:text-6xl lg:text-[72px]"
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
              </h1>
            </div>

            {/* Description Paragraph */}
            <p
              className={`mb-10 max-w-[820px] text-lg font-normal leading-[1.85] text-white/95 drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] transition-all duration-700 ease-out sm:text-xl md:text-2xl ${
                isLeaving
                  ? "opacity-0 translate-y-6"
                  : "opacity-100 translate-y-0 delay-300"
              }`}
            >
              {content.description}
            </p>

            {/* Centered Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-5">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-4 rounded-4xl
                 border-[#E5BF78] bg-[#E5BF78] px-7 py-4 text-base font-bold text-[#070D1B]
                  shadow-[0_8px_25px_rgba(229,191,120,0.25)] transition-all duration-300
                   hover:bg-[#070D1B]/90 hover:text-[#E5BF78] sm:text-lg"
              >
                {isArabic ? "احجز استشارتك القانونية" : "Book a Consultation"}

                <span
                  className={`text-xl transition-transform duration-300 ${
                    isArabic
                      ? "group-hover:-translate-x-1.5"
                      : "group-hover:translate-x-1.5"
                  }`}
                >
                  {isArabic ? "←" : "→"}
                </span>
              </Link>

         <Link
  href="/about"
  className="inline-flex items-center justify-center gap-2.5 rounded-4xl border border-white/45
   bg-[#070D1B]/55px-6 py-4 text-sm font-semibold text-white transition-all 
   duration-300 hover:border-[#E5BF78] hover:text-[#E5BF78] sm:px-7 sm:py-4.5 sm:text-base"
>
  {isArabic ? "تعرف علينا" : "Discover More"}
</Link>
            </div>

            {/* Centered Slide Indicators */}
            <div className="mt-14 flex items-center justify-center gap-3">
              {slides.map((slide, index) => (
                <button
                  key={`${slide.image}-dot-${index}`}
                  type="button"
                  onClick={() => changeSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-[4px] cursor-pointer transition-all duration-500 ${
                    activeSlide === index
                      ? "w-16 bg-[#E5BF78]"
                      : "w-8 bg-white/45 hover:bg-white"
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