import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const display = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://seguramais.vercel.app"),
  title: "SeguraMais | Consultoria em Segurança do Trabalho",
  description:
    "Consultoria especializada em Segurança e Saúde do Trabalho para empresas mais seguras, conformes e preparadas.",
  icons: { icon: "/icon.png", shortcut: "/icon.png" },
  openGraph: {
    title: "SeguraMais | Consultoria em Segurança do Trabalho",
    description: "Protegemos pessoas. Fortalecemos negócios.",
    type: "website",
    locale: "pt_BR",
    images: ["/referencia-seguranca.jpeg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#042b1d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${display.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
