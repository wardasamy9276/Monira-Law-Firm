"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

const steps = [
  {
    ar: {
      title: "التواصل مع المكتب",
      description:
        "تواصلي مع المكتب من خلال صفحة الاتصال أو بيانات التواصل المتاحة بالموقع، ووضّحي طبيعة طلبك ليتم تحديد الخطوة المناسبة.",
      tags: ["واتساب", "الهاتف", "البريد الإلكتروني"],
    },
    en: {
      title: "Contact the Office",
      description:
        "Reach the office through the contact page or the contact details on the website, and explain your needs so the appropriate next step can be set.",
      tags: ["WhatsApp", "Phone", "Email"],
    },
  },
  {
    ar: {
      title: "تجهيز المستندات",
      description:
        "يُفضل تجهيز العقود والمراسلات والمستندات المتعلقة بالموضوع، مع ملخص واضح للوقائع، حتى يتمكن المكتب من فهم الحالة وتقييمها بصورة أفضل.",
      tags: ["العقود", "المراسلات", "ملخص الوقائع"],
    },
    en: {
      title: "Prepare Your Documents",
      description:
        "It is recommended to prepare relevant contracts, correspondence, and supporting documents with a brief summary of the facts, so the office can assess your matter better.",
      tags: ["Contracts", "Correspondence", "Summary of facts"],
    },
  },
  {
    ar: {
      title: "الاستشارة القانونية",
      description:
        "يوفر المكتب استشارات قانونية حضورية وعن بُعد، بالإضافة إلى متابعة الملفات ومراجعة المستندات، وتُعامل جميع المعلومات بسرية مهنية تامة.",
      tags: ["حضورية", "عن بُعد", "سرية تامة"],
    },
    en: {
      title: "Legal Consultation",
      description:
        "The office offers in-person and remote consultations, along with case follow-up and document review, with all information treated in strict professional confidence.",
      tags: ["In person", "Remote", "Full confidentiality"],
    },
  },
  {
    ar: {
      title: "الأتعاب وخطة العمل",
      description:
        "يتم تحديد الأتعاب وخطة العمل بعد مراجعة طبيعة الموضوع والمستندات الأساسية، مع توضيح الإجراءات المتوقعة والتكاليف بشفافية قبل بدء العمل.",
      tags: ["شفافية", "إجراءات واضحة", "قبل بدء العمل"],
    },
    en: {
      title: "Fees & Action Plan",
      description:
        "Fees and the action plan are set after reviewing the matter and its essential documents, with expected procedures and costs explained transparently before work begins.",
      tags: ["Transparency", "Clear procedures", "Before work starts"],
    },
  },
  {
    ar: {
      title: "التمثيل والمتابعة",
      description:
        "يقدم المكتب خدمات التمثيل القانوني والترافع ومتابعة الإجراءات أمام المحاكم والجهات المختصة، وفقًا لطبيعة القضية والتوكيل القانوني.",
      tags: ["الترافع", "أمام المحاكم", "متابعة الإجراءات"],
    },
    en: {
      title: "Representation & Follow-up",
      description:
        "The office provides legal representation, litigation, and procedural follow-up before courts and relevant authorities, subject to the nature of the case and legal authorization.",
      tags: ["Litigation", "Before the courts", "Procedural follow-up"],
    },
  },
];

/* ارتفاع كل صف على الشاشات الكبيرة (ثابت لضبط العُقد على الخطوات) */
const ROW = 320;
const HEIGHT = ROW * steps.length;
const nodeY = (i: number) => ROW * i + ROW / 2;

const clamp = (n: number, min = 0, max = 1) => Math.min(Math.max(n, min), max);

