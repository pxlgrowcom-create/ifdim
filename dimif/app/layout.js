import './globals.css';
import { SCHEMA_ORG, SEO, OG_IMAGE } from '@/data/seo';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = {
  metadataBase: new URL("https://ifdim.com"),
  title: SEO.home.title,
  description: SEO.home.description,
  keywords: SEO.home.keywords,
  openGraph: {
    title: SEO.home.title,
    description: SEO.home.description,
    url: "https://ifdim.com",
    siteName: "IFdim — Нерухомість Івано-Франківська",
    locale: "uk_UA",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: SEO.home.title, description: SEO.home.description, images: [OG_IMAGE.url] },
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
