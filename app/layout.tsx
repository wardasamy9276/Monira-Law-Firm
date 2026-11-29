






import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./sction/navbar/navbar";
import Footer from "./sction/footer/footer";
import ShakeMotionWrapper from "./(website)/shake/ShakeMotionWrapper"; // عدّلي المسار حسب مكان الملف

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased overflow-x-hidden`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col overflow-x-hidden bg-[#050914]">
        <LanguageProvider>
          <Navbar />
          <ShakeMotionWrapper>
            <div className="min-h-full flex flex-col flex-1 overflow-x-hidden">
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </ShakeMotionWrapper>
        </LanguageProvider>
      </body>
    </html>
  );
}