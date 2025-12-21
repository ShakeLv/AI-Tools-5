import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AI Tools Directory | Discover the Best AI Tools",
  description:
    "Explore our curated collection of cutting-edge AI tools for text generation, image creation, coding, audio, video, and productivity.",
  keywords: ["AI tools", "artificial intelligence", "machine learning", "productivity", "automation"],
  openGraph: {
    title: "AI Tools Directory | Discover the Best AI Tools",
    description:
      "Explore our curated collection of cutting-edge AI tools for text generation, image creation, coding, audio, video, and productivity.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Tools Directory | Discover the Best AI Tools",
    description:
      "Explore our curated collection of cutting-edge AI tools for text generation, image creation, coding, audio, video, and productivity.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

