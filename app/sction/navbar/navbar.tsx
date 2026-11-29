"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";

export default function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();

  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const isArabic = language === "ar";

  const navLinks = [
    { ar: "الرئيسية", en: "Home", href: "/" },
    { ar: "معلومات عنا", en: "About Us", href: "/about" },
    { ar: "الخدمات القانونية", en: "Legal Services", href: "/services" },
    { ar: "القضايا والأحكام", en: "Cases & Judgments", href: "/cases" },
    { ar: "المدونة", en: "Blogs", href: "/blogs" },
    { ar: "الإنجازات", en: "Achievements", href: "/achievements" },
    { ar: "اتصل بنا", en: "Contact Us", href: "/contact" },
  ];

  const selectLanguage = (lang: "ar" | "en") => {
    setLanguage(lang);
    setLanguageOpen(false);
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setLanguageOpen(false);
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setLanguageOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      ref={(node) => {
        navRef.current = node;
      }}
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300"
      style={{
        backgroundColor: "#070D1B",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)",
      }}
    >
      <nav
        dir={isArabic ? "rtl" : "ltr"}
        className="max-w-[1600px] mx-auto px-6 lg:px-12 relative"
      >
        <div className="min-h-[104px] lg:min-h-[110px] flex items-center justify-between gap-8">
          {/* LOGO */}
          <Link
            href="/"
            className="relative shrink-0 flex items-center focus:outline-none"
            aria-label="Monira Law Firm Home"
          >
            {/* <Image
              src="/assets/img/Untitled144.jpg"
              alt="MONIRA LAW FIRM"
              width={100}
              height={90}
              priority
              className="w-[140px] sm:w-[155px] lg:w-[180px] h-auto object-contain"
            /> */}
            <Link href="/" className="flex items-center shrink-0">
  <Image
    src="/assets/img/Untitled144.jpg"
    alt="Monira Law Firm"
    width={100}
    height={100}
    priority
    className="w-[65px] h-[65px] object-contain"
  />
</Link>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden xl:flex items-center justify-center flex-1 gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-3 text-[15px] font-medium whitespace-nowrap
                    transition-colors duration-300 group
                    ${
                      isActive
                        ? "text-[#E5BF78]"
                        : "text-[#E8D9BD] hover:text-[#E5BF78]"
                    }`}
                >
                  {isArabic ? link.ar : link.en}

                  {/* ACTIVE + HOVER UNDERLINE */}
                  <span
                    className={`absolute bottom-0 start-0 h-[2px]
                      bg-gradient-to-r from-[#A98752] via-[#F2D28C] to-[#E5BF78]
                      transition-all duration-300 ease-in-out
                      ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                  />
                </Link>
              );
            })}
          </div>

          {/* DESKTOP LANGUAGE SELECTOR */}
          <div className="relative shrink-0 hidden xl:block">
            <button
              type="button"
              onClick={() => setLanguageOpen((prev) => !prev)}
              className="flex items-center gap-3 px-4 py-2.5 rounded-md
                border border-[#A98752]/60
                text-[#E5BF78]
                hover:border-[#E5BF78] hover:bg-[#E5BF78]/10
                transition-all duration-300 cursor-pointer"
              aria-label="Select language"
              aria-expanded={languageOpen}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>

              <span className="text-sm font-medium">
                {isArabic ? "العربية" : "English"}
              </span>

              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`transition-transform duration-200 ${
                  languageOpen ? "rotate-180" : ""
                }`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {/* DESKTOP LANGUAGE DROPDOWN */}
            {languageOpen && (
              <div
                className="absolute top-full mt-3 end-0 w-44 rounded-md
                  border border-[#A98752]/40
                  shadow-2xl overflow-hidden"
                style={{ backgroundColor: "#0B1425" }}
              >
                <button
                  type="button"
                  onClick={() => selectLanguage("ar")}
                  className={`w-full px-5 py-3.5 text-sm text-start flex items-center justify-between
                    hover:bg-[#E5BF78]/10 transition-colors cursor-pointer
                    ${isArabic ? "text-[#E5BF78] font-medium" : "text-[#E8D9BD]"}`}
                >
                  <span>العربية</span>
                  {isArabic && <span>✓</span>}
                </button>

                <div className="h-px bg-[#A98752]/20" />

                <button
                  type="button"
                  onClick={() => selectLanguage("en")}
                  className={`w-full px-5 py-3.5 text-sm text-start flex items-center justify-between
                    hover:bg-[#E5BF78]/10 transition-colors cursor-pointer
                    ${!isArabic ? "text-[#E5BF78] font-medium" : "text-[#E8D9BD]"}`}
                >
                  <span>English</span>
                  {!isArabic && <span>✓</span>}
                </button>
              </div>
            )}
          </div>

          {/* MOBILE CONTROLS */}
          <div className="xl:hidden flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => {
                setLanguageOpen((prev) => !prev);
                setMenuOpen(false);
              }}
              className="p-2 rounded-md border border-[#A98752]/40 text-[#E5BF78]
                hover:bg-[#E5BF78]/10 transition-colors cursor-pointer"
              aria-label="Select language"
              aria-expanded={languageOpen}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => {
                setMenuOpen((prev) => !prev);
                setLanguageOpen(false);
              }}
              className="w-10 h-10 flex items-center justify-center rounded-md
                border border-[#A98752]/40 text-[#E5BF78] text-2xl leading-none
                hover:bg-[#E5BF78]/10 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </div>

        {/* MOBILE LANGUAGE DROPDOWN */}
        {languageOpen && (
          <div
            className="xl:hidden absolute end-6 top-[88px] w-44 rounded-md
              border border-[#A98752]/40 shadow-2xl overflow-hidden z-50"
            style={{ backgroundColor: "#0B1425" }}
          >
            <button
              type="button"
              onClick={() => selectLanguage("ar")}
              className={`w-full px-4 py-3.5 text-sm text-start flex items-center justify-between
                hover:bg-[#E5BF78]/10 transition-colors cursor-pointer
                ${isArabic ? "text-[#E5BF78] font-medium" : "text-[#E8D9BD]"}`}
            >
              <span>العربية</span>
              {isArabic && <span>✓</span>}
            </button>

            <div className="h-px bg-[#A98752]/20" />

            <button
              type="button"
              onClick={() => selectLanguage("en")}
              className={`w-full px-4 py-3.5 text-sm text-start flex items-center justify-between
                hover:bg-[#E5BF78]/10 transition-colors cursor-pointer
                ${!isArabic ? "text-[#E5BF78] font-medium" : "text-[#E8D9BD]"}`}
            >
              <span>English</span>
              {!isArabic && <span>✓</span>}
            </button>
          </div>
        )}

        {/* MOBILE NAVIGATION */}
        <div
          className={`xl:hidden overflow-hidden transition-all duration-300 ease-in-out
            ${
              menuOpen
                ? "max-h-[540px] opacity-100 pb-6"
                : "max-h-0 opacity-0 pointer-events-none"
            }`}
        >
          <div className="flex flex-col gap-1 pt-3 border-t border-[#A98752]/20">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`relative px-4 py-3.5 text-sm rounded-sm transition-all
                    border-s-2
                    ${
                      isActive
                        ? "text-[#E5BF78] border-[#E5BF78] bg-[#E5BF78]/10 font-medium"
                        : "text-[#E8D9BD] border-transparent hover:text-[#E5BF78] hover:border-[#E5BF78]/70 hover:bg-[#E5BF78]/5"
                    }`}
                >
                  {isArabic ? link.ar : link.en}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}