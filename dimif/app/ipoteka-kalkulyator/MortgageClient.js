"use client";
import { useState } from "react";
import { fmt } from "@/data/districts";

const card = { background: "#fff", borderRadius: 24, padding: "28px 24px", border: "1px solid rgba(0,0,0,.06)", boxShadow: "0 2px 12px rgba(0,0,0,.03)" };
const slider = { width: "100%", accentColor: "#2D6A4F", cursor: "pointer", height: 8, marginTop: 12 };
const lab = { fontSize: 16, fontWeight: 600, color: "#7a7a72", display: "flex", justifyContent: "space-between", alignItems: "center" };
const val = { color: "#2D6A4F", fontSize: 24, fontFamily: "Georgia, serif" };

const ann = (P, r, n) => { const m = r / 1200; return m === 0 ? P / n : P * m / (1 - Math.pow(1 + m, -n)); };
// єОселя: 10 років базова ставка, далі +3 п.п.
const eo = (L, r, years) => {
  const n = years * 12, m1 = r / 1200, p1 = ann(L, r, n);
  if (years <= 10) return [p1, p1, p1 * n];
  const bal = L * Math.pow(1 + m1, 120) - p1 * (Math.pow(1 + m1, 120) - 1) / m1;
  const p2 = ann(bal, r + 3, n - 120);
  return [p1, p2, p1 * 120 + p2 * (n - 120)];
};

function Row({ label, value, children }) {
  return <div style={{ marginBottom: 24 }}><label style={lab}>{label}<strong style={val}>{value}</strong></label>{children}</div>;
}

export default function MortgageClient() {
  const [price, setPrice] = useState(1800000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(18);
  const [years, setYears] = useState(20);
  const L = price * (1 - down / 100), n = years * 12;
  const pay = ann(L, rate, n), total = pay * n;
  const e7 = eo(L, 7, years), e3 = eo(L, 3, years);

  return (
    <section style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px 24px" }}>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginBottom: 8 }}>Іпотечний калькулятор онлайн</h1>
      <p style={{ color: "#7a7a72", fontSize: 18, marginBottom: 32 }}>Розрахуйте щомісячний платіж і переплату за іпотекою в гривнях — і порівняйте ринкову іпотеку з державною програмою єОселя під 3% або 7%.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: 24 }}>
        <div style={card}>
          <Row label="Вартість квартири" value={fmt(price) + " грн"}>
            <input type="range" min={500000} max={6000000} step={50000} value={price} onChange={e => setPrice(+e.target.value)} style={slider} />
          </Row>
          <Row label="Перший внесок" value={down + "% · " + fmt(Math.round(price * down / 100)) + " грн"}>
            <input type="range" min={10} max={70} step={5} value={down} onChange={e => setDown(+e.target.value)} style={slider} />
          </Row>
          <Row label="Ставка" value={rate + "%"}>
            <input type="range" min={1} max={30} step={0.5} value={rate} onChange={e => setRate(+e.target.value)} style={slider} />
          </Row>
          <Row label="Строк" value={years + " років"}>
            <input type="range" min={5} max={30} step={1} value={years} onChange={e => setYears(+e.target.value)} style={slider} />
          </Row>
        </div>
        <div style={{ ...card, background: "linear-gradient(145deg, #2D6A4F, #1B4332)", color: "#fff" }}>
          <div style={{ fontSize: 15, opacity: .8 }}>Платіж на місяць</div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: "clamp(36px, 6vw, 52px)", fontWeight: 800 }}>{fmt(Math.round(pay))} грн</div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", margin: "12px 0 24px", fontSize: 15 }}>
            <span>Кредит: <strong>{fmt(Math.round(L))} грн</strong></span>
            <span>Переплата: <strong>{fmt(Math.round(total - L))} грн</strong></span>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,.2)", paddingTop: 18, fontSize: 15, lineHeight: 1.8 }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>Та сама сума за єОселею:</div>
            <div>7%: {fmt(Math.round(e7[0]))} грн/міс{years > 10 ? `, з 11-го року ${fmt(Math.round(e7[1]))}` : ""} · переплата {fmt(Math.round(e7[2] - L))} грн</div>
            <div>3%: {fmt(Math.round(e3[0]))} грн/міс{years > 10 ? `, з 11-го року ${fmt(Math.round(e3[1]))}` : ""} · переплата {fmt(Math.round(e3[2] - L))} грн</div>
            <div style={{ fontSize: 13, opacity: .7, marginTop: 8 }}>єОселя: строк до 20 років, ставка зростає на 3 п.п. з 11-го року.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
