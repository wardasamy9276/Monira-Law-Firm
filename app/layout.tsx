import type { Metadata } from "next";
import { Aref_Ruqaa, Tajawal, Playfair_Display } from "next/font/google";
import "./globals.css";

import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./sction/navbar/navbar";
import Footer from "./sction/footer/footer";
import GlobalAnimations from "./components/GlobalAnimations";

const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-ruqaa",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MONIRA LAW FIRM | مكتب المحامية منيرة عبد الله",
  description:
    "مكتب المحامية منيرة عبد الله للمحاماة والاستشارات القانونية - خبرة 22 عامًا في المجال القانوني",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${arefRuqaa.variable} ${playfair.variable} ${tajawal.variable} h-full antialiased overflow-x-hidden`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col overflow-x-hidden bg-[#050914] font-sans">
        <LanguageProvider>
          <GlobalAnimations />

          <Navbar />

          <div className="min-h-full flex flex-col flex-1 overflow-x-hidden">
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}