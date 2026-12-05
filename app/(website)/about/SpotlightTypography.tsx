"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";

const CONTACT = {
  phone: "0555999558",
  whatsapp: "971555999558",
  email: "info@muniraadvocate.com",
};

export default function SpotlightTypographyCTA() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const sectionRef = useRef<HTMLElement | null>(null);
  const userControl = useRef(false);

  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });

  /* حركة تلقائية للبقعة لو مفيش ماوس (الموبايل) */
  useEffect(() => {
    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (!userControl.current) {
        const t = (now - start) / 1000;
        setSpot({
          x: 50 + Math.sin(t * 0.6) * 38,
          y: 50 + Math.cos(t * 0.9) * 22,
        });
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    userControl.current = true;
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleLeave = () => {
    userControl.current = false;
  };

  /* الزرار المغناطيسي */
  const handleMagnet = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMagnet({
      x: (e.clientX - (rect.left + rect.width / 2)) * 0.25,
      y: (e.clientY - (rect.top + rect.height / 2)) * 0.35,
    });
  };

  const word = "JUSTICE";

  const giantText =
    "select-none text-center font-serif font-bold leading-none tracking-[0.04em] text-[clamp(64px,19vw,260px)]";

  return (
    <section
      ref={sectionRef}
      dir={isArabic ? "rtl" : "ltr"}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative w-full overflow-hidden bg-[#050914] py-20 text-white sm:py-28 lg:py-36"
    >
      <style>{`
        @keyframes cta-ring {
          0% { transform: scale(1); opacity: 0.55; }
          100% { transform: scale(1.6); opacity: 0; }
        }
      `}</style>

      {/* إضاءة خلفية */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E5BF78]/[0.06] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-16">
        {/* الكلمة العملاقة */}
        <div className="relative" aria-hidden="true">
          {/* الطبقة المفرّغة */}
          <div
            dir="ltr"
            className={`${giantText} text-transparent`}
            style={{ WebkitTextStroke: "1.5px rgba(229,191,120,0.45)" }}
          >
            {word}
          </div>

          {/* الطبقة الذهبية: تظهر فقط داخل بقعة الضوء */}
          <div
            dir="ltr"
            className={`${giantText} absolute inset-0 bg-gradient-to-b from-[#FFF0C2] via-[#E5BF78] to-[#A98752] bg-clip-text text-transparent`}
            style={{
              WebkitMaskImage: `radial-gradient(circle 220px at ${spot.x}% ${spot.y}%, #000 0%, rgba(0,0,0,0.6) 45%, transparent 100%)`,
              maskImage: `radial-gradient(circle 220px at ${spot.x}% ${spot.y}%, #000 0%, rgba(0,0,0,0.6) 45%, transparent 100%)`,
            }}
          >
            {word}
          </div>
        </div>

        {/* المحتوى */}
        <div className="relative mx-auto mt-[-2vw] max-w-3xl text-center sm:mt-4">
          <span className="text-xs font-semibold tracking-[3px] text-[#E5BF78] sm:text-sm">
            {isArabic ? "ابدئي خطوتك الأولى" : "TAKE THE FIRST STEP"}
          </span>

          <h2 className="mt-4 font-serif text-3xl leading-[1.45] text-white sm:text-4xl lg:text-5xl">
            {isArabic ? (
              <>
                قضيتك تستحق{" "}
                <span className="text-[#E5BF78]">دفاعًا يعرف قيمتها</span>
              </>
            ) : (
              <>
                Your case deserves{" "}
                <span className="text-[#E5BF78]">a defense that knows its worth</span>
              </>
            )}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-[2] text-white/65 sm:text-base">
            {isArabic
              ? "تواصلي مع مكتب المحامية منيرة عبد الله سبت  في أبوظبي، ونبدأ بالاستماع إلى تفاصيل موقفك القانوني."
              : "Reach out to the office of Monira Abdullah Sabt Al Hammadi in Abu Dhabi, and we will begin by listening to the details of your legal situation."}
          </p>

          {/* الزرار المغناطيسي */}
          <div className="mt-10 flex flex-col items-center gap-6">
            <div className="relative">
              {/* حلقة نابضة */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border border-[#E5BF78]"
                style={{ animation: "cta-ring 2.4s ease-out infinite" }}
              />

              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={handleMagnet}
                onMouseLeave={() => setMagnet({ x: 0, y: 0 })}
                className="group relative inline-flex items-center gap-3 rounded-full border border-[#E5BF78] bg-[#E5BF78] px-8 py-3.5 text-sm font-bold text-[#070D1B] transition-[background,color] duration-300 hover:bg-transparent hover:text-[#E5BF78] sm:text-base"
                style={{
                  transform: `translate(${magnet.x}px, ${magnet.y}px)`,
                  transition:
                    "transform 0.2s ease-out, background 0.3s, color 0.3s",
                }}
              >
                <span>
                  {isArabic ? "احجزي استشارتك عبر واتساب" : "Book via WhatsApp"}
                </span>
                <span
                  className={`transition-transform duration-300 ${
                    isArabic
                      ? "group-hover:-translate-x-1"
                      : "group-hover:translate-x-1"
                  }`}
                >
                  {isArabic ? "←" : "→"}
                </span>
              </a>
            </div>

       
          </div>
        </div>
      </div>

      {/* فواصل ذهبية/. */}
      <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
   
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
  
   </section>

  );
}