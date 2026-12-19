import { notFound } from "next/navigation";
import { DISTRICTS, fmt, repairAvgPerM2 } from "@/data/districts";
import { districtJks, km } from "@/data/catalog";
import { RAT, hav } from "@/data/map";
import { metaFor } from "@/data/seo";
import { ContactForm } from "@/components/Forms";
import { wrap, h1s, h2s, ps, Crumbs, Facts, Chips, Cards, Note } from "@/components/Catalog";

export function generateStaticParams() {
  return DISTRICTS.map(d => ({ slug: d.id }));
}

export function generateMetadata({ params }) {
  const d = DISTRICTS.find(x => x.id === params.slug);
  if (!d) return {};
  return metaFor(
    `${d.name}, Івано-Франківськ: ціни на квартири, новобудови, оренда`,
    `Район ${d.name} в Івано-Франківську: новобудови $${d.pMin}–${d.pMax}/м², оренда 1-кімн. ~$${d.r1k}/міс, ЖК району, школи й садочки, до центру ${km(hav([d.lat, d.lng], RAT))}.`,
    `/districts/${d.id}`
  );
}

const r100 = v => Math.round(v / 100) * 100;

export default function DistrictPage({ params }) {
  const d = DISTRICTS.find(x => x.id === params.slug);
  if (!d) notFound();
  const jks = districtJks(d);
  const avg = (d.pMin + d.pMax) / 2;
  const tot40 = avg * 40 + repairAvgPerM2(40) * 40;
  const roi = (d.r1k * 11 / tot40 * 100).toFixed(1).replace(".", ",");
  const sorted = [...DISTRICTS].sort((a, b) => (a.pMin + a.pMax) - (b.pMin + b.pMax));
  const rank = sorted.findIndex(x => x.id === d.id) + 1;
  const others = DISTRICTS.filter(x => x.id !== d.id);

  return (
    <article style={wrap}>
      <Crumbs items={[["Головна", "/"], ["Райони", "/districts"], [d.name, `/districts/${d.id}`]]} />
      <h1 style={h1s}>{d.name}, Івано-Франківськ: ціни на квартири, новобудови, оренда</h1>
      <p style={ps}>
        {d.name} — {d.desc.charAt(0).toLowerCase() + d.desc.slice(1)} Квадратний метр у новобудовах тут коштує ${d.pMin}–{d.pMax}:
        це {rank}-й за доступністю з 10 районів міста. До центру (Ратуші) — {km(hav([d.lat, d.lng], RAT))}.
      </p>
      <Facts rows={[
        ["Ціна м² у новобудовах", `$${d.pMin}–${d.pMax}`],
        ["1-кімн. 40 м²", `$${fmt(r100(d.pMin * 40))}–${fmt(r100(d.pMax * 40))}`],
        ["2-кімн. 65 м²", `$${fmt(r100(d.pMin * 65))}–${fmt(r100(d.pMax * 65))}`],
        ["Оренда 1 / 2 / 3-кімн.", `$${d.r1k} / $${d.r2k} / $${d.r3k} на міс`],
        ["ROI оренди 1-кімн. (з ремонтом і меблями)", `~${roi}%`],
        ["Шкіл / садочків у районі", `${d.schools} / ${d.kg}`],
        ["Транспорт · зелень · тиша", `${d.transport}/10 · ${d.green}/10 · ${d.quiet}/10`],
      ]} />

      <h2 style={h2s}>Новобудови району {d.name}</h2>
      {jks.length ? <>
        <p style={ps}>На карті IFdim у районі {d.name} — {jks.length} ЖК{jks.some(j => j.eo) ? `, з них під єОселю: ${jks.filter(j => j.eo).map(j => j.title).join(", ")}` : ""}.</p>
        <Cards items={jks.map(j => ({ href: `/jk/${j.slug}`, title: `ЖК ${j.title}`, sub: `${j.dev.name}${j.eo ? " · єОселя" : ""}` }))} />
      </> : <p style={ps}>Окремих ЖК цього району на нашій карті поки немає — подивіться сусідні райони або всю карту новобудов.</p>}

      <h2 style={h2s}>Оренда квартир у районі {d.name}</h2>
      <p style={ps}>
        Однокімнатна квартира тут здається в середньому за ${d.r1k} на місяць, двокімнатна — за ${d.r2k}, трикімнатна — за ${d.r3k}.
        Якщо купувати однокімнатну 40 м² під оренду, з урахуванням ремонту під ключ і меблів дохідність становить близько {roi}% річних.
      </p>
      <Chips links={[["/investor", "Калькулятор інвестора"], ["/eoselia", "Калькулятор єОселя"], ["/repair", "Калькулятор ремонту"], ["/map", "Карта новобудов"]]} />

      <h2 style={h2s}>Інші райони Івано-Франківська</h2>
      <Chips links={others.map(x => [`/districts/${x.id}`, `${x.name} · $${x.pMin}–${x.pMax}/м²`])} />

      <div style={{ marginTop: 40 }}>
        <ContactForm title={`Шукаєте квартиру в районі ${d.name}?`} subtitle="Підберемо ЖК і планування під ваш бюджет. Безкоштовно." />
      </div>
      <Note>Ціни та оренда — середні по району станом на грудень 2026 року. Оцінки транспорту, зелені й тиші — порівняльні оцінки IFdim між районами міста.</Note>
    </article>
  );
}
