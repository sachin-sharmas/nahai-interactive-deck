import localFont from "next/font/local";
import "./globals.css";

/* To change the typefaces, swap these files (or use next/font/google) and keep the variable names. */
const display = localFont({ src: "./fonts/cormorant.woff2", weight: "300 700", variable: "--font-display-file" });
const text = localFont({ src: "./fonts/hanken.woff2", weight: "100 900", variable: "--font-text-file" });

export const metadata = {
  title: "Nahai for Align Real Estate",
  description: "Confidential discussion draft, December 2026",
  robots: { index: false, follow: false },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#10272d" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
