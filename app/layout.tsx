
import type { Metadata } from "next";
import { Geist, Geist_Mono, Bricolage_Grotesque, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { PrefsProvider } from "@/lib/prefs";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
});

const bangla = Hind_Siliguri({
  variable: "--font-bn",
  subsets: ["bengali"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Saad Hossain | Full Stack Developer",
  description:
    "Saad Hossain's personal portfolio showcasing web development skills and projects.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} ${bangla.variable} h-full antialiased`}
    >
      <body cz-shortcut-listen="true" className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <PrefsProvider>
            <div className="aurora" aria-hidden><i /><i /><i /></div>
            {children}
          </PrefsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
