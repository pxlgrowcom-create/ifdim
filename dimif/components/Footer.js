import Link from "next/link";
import I from "./Icons";
import { DISTRICTS } from "@/data/districts";

// Посилання в підвалі: допомагають Google знайти всі розділи сайту
const COLS = [
  ["Райони", DISTRICTS.map(d => [`/districts/${d.id}`, d.name])],
  ["Новобудови", [["/map", "Карта новобудов"], ["/zabudovnyky", "Забудовники"], ["/zabudovnyky/blago", "blago"], ["/zabudovnyky/yarkovytsia", "Ярковиця"], ["/zabudovnyky/vambud", "VAMBUD"], ["/blog/yak-pereviryty-zabudovnyka", "Як перевірити забудовника"]]],
  ["єОселя", [["/eoselia", "Калькулятор єОселя"], ["/eoselia/viyskovi", "Для військових і УБД (3%)"], ["/eoselia/vpo", "Для ВПО (7%)"], ["/eoselia/umovy", "Умови програми"], ["/eoselia/pryvatbank", "єОселя ПриватБанк"], ["/eoselia/oschadbank", "єОселя Ощадбанк"], ["/ipoteka-kalkulyator", "Іпотечний калькулятор"]]],
  ["Ремонт та інвестиції", [["/repair", "Калькулятор ремонту"], ["/blog/remont-skilky", "Ціни на ремонтні роботи"], ["/investor", "Калькулятор інвестора"], ["/blog", "Блог"]]],
];
const a = { color: "#7a7a72", textDecoration: "none", fontSize: 14, lineHeight: 2 };

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(0,0,0,.06)", padding: "36px 24px 28px", color: "#aaa", fontSize: 14 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto 28px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 24 }}>
        {COLS.map(([t, links]) => (
          <div key={t}>
            <div style={{ fontWeight: 700, color: "#1a1a1a", marginBottom: 6 }}>{t}</div>
            {links.map(([href, text]) => <div key={href}><Link href={href} style={a}>{text}</Link></div>)}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <div style={{
          width: 24, height: 24, borderRadius: 6,
          background: "linear-gradient(135deg, #2D6A4F, #40916C)",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
        }}>
          {I.home(14, "#fff")}
        </div>
        <span style={{ fontFamily: "Georgia, serif", color: "#2D6A4F", fontSize: 18, fontWeight: 800 }}>IFdim</span>
        <span style={{ color: "#ccc" }}>·</span>
        Нерухомість Івано-Франківська © 2027
      </div>
    </footer>
  );
}
