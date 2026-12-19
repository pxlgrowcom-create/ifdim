import Link from "next/link";

// Спільні блоки для сторінок ЖК, забудовників і районів (рендеряться на сервері)
const BASE = "https://ifdim.com";

export const wrap = { maxWidth: 900, margin: "0 auto", padding: "32px 24px 64px" };
export const h1s = { fontFamily: "Georgia, serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, lineHeight: 1.15, margin: "8px 0 14px" };
export const h2s = { fontFamily: "Georgia, serif", fontSize: "clamp(21px, 3vw, 27px)", fontWeight: 800, margin: "36px 0 14px" };
export const ps = { fontSize: 16, lineHeight: 1.75, color: "#444", marginBottom: 14 };

export function Crumbs({ items }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: BASE + href })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav style={{ fontSize: 14, color: "#999", display: "flex", flexWrap: "wrap", gap: 6 }}>
        {items.map(([name, href], i) => (
          <span key={href}>
            {i < items.length - 1 ? <Link href={href} style={{ color: "#2D6A4F", textDecoration: "none" }}>{name}</Link> : <span>{name}</span>}
            {i < items.length - 1 && <span style={{ margin: "0 6px" }}>›</span>}
          </span>
        ))}
      </nav>
    </>
  );
}

export function Facts({ rows }) {
  return (
    <div style={{ background: "linear-gradient(145deg, #F8F6F0, #F0EDE5)", borderRadius: 20, padding: "8px 22px", border: "1px solid rgba(0,0,0,.04)", margin: "18px 0" }}>
      {rows.map(([k, v], i) => (
        <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "12px 0", borderBottom: i < rows.length - 1 ? "1px solid rgba(0,0,0,.06)" : "none", fontSize: 16 }}>
          <span style={{ color: "#7a7a72" }}>{k}</span>
          <strong style={{ textAlign: "right" }}>{v}</strong>
        </div>
      ))}
    </div>
  );
}

export function Chips({ links }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, margin: "10px 0 6px" }}>
      {links.map(([href, text]) => (
        <Link key={href + text} href={href} style={{ padding: "8px 16px", borderRadius: 999, background: "rgba(45,106,79,.07)", color: "#2D6A4F", fontSize: 14, fontWeight: 600, textDecoration: "none" }}>{text}</Link>
      ))}
    </div>
  );
}

export function Cards({ items }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: 12, margin: "12px 0" }}>
      {items.map(it => (
        <Link key={it.href} href={it.href} style={{ display: "block", padding: "16px 18px", borderRadius: 16, background: "#fff", border: "1px solid rgba(0,0,0,.06)", textDecoration: "none", color: "#1a1a1a" }}>
          <span style={{ display: "block", fontSize: 17, fontWeight: 700, marginBottom: 4 }}>{it.title}</span>
          <span style={{ fontSize: 14, color: "#7a7a72" }}>{it.sub}</span>
        </Link>
      ))}
    </div>
  );
}

export function Note({ children }) {
  return <p style={{ fontSize: 13, color: "#999", lineHeight: 1.6, marginTop: 24 }}>{children}</p>;
}
