import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/MotionPrimitives";
import { PageLoader } from "@/components/PageLoader";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hanish | Environmental Associate & ZLD Lab Specialist",
  description:
    "Portfolio of Hanish — Environmental Sciences postgraduate and ZLD Lab In-Charge specializing in Zero Liquid Discharge (ZLD), wastewater laboratory analysis, MEE monitoring, environmental audits, and PCB compliance.",
  keywords: [
    "Hanish",
    "Environmental Associate",
    "Environmental Sciences",
    "Zero Liquid Discharge",
    "ZLD Lab In-Charge",
    "Wastewater Treatment",
    "MEE Monitoring",
    "PCB Compliance",
  ],
  openGraph: {
    title: "Hanish | Environmental Associate & ZLD Lab Specialist",
    description:
      "Environmental Sciences postgraduate & ZLD Lab In-Charge specializing in wastewater laboratory analysis, MEE monitoring, audits, and PCB compliance.",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico?v=2",
    shortcut: "/favicon.ico?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#f6f8f6] text-slate-900 selection:bg-emerald-900 selection:text-white"
      >
        <PageLoader />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
