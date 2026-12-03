import Link from "next/link";

export const metadata = {
  title: { absolute: "Сторінку не знайдено — IFdim" },
  description: "Такої сторінки немає. Перейдіть на головну або в розділи сайту IFdim.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

const LINKS = [["/", "Головна"], ["/districts", "Райони"], ["/eoselia", "єОселя"], ["/repair", "Ремонт"], ["/map", "Карта новобудов"], ["/blog", "Блог"]];

export default function NotFound() {
  return (
    <section style={{ maxWidth: 700, margin: "0 auto", padding: "80px 24px", textAlign: "center" }}>
      <div style={{ fontFamily: "Georgia, serif", fontSize: 72, fontWeight: 800, color: "#2D6A4F" }}>404</div>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: 32, fontWeight: 800, margin: "8px 0 12px" }}>Сторінку не знайдено</h1>
      <p style={{ color: "#777", fontSize: 17, marginBottom: 28 }}>Можливо, посилання застаріло. Оберіть потрібний розділ:</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
        {LINKS.map(([h, t]) => (
          <Link key={h} href={h} style={{ padding: "10px 18px", borderRadius: 999, background: "rgba(45,106,79,.08)", color: "#2D6A4F", fontWeight: 600, textDecoration: "none" }}>{t}</Link>
        ))}
      </div>
    </section>
  );
}
