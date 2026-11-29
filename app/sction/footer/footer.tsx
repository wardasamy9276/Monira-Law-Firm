
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";

export default function Footer() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  // Fix Next.js prerender date error
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const navLinks = [
    { ar: "الرئيسية", en: "Home", href: "/" },
    { ar: "معلومات عنا", en: "About Us", href: "/about" },
    { ar: "الخدمات القانونية", en: "Legal Services", href: "/services" },
    { ar: "القضايا والأحكام", en: "Cases & Judgments", href: "/cases" },
    { ar: "المدونة", en: "Blogs", href: "/blogs" },
    { ar: "الإنجازات", en: "Achievements", href: "/achievements" },
    { ar: "اتصل بنا", en: "Contact Us", href: "/contact" },
  ];

  const services = [
    { ar: "الاستشارات القانونية", en: "Legal Consultations" },
    { ar: "القضايا الجنائية الكبرى", en: "Major Criminal Cases" },
    { ar: "القضايا المدنية وقضايا الأسرة", en: "Civil & Family Cases" },
    { ar: "قضايا الأموال والشركات", en: "Financial & Corporate Cases" },
    { ar: "العقود التجارية والمدنية", en: "Commercial & Civil Contracts" },
    { ar: "طعون النقض والتمييز", en: "Appeals & Cassation" },
    { ar: "تنفيذ الأحكام", en: "Judgment Enforcement" },
  ];

  const contactItems = [
    {
      icon: "⌖",
      label: isArabic ? "العنوان" : "Address",
      value: isArabic
        ? "أبوظبي – الخالدية، شارع اليحر، بناية صيدلية الملا، الطابق الميزان (M-03)"
        : "Abu Dhabi – Al Khalidiyah, Al Yaher Street, Al Mulla Pharmacy Building, Mezzanine Floor (M-03)",
    },
    {
      icon: "☎",
      label: isArabic ? "الهاتف والواتساب" : "Phone & WhatsApp",
      value: "0555999558",
      href: "https://wa.me/971555999558",
    },
    {
      icon: "✉",
      label: isArabic ? "البريد الإلكتروني" : "Email",
      value: "info@muniraadvocate.com",
      href: "mailto:info@muniraadvocate.com",
    },
    {
      icon: "◎",
      label: isArabic ? "الموقع الإلكتروني" : "Website",
      value: "www.muniraadvocate.com",
      href: "https://www.muniraadvocate.com",
    },
  ];

  const linkStyle =
    "group relative inline-block w-fit text-[15px] leading-8 text-[#C9BFAE] transition-colors duration-300 hover:text-[#F2D28C] after:absolute after:bottom-0 after:right-0 after:h-[1.5px] after:w-0 after:bg-[#E5BF78] after:transition-all after:duration-300 hover:after:w-full";

  return (
    <footer
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden"
      style={{
        backgroundColor: "#070D1B",
        color: "#E8D9BD",
        borderTop: "1px solid rgba(229,191,120,0.35)",
      }}
    >
      {/* Decorative Background */}
      <div
        className="absolute -top-20 -left-20 w-[500px] h-[500px] rounded-full blur-[160px] opacity-[0.08] pointer-events-none"
        style={{ backgroundColor: "#E5BF78" }}
      />

      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-[150px] opacity-[0.05] pointer-events-none"
        style={{ backgroundColor: "#5B719D" }}
      />

      {/* Footer Body */}
      <div className="relative w-full max-w-[1700px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 pt-28 pb-14">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-14 gap-y-20 pb-24">

          {/* Brand */}
          <div className="space-y-9">
            <Link href="/" className="inline-flex">
              <Image
                src="/images/monira-logo.png"
                alt="Monira Law Firm"
                width={220}
                height={110}
                className="w-[210px] h-auto object-contain"
              />
            </Link>

            <p className="text-[15px] leading-[2.3] text-[#C9BFAE] max-w-md">
              {isArabic
                ? "مكتب المحامية منيرة عبد الله سبت الحمادي للمحاماة والاستشارات القانونية. خبرة قانونية تمتد لأكثر من اثنين وعشرين عامًا في المجالات التشريعية والقانونية."
                : "Monira Abdallah Sabt Al Hammadi Law Office for Advocacy and Legal Consultancy. Over 22 years of experience in legislative and legal fields."}
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-7 pt-2">
              <a
                href="https://www.facebook.com/share/1ckQrCvtcN/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-[#D7AF68] hover:text-[#FCE9A7] transition-all duration-300 text-2xl hover:-translate-y-1"
              >
                f
              </a>

              <a
                href="https://www.instagram.com/mas_lawyer82/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[#D7AF68] hover:text-[#FCE9A7] transition-all duration-300 text-2xl hover:-translate-y-1"
              >
                ◎
              </a>

              <a
                href="https://www.tiktok.com/@mas_lawyer82"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-[#D7AF68] hover:text-[#FCE9A7] transition-all duration-300 text-2xl hover:-translate-y-1"
              >
                ♪
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="xl:ps-5">
            <h3 className="text-xl font-semibold text-[#E5BF78] mb-10">
              {isArabic ? "روابط الموقع" : "Quick Links"}
            </h3>

            <ul className="flex flex-col items-start gap-5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkStyle}>
                    {isArabic ? link.ar : link.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold text-[#E5BF78] mb-10">
              {isArabic ? "خدماتنا القانونية" : "Legal Services"}
            </h3>

            <ul className="flex flex-col items-start gap-5">
              {services.map((service, index) => (
                <li key={index}>
                  <Link href="/services" className={linkStyle}>
                    {isArabic ? service.ar : service.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-[#E5BF78] mb-10">
              {isArabic ? "معلومات التواصل" : "Contact Information"}
            </h3>

            <div className="space-y-9">
              {contactItems.map((item) => (
                <div key={item.label} className="flex gap-5 items-start">

                  <span className="flex-shrink-0 text-2xl text-[#E5BF78] mt-1">
                    {item.icon}
                  </span>

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#A98752] mb-3">
                      {item.label}
                    </p>

                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          item.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="text-[15px] leading-[2.2] break-words text-[#C9BFAE] hover:text-[#F2D28C] transition-colors duration-300"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[15px] leading-[2.2] text-[#C9BFAE]">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div
          className="border-t pt-10 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ borderColor: "rgba(169,135,82,0.3)" }}
        >
          <p className="text-sm text-[#A99B84] text-center leading-7">
            © {currentYear} MONIRA LAW FIRM.{" "}
            {isArabic
              ? "جميع الحقوق محفوظة."
              : "All Rights Reserved."}
          </p>

          <p className="text-sm tracking-widest text-[#E5BF78] text-center">
            {isArabic
              ? "التميز القانوني والنزاهة المهنية"
              : "LEGAL EXCELLENCE · PROFESSIONAL INTEGRITY"}
          </p>
        </div>

      </div>
    </footer>
  );
}