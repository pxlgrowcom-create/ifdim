"use client";
import { useState } from "react";
import { fmt } from "@/data/districts";
import { SL, Chip } from "@/components/UI";
import { ContactForm } from "@/components/Forms";
import I from "@/components/Icons";

const card = { background: "#fff", borderRadius: 24, padding: "28px 24px", border: "1px solid rgba(0,0,0,.06)", boxShadow: "0 2px 12px rgba(0,0,0,.03)" };
const infoB = { background: "linear-gradient(145deg, #F8F6F0, #F0EDE5)", borderRadius: 20, padding: 24, border: "1px solid rgba(0,0,0,.04)" };
const slider = { width: "100%", accentColor: "#2D6A4F", cursor: "pointer", height: 8, marginTop: 12 };
const panelBg = { background: "linear-gradient(145deg, #2D6A4F, #1B4332)", borderRadius: 24, color: "#fff", position: "relative", overflow: "hidden" };
const panelGlow = <div style={{ position: "absolute", top: -60, right: -60, width: 180, height: 180, borderRadius: "50%", background: "rgba(82,183,136,.15)", pointerEvents: "none" }} />;

// Курс для перерахунку в гривні (кредит видається в гривнях)
const UAH = 45;

export default function EoseliaClient({ defRate = 7, h1, intro }) {
  const [eoP, setEoP] = useState(33000);
  const [eoR, setEoR] = useState(defRate);
  const [eoD, setEoD] = useState(20);
  // єОселя: перші 10 років базова ставка (3% або 7%), з 11-го року +3 п.п. (6% або 10%)
  const eoDown = Math.round(eoP * eoD / 100), eoLoan = eoP - eoDown;
  const ann = (P, r, n) => { const m = r / 1200; return P * m / (1 - Math.pow(1 + m, -n)); };
  const m1 = eoR / 1200, p1 = ann(eoLoan, eoR, 240);
  const bal10 = eoLoan * Math.pow(1 + m1, 120) - p1 * (Math.pow(1 + m1, 120) - 1) / m1;
  const p2 = ann(bal10, eoR + 3, 120);
  const eoPay = Math.round(p1), eoPay2 = Math.round(p2), eoTot = Math.round(p1 * 120 + p2 * 120);

  return (
    <section style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px 60px" }}>
      <SL iconKey="calculator" text="єОселя 2027" />
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginBottom: 8 }}>{h1 || "Калькулятор єОселя: розрахунок платежу та умови"}</h1>
      <p style={{ color: "#7a7a72", fontSize: 18, marginBottom: 32 }}>{intro || "Державна іпотека під 3% (військові, ветерани, медики, педагоги, науковці) або 7% (ВПО та інші громадяни без власного житла). З 11-го року ставка зростає на 3 п.п. — калькулятор це враховує. Ставки однакові в Ощадбанку, ПриватБанку, Укргазбанку та інших банках-партнерах."}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: 28 }}>
        <div style={card}>
          <div style={{ marginBottom: 28 }}>
            <label style={{ fontSize: 16, fontWeight: 600, color: "#7a7a72", display: "flex", justifyContent: "space-between", alignItems: "center" }}>Вартість квартири<strong style={{ color: "#2D6A4F", fontSize: 26, fontFamily: "Georgia, serif" }}>${fmt(eoP)}</strong></label>
            <input type="range" min={12000} max={85000} step={1000} value={eoP} onChange={e => setEoP(+e.target.value)} style={slider} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#bbb", marginTop: 6 }}><span>$12 000</span><span>$85 000</span></div>
          </div>
          <div style={{ marginBottom: 28 }}>
            <label style={{ fontSize: 16, fontWeight: 600, color: "#7a7a72", display: "flex", justifyContent: "space-between", alignItems: "center" }}>Перший внесок<strong style={{ color: "#2D6A4F", fontSize: 26, fontFamily: "Georgia, serif" }}>{eoD}%</strong></label>
            <input type="range" min={10} max={50} step={5} value={eoD} onChange={e => setEoD(+e.target.value)} style={slider} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#bbb", marginTop: 6 }}><span>10% (до 25 років)</span><span>50%</span></div>
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: 16, fontWeight: 600, color: "#7a7a72", display: "block", marginBottom: 12 }}>Категорія:</label>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Chip active={eoR === 3} onClick={() => setEoR(3)}>3% — військові, ветерани, медики, педагоги, науковці</Chip>
              <Chip active={eoR === 7} onClick={() => setEoR(7)}>7% — ВПО та всі без власного житла</Chip>
            </div>
          </div>
          <div style={infoB}>
            {[["Перший внесок (" + eoD + "%)", "$" + fmt(eoDown) + " ≈ " + fmt(eoDown * UAH) + " грн"], ["Сума кредиту", "$" + fmt(eoLoan) + " ≈ " + fmt(eoLoan * UAH) + " грн"], ["Ставка / Термін", eoR + "% → " + (eoR + 3) + "% / 20 років"]].map(([l, v], i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: i < 2 ? 14 : 0, fontSize: 17, padding: "4px 0" }}><span style={{ color: "#7a7a72" }}>{l}</span><strong>{v}</strong></div>
            ))}
          </div>
          <div style={{ ...panelBg, padding: "32px 24px", marginTop: 28 }}>
            {panelGlow}
            <div style={{ display: "flex", justifyContent: "space-around", textAlign: "center", flexWrap: "wrap", gap: 20, position: "relative", zIndex: 1 }}>
              {[[eoPay, "платіж/міс, роки 1–10"], [eoPay2, "платіж/міс, роки 11–20"], [eoTot - eoLoan, "переплата за 20 років"]].map(([v, l], i) => (
                <div key={i}><div style={{ fontFamily: "Georgia, serif", fontSize: "clamp(30px, 5vw, 44px)", fontWeight: 800, lineHeight: 1 }}>${fmt(v)}</div><div style={{ fontSize: 14, opacity: .85, marginTop: 6 }}>≈ {fmt(v * UAH)} грн</div><div style={{ fontSize: 14, opacity: .7, marginTop: 4 }}>{l}</div></div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ ...card, alignSelf: "start" }}>
          <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(145deg, #f0fdf4, #dcfce7)", display: "flex", alignItems: "center", justifyContent: "center" }}>{I.fileText(20, "#2D6A4F")}</div>
            Акредитовані ЖК
          </div>
          {[["blago", "Manhattan UP · Family Plaza · Comfort Park · Comfort Lite · Comfort House · U ONE"], ["Kvartal", "ЖК Імперія"], ["Банки", "Ощадбанк · ПриватБанк · Глобус · Укргазбанк · Sky Bank · Sense Bank · Таскомбанк"], ["Ліміти", "52,5 м² на 1 особу · 73,5 м² на 2–3 особи (+21 м² на кожного наступного, макс. 115,5 м²) · ціна м² — у межах регіонального ліміту"]].map(([t, d], i) => (
            <div key={i} style={{ padding: "16px 0", borderBottom: i < 3 ? "1px solid rgba(0,0,0,.06)" : "none" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#2D6A4F", marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>{t}</div>
              <div style={{ fontSize: 15, color: "#555", lineHeight: 1.6 }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 40, maxWidth: 720, margin: "48px auto 0" }}>
        <ContactForm title="Потрібна допомога з єОселя?" subtitle="Консультація по програмі, підбір ЖК та банку. Безкоштовно." />
      </div>
    </section>
  );
}
