import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Carlito } from "next/font/google";
import { colors } from "@/config/colors";
import { siteConfig } from "@/config/site";
import "./globals.css";

const carlito = Carlito({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-carlito",
});

const colorVars = {
  "--color-black": colors.black,
  "--color-white": colors.white,
  "--color-sky-50": colors.sky[50],
  "--color-sky-800": colors.sky[800],
  "--color-sky-900": colors.sky[900],
  "--color-slate-50": colors.slate[50],
  "--color-slate-100": colors.slate[100],
  "--color-slate-300": colors.slate[300],
  "--color-slate-500": colors.slate[500],
  "--color-gray-50": colors.gray[50],
  "--color-gray-100": colors.gray[100],
  "--color-gray-200": colors.gray[200],
  "--color-gray-300": colors.gray[300],
  "--color-gray-400": colors.gray[400],
  "--color-gray-500": colors.gray[500],
  "--color-gray-600": colors.gray[600],
  "--color-gray-700": colors.gray[700],
  "--color-gray-800": colors.gray[800],
} as CSSProperties;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: siteConfig.name,
  url: siteConfig.url,
  image: `${siteConfig.url}/logo.png`,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  description: siteConfig.description,
  inLanguage: "en",
  audience: {
    "@type": "EducationalAudience",
    educationalRole: "student",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "TemariCom",
    "Ethiopian students",
    "Ethiopian university",
    "Ethiopian tutors",
    "student marketplace Ethiopia",
    "campus lost and found",
    "university learning materials",
    "AAU",
    "ASTU",
  ],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: "/logo.png",
        width: 640,
        height: 640,
        alt: "TemariCom logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${carlito.variable} h-full antialiased`} style={colorVars}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
