import { Anton, Inter, Instrument_Serif, Inter_Tight } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

// High-contrast serif for the Statement headline's lime words.
const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Bold grotesk for the rest of the Statement headline.
const interTight = Inter_Tight({
  variable: "--font-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Chanheng — Portfolio",
  description:
    "Computer Science & Engineering student and aspiring full-stack developer.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${anton.variable} ${instrumentSerif.variable} ${interTight.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
