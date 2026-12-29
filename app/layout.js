import { GoogleTagManager } from "@next/third-parties/google";
import localFont from "next/font/local";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import AmbientSpotlight from "./components/helper/ambient-spotlight";
import ScrollToTop from "./components/helper/scroll-to-top";
import AmbientBackground from "./components/layout/ambient-background";
import Navbar from "./components/navbar";
import PortfolioChatbot from "./components/chatbot/portfolio-chatbot";
import "./css/card.scss";
import "./css/globals.scss";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  weight: "500 700",
  style: "normal",
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "400 500",
  style: "normal",
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://portfolio-five-black-83.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: "Portfolio of Atul - AI/ML Engineer and Full-Stack Developer",
  description:
    "Portfolio of Atul, a B.Tech Computer Science student focused on AI/ML, data science, full-stack web development, civic-tech, and agricultural intelligence.",
  openGraph: {
    title: "Portfolio of Atul - AI/ML Engineer & Full-Stack Developer",
    description:
      "Explore Atul's projects, skills, and experience in AI/ML, data science, and full-stack web development.",
    url: "https://portfolio-five-black-83.vercel.app",
    siteName: "Atul Portfolio",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Portfolio of Atul - AI/ML Engineer & Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio of Atul - AI/ML Engineer & Full-Stack Developer",
    description:
      "Explore Atul's projects, skills, and experience in AI/ML, data science, and full-stack web development.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Atul",
  jobTitle: "AI/ML Engineer & Full-Stack Developer",
  url: "https://portfolio-five-black-83.vercel.app/",
  sameAs: [
    "https://github.com/atul87",
    "https://www.linkedin.com/in/atulatul87",
    "https://www.geeksforgeeks.org/profile/atul8756",
    "https://leetcode.com/u/Atul9876/",
    "https://www.hackerrank.com/profile/atulverma15704",
    "https://www.naukri.com/code360/profile/AtulCodeWizard",
    "https://www.researchgate.net/profile/Atul-Atul-10?ev=hdr_xprf",
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Full-Stack Web Development",
    "Python",
    "Flask",
    "React",
    "Next.js",
    "TensorFlow",
    "Scikit-learn",
    "MongoDB",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </head>
      <body className="font-sans relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <AmbientBackground />
        <AmbientSpotlight />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[var(--accent-primary)] focus:text-[var(--accent-ink)] focus:font-bold focus:rounded-md focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="relative z-10 min-h-screen w-full">
          {children}
        </main>
        <ScrollToTop />
        <Footer />
        <PortfolioChatbot />
      </body>
      {process.env.NEXT_PUBLIC_GTM ? <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} /> : null}
    </html>
  );
}
