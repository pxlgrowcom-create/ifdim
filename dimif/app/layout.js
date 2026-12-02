import './globals.css';
import { SCHEMA_ORG } from '@/data/seo';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = {
  title: "Купити квартиру Івано-Франківськ 2027 | Новобудови, ціни, райони — IFdim",
  description: "Купити квартиру в Івано-Франківську: порівняння 10 районів, 38 новобудов від забудовників blago, Квартал, Ярковиця. Калькулятор єОселя, ціни від $720/м².",
  keywords: "купити квартиру івано-франківськ, новобудови івано-франківськ, єОселя івано-франківськ, райони івано-франківська",
  openGraph: {
    title: "Купити квартиру в Івано-Франківську — новобудови, ціни, райони | IFdim",
    description: "38 новобудов, 10 районів, калькулятор єОселя. Порівняй ціни від $720/м².",
    url: "https://ifdim.com",
    siteName: "IFdim — Нерухомість Івано-Франківська",
    locale: "uk_UA",
    type: "website",
  },
  robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  alternates: { canonical: "https://ifdim.com" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {

  return (
    <html lang="uk">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_ORG) }}
        />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
