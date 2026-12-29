import type { Metadata } from "next";
import {
  Fraunces,
  IBM_Plex_Sans_Arabic,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { dictionaries } from "@/content/dictionaries";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display-en",
  display: "swap",
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans-en",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: dictionaries.en.meta.title,
  description: dictionaries.en.meta.description,
  openGraph: {
    title: dictionaries.en.meta.title,
    description: dictionaries.en.meta.description,
    type: "website",
  },
};

const antiFoucScript = `
(function(){
  try {
    var cs = localStorage.getItem("color-scheme");
    if (cs === "light" || cs === "dark") {
      var m = document.querySelector('meta[name="color-scheme"]');
      if (m) m.content = cs;
      document.documentElement.setAttribute("data-theme", cs);
    }
    var loc = localStorage.getItem("portfolio-locale");
    if (loc === "ar") {
      document.documentElement.lang = "ar";
      document.documentElement.dir = "rtl";
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${fraunces.variable} ${plusJakarta.variable} ${ibmPlexArabic.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: antiFoucScript }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-[var(--accent-soft)] selection:text-[var(--text-primary)]">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
