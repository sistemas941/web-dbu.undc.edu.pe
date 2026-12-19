import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { site } from "@/data/site";
import { RevealObserver } from "@/components/RevealObserver";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – UNDC`,
    template: `%s · DBU UNDC`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} – UNDC`,
    description: site.description,
    locale: "es_PE",
    type: "website",
    images: ["/images/logo-dbu.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#2462c4",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={poppins.variable} data-scroll-behavior="smooth">
      <body>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
