import { BLOG_ARTICLES } from "@/data/blog";
import { OG_IMAGE } from "@/data/seo";
import ArticleClient from "./ArticleClient";
import { notFound } from "next/navigation";

const BASE = "https://ifdim.com";
// Дата останнього оновлення цін у статтях
const UPDATED = "2026-12-03";

export async function generateStaticParams() {
  return BLOG_ARTICLES.map(a => ({ slug: a.id }));
}

export async function generateMetadata({ params }) {
  const article = BLOG_ARTICLES.find(a => a.id === params.slug);
  if (!article) return {};
  const url = `${BASE}/blog/${article.id}`;
  // Короткі заголовки — з брендом, довгі — без, щоб Google не обрізав
  const title = article.title.length <= 52 ? `${article.title} | IFdim` : article.title;
  return {
    title: { absolute: title },
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url,
      type: "article",
      siteName: "IFdim — Нерухомість Івано-Франківська",
      locale: "uk_UA",
      publishedTime: article.date,
      modifiedTime: UPDATED,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.excerpt, images: [OG_IMAGE.url] },
    alternates: { canonical: url },
  };
}

export default function ArticlePage({ params }) {
  const article = BLOG_ARTICLES.find(a => a.id === params.slug);
  if (!article) notFound();
  const url = `${BASE}/blog/${article.id}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": article.title,
      "description": article.excerpt,
      "image": `${BASE}${OG_IMAGE.url}`,
      "datePublished": article.date,
      "dateModified": UPDATED,
      "author": { "@type": "Organization", "name": "IFdim", "url": BASE },
      "publisher": { "@type": "Organization", "name": "IFdim", "url": BASE, "logo": { "@type": "ImageObject", "url": `${BASE}/android-chrome-512x512.png` } },
      "inLanguage": "uk-UA",
      "mainEntityOfPage": url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Головна", "item": BASE },
        { "@type": "ListItem", "position": 2, "name": "Блог", "item": `${BASE}/blog` },
        { "@type": "ListItem", "position": 3, "name": article.title, "item": url },
      ],
    },
  ];

  // Схожі статті: спершу з тієї ж категорії, потім інші
  const same = BLOG_ARTICLES.filter(a => a.id !== article.id && a.category === article.category);
  const other = BLOG_ARTICLES.filter(a => a.id !== article.id && a.category !== article.category);
  const related = [...same, ...other].slice(0, 4).map(a => ({ id: a.id, title: a.title, category: a.category }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ArticleClient article={article} related={related} updated={UPDATED} />
    </>
  );
}
