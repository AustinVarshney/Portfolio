import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Austin Varshney",
  description: "Full-stack developer passionate about creating exceptional digital experiences through innovative web development and creative design.",
  keywords: ["Full Stack Developer", "React", "Next.js", "TypeScript", "Node.js", "Web Development"],
  authors: [{ name: "Austin Varshney" }],
  creator: "Austin Varshney",
  metadataBase: new URL("https://austinvarshney.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://austinvarshney.com",
    siteName: "Austin Varshney Portfolio",
    title: "Austin Varshney - Full Stack Developer",
    description: "Full-stack developer creating exceptional digital experiences",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Austin Varshney Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@austinvarshney",
    creator: "@austinvarshney",
    title: "Austin Varshney - Full Stack Developer",
    description: "Full-stack developer creating exceptional digital experiences",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
