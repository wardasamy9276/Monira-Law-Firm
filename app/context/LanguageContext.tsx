
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

// اللغات المتاحة
type Language = "ar" | "en";

// جميع الترجمات
export const translations = {
  ar: {
    officeName: "مكتب منيرة عبد الله للمحاماة والاستشارات القانونية",
    lawyerName: "المحامية منيرة عبد الله سبت الحمادي",
    profession: "محامية ومستشارة قانونية",
    degree: "حاصلة على بكالوريوس القانون",

    experience: "22 عامًا من الخبرة",
    experienceDescription:
      "خبرة تمتد لأكثر من اثنين وعشرين عامًا من العمل في جهات حكومية تشريعية وقانونية.",

    aboutTitle: "نبذة عن المحامية",
    aboutDescription:
      "شخصية عملية قيادية صاحبة تأثير قوي وبصمة واضحة في مجال الأعمال والمجتمع المدني، ولها مشاركات عديدة في المؤتمرات واللقاءات الميدانية والبرامج التدريبية.",

    achievementsTitle: "الإنجازات والمشاركات",
    achievements: [
      "المشاركة في القمة العالمية لرئيسات البرلمانات",
      "المشاركة في قمة البرلمانات الإسلامية",
      "الحصول على جائزة الإمارات للريادة في سوق العمل",
      "المشاركة في برنامج خليك إيجابي",
    ],

    qualificationsTitle: "الدورات والبرامج التدريبية",
    qualifications: [
      "دورة التخطيط الفعال لبرامج العمل الذاتية",
      "برنامج تقنيات استشراف المستقبل واستراتيجيات الابتكار الحكومي",
      "البرنامج التدريبي لفن الاتصال والتواصل",
      "برنامج المتحدون لصياغة المستقبل",
      "برنامج مهارات العمل الجماعي",
    ],

    language: "English",
  },

  en: {
    officeName:
      "Monira Abdallah Law Office for Advocacy and Legal Consultancy",
    lawyerName: "Lawyer Monira Abdallah Sabt Al Hammadi",
    profession: "Lawyer & Legal Consultant",
    degree: "Bachelor's Degree in Law",

    experience: "22 Years of Experience",
    experienceDescription:
      "Over 22 years of experience working in governmental legislative and legal entities.",

    aboutTitle: "About the Lawyer",
    aboutDescription:
      "A practical and influential leader with a strong presence and a distinguished impact in business and civil society, with numerous contributions to conferences, field meetings, and training programs.",

    achievementsTitle: "Achievements & Participation",
    achievements: [
      "Participation in the Global Summit of Women Speakers of Parliament",
      "Participation in the Islamic Parliaments Summit",
      "Recipient of the UAE Award for Leadership in the Labour Market",
      "Participation in the Stay Positive training program",
    ],

    qualificationsTitle: "Training Programs & Qualifications",
    qualifications: [
      "Effective Planning for Self-Directed Work Programs",
      "Future Foresight Techniques and Government Innovation Strategies",
      "Communication and Interpersonal Skills Training Program",
      "United for Shaping the Future Program",
      "Teamwork Skills Program",
    ],

    language: "العربية",
  },
};

// نوع بيانات الترجمة
type TranslationType = typeof translations.ar;

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  isArabic: boolean;
  t: TranslationType;
}

// إنشاء Context
const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

// Provider
export function LanguageProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [language, setLanguage] = useState<Language>("ar");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language");

    if (savedLanguage === "ar" || savedLanguage === "en") {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir =
      language === "ar" ? "rtl" : "ltr";

    localStorage.setItem("language", language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "ar" ? "en" : "ar"));
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    toggleLanguage,
    isArabic: language === "ar",
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// استخدام الترجمة داخل Components
export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}
