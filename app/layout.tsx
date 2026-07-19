import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const ranade = localFont({
  src: [
    {
      path: "../public/fonts/Ranade-Variable.woff2",
      weight: "100 700",
      style: "normal",
    },
    {
      path: "../public/fonts/Ranade-VariableItalic.woff2",
      weight: "100 700",
      style: "italic",
    },
  ],
  variable: "--font-ranade",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dolinaé — Natural lemonade that elevates your everyday performance",
  description:
    "Real fruit. Wildflower honey. No compromises. Dolinaé is naturally functional lemonade, pressed and bottled in the valleys of Slovenia.",
  openGraph: {
    title: "Dolinaé",
    description:
      "Natural lemonade that elevates your everyday performance.",
    images: ["/film/poster.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#F3EAD8",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={ranade.variable}>
      <body className="grain">{children}</body>
    </html>
  );
}