export default function ScrollDrawnJourney() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  const [width, setWidth] = useState(1000);
  const [progress, setProgress] = useState(0);
  const [length, setLength] = useState(0);
  const [dot, setDot] = useState({ x: 0, y: 0 });

  /* عرض الحاوية (لرسم المسار بالبيكسل) */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const update = () => setWidth(el.clientWidth);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* المسار المتعرّج: يمر بمركز كل عقدة */
  const pathD = useMemo(() => {
    const cx = width / 2;
    const swing = Math.min(64, width * 0.07);
    let d = `M${cx} 0 L${cx} ${nodeY(0)}`;

    for (let i = 0; i < steps.length - 1; i++) {
      const y1 = nodeY(i);
      const y2 = nodeY(i + 1);
      const dir = i % 2 === 0 ? 1 : -1;
      d += ` C ${cx + swing * dir} ${y1 + ROW * 0.3}, ${cx - swing * dir} ${
        y2 - ROW * 0.3
      }, ${cx} ${y2}`;
    }

    d += ` L${cx} ${HEIGHT}`;
    return d;
  }, [width]);

  /* طول المسار */
  useEffect(() => {
    if (pathRef.current) setLength(pathRef.current.getTotalLength());
  }, [pathD]);

  /* التقدم مع السكرول */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(1);
      return;
    }

    let frame = 0;

    const update = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setProgress(clamp((window.innerHeight * 0.6 - rect.top) / rect.height));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* موضع النقطة المضيئة */
  useEffect(() => {
    const path = pathRef.current;
    if (!path || !length) return;
    const pt = path.getPointAtLength(progress * length);
    setDot({ x: pt.x, y: pt.y });
  }, [progress, length]);

  const reachedAt = (i: number) => progress * HEIGHT >= nodeY(i) - 24;

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-x-clip bg-[#050914] py-20 text-white sm:py-24 lg:py-32"
    >
      {/* إضاءة خلفية */}
      <div className="pointer-events-none absolute -top-10 end-0 h-[380px] w-[380px] rounded-full bg-[#E5BF78]/[0.07] blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 start-0 h-[340px] w-[340px] rounded-full bg-[#A98752]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1100px] px-6 sm:px-10 lg:px-16">
        {/* العنوان */}
        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-20">
          <span className="text-xs font-semibold tracking-[3px] text-[#E5BF78] sm:text-sm">
            {isArabic ? "كيف نعمل معك" : "HOW WE WORK"}
          </span>

          <h2 className="mt-4 font-serif text-3xl leading-[1.5] text-white sm:text-4xl lg:text-5xl">
            {isArabic ? (
              <>
                رحلة <span className="text-[#E5BF78]">واضحة</span> من أول تواصل
              </>
            ) : (
              <>
                A <span className="text-[#E5BF78]">clear</span> journey from the
                first contact
              </>
            )}
          </h2>

          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#E5BF78]/50" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#E5BF78]" />
            <span className="h-px w-12 bg-[#E5BF78]/50" />
          </div>
        </div>

        {/* المسار */}
        <div ref={wrapRef} className="relative">
          {/* ===== الخط المتعرّج (الشاشات الكبيرة) ===== */}
          <svg
            width={width}
            height={HEIGHT}
            viewBox={`0 0 ${width} ${HEIGHT}`}
            className="pointer-events-none absolute left-0 top-0 hidden lg:block"
            aria-hidden="true"
          >
            <path
              d={pathD}
              fill="none"
              stroke="rgba(255,255,255,0.10)"
              strokeWidth="1.5"
            />
            <path
              ref={pathRef}
              d={pathD}
              fill="none"
              stroke="#E5BF78"
              strokeWidth="2"
              strokeLinecap="round"
              style={{
                strokeDasharray: length || 1,
                strokeDashoffset: length ? length * (1 - progress) : 1,
              }}
            />
          </svg>

          {/* النقطة المضيئة */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-20 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF0C2] shadow-[0_0_24px_6px_rgba(229,191,120,0.8)] lg:block"
            style={{ left: dot.x, top: dot.y }}
          />

          {/* عُقد الخط (الشاشات الكبيرة) */}
          {steps.map((_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 z-10 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border transition-all duration-500 lg:block ${
                reachedAt(i)
                  ? "border-[#E5BF78] bg-[#E5BF78] shadow-[0_0_18px_rgba(229,191,120,0.8)]"
                  : "border-white/30 bg-[#050914]"
              }`}
              style={{ top: nodeY(i) }}
            />
          ))}

          {/* ===== الخط المستقيم (الموبايل) ===== */}
          <div className="absolute inset-y-0 start-[7px] w-px bg-white/10 lg:hidden">
            <span
              className="absolute start-0 top-0 w-px bg-[#E5BF78]"
              style={{ height: `${progress * 100}%` }}
            />
          </div>

          {/* ===== الخطوات ===== */}
          <div className="space-y-14 lg:space-y-0">
            {steps.map((step, index) => {
              const content = isArabic ? step.ar : step.en;
              const reached = reachedAt(index);
              const onStart = index % 2 === 0;

              return (
                <div
                  key={step.en.title}
                  className="relative grid grid-cols-1 items-center lg:grid-cols-[1fr_96px_1fr]"
                  style={{ minHeight: undefined }}
                >
                  {/* عقدة الموبايل */}
                  <span
                    className={`absolute start-[0.5px] top-3 h-[15px] w-[15px] rotate-45 border transition-all duration-500 lg:hidden ${
                      reached
                        ? "border-[#E5BF78] bg-[#E5BF78] shadow-[0_0_14px_rgba(229,191,120,0.7)]"
                        : "border-white/30 bg-[#050914]"
                    }`}
                  />

                  {/* ارتفاع الصف على الشاشات الكبيرة */}
                  <div className="hidden lg:col-start-2 lg:row-start-1 lg:block" style={{ height: ROW }} />

                  {/* المحتوى */}
                  <div
                    className={`ps-10 transition-all duration-700 ease-out lg:row-start-1 lg:ps-0 ${
                      onStart
                        ? "lg:col-start-1 lg:justify-self-end lg:pe-6"
                        : "lg:col-start-3 lg:justify-self-start lg:ps-6"
                    }`}
                    style={{
                      opacity: reached ? 1 : 0.3,
                      transform: `translateY(${reached ? 0 : 18}px)`,
                    }}
                  >
                    <div className="max-w-[440px] text-start">
                      {/* الرقم المفرّغ يمتلئ بالذهبي عند الوصول */}
                      <span
                        dir="ltr"
                        className="block bg-clip-text font-serif text-6xl font-bold leading-none sm:text-7xl"
                        style={{
                          WebkitTextStroke: `1.5px ${
                            reached ? "#E5BF78" : "rgba(229,191,120,0.28)"
                          }`,
                          color: reached ? "#E5BF78" : "transparent",
                          transition: "color 0.8s ease, -webkit-text-stroke-color 0.8s ease",
                        }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3 className="mt-4 font-serif text-2xl leading-[1.5] text-white sm:text-3xl">
                        {content.title}
                      </h3>

                      {/* شريط ذهبي يترسم تحت العنوان */}
                      <span
                        className="mt-3 block h-[2px] bg-[#E5BF78] transition-all duration-1000 ease-out"
                        style={{ width: reached ? 64 : 0 }}
                      />

                      <p className="mt-4 text-sm leading-[2] text-white/70 sm:text-base">
                        {content.description}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {content.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-[#E5BF78]/35 bg-[#E5BF78]/[0.06] px-3.5 py-1 text-[11px] text-[#E5BF78] sm:text-xs"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* زرار ختامي */}
        <div className="mt-16 text-center sm:mt-20">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full border border-[#E5BF78] bg-[#E5BF78] px-7 py-3 text-sm font-bold text-[#070D1B] transition-all duration-300 hover:bg-transparent hover:text-[#E5BF78]"
          >
            <span>{isArabic ? "ابدئي الخطوة الأولى" : "Take the First Step"}</span>
            <span
              className={`transition-transform duration-300 ${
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
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#E5BF78]/40 to-transparent" />
    </section>
  );
}