import type { Metadata, Viewport } from "next";
import { Cinzel, Montserrat } from "next/font/google";
import { BUSINESS, SITE_URL } from "@/lib/site";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-cinzel",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

const title = "IMPERIO Barber Studio | Barbería en Comas, Lima";
const description =
  "IMPERIO Barber Studio: barbería en Av. Micaela Bastidas 299, Comas, Lima. Cortes, degradados, barba, afeitado con navaja y toalla caliente. Reserva tu cita por WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | IMPERIO Barber Studio",
  },
  description,
  applicationName: BUSINESS.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/",
    siteName: BUSINESS.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-PE" className={`${cinzel.variable} ${montserrat.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-oro focus:px-5 focus:py-3 focus:font-semibold focus:text-negro"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
