import { notFound } from "next/navigation";
import { JKS, devJks, districtJks, eoPay, km } from "@/data/catalog";
import { fmt } from "@/data/districts";
import { metaFor } from "@/data/seo";
import { ContactForm } from "@/components/Forms";
import { wrap, h1s, h2s, ps, Crumbs, Facts, Chips, Cards, Note } from "@/components/Catalog";

export function generateStaticParams() {
  return JKS.map(j => ({ slug: j.slug }));
}

export function generateMetadata({ params }) {
  const j = JKS.find(x => x.slug === params.slug);
  if (!j) return {};
  const d = j.district;
  return metaFor(
    `ЖК ${j.title} Івано-Франківськ: ціни, район, що поруч`,
    `ЖК ${j.title} від ${j.dev.name} у районі ${d.name}: ціни новобудов $${d.pMin}–${d.pMax}/м², ${km(j.toCenter)} до центру, садочки й ліцеї поруч${j.eo ? ", єОселя" : ""}.`,
    `/jk/${j.slug}`
  );
}

const list = arr => arr.map(x => `${x.n} (${km(x.m)})`).join(", ");

export default function JkPage({ params }) {
  const j = JKS.find(x => x.slug === params.slug);
  if (!j) notFound();
  const d = j.district;
  const avg = (d.pMin + d.pMax) / 2;
  const p40 = [Math.round(d.pMin * 40 / 100) * 100, Math.round(d.pMax * 40 / 100) * 100];
  const p65 = [Math.round(d.pMin * 65 / 100) * 100, Math.round(d.pMax * 65 / 100) * 100];
  const price40 = Math.round(avg * 40 / 100) * 100;
  const [e7a, e7b] = eoPay(price40, 7), [e3a, e3b] = eoPay(price40, 3);
  const sameDev = devJks(j.dev).filter(x => x.slug !== j.slug);
  const sameDist = districtJks(d).filter(x => x.slug !== j.slug && x.dev.slug !== j.dev.slug);

  return (
    <article style={wrap}>
      <Crumbs items={[["Головна", "/"], ["Новобудови", "/map"], [`ЖК ${j.title}`, `/jk/${j.slug}`]]} />
      <h1 style={h1s}>ЖК {j.title}, Івано-Франківськ</h1>
      <p style={ps}>
        ЖК {j.title} — житловий комплекс забудовника {j.dev.full} у районі {d.name} Івано-Франківська, {km(j.toCenter)} від центру міста (Ратуші).
        {j.eo ? " Комплекс є в нашому списку ЖК, де купують квартири за програмою єОселя." : ""} Нижче — ціни в районі, інфраструктура поруч і скільки коштуватиме квартира з іпотекою.
      </p>

      <Facts rows={[
        ["Забудовник", j.dev.name],
        ["Район", d.name],
        ["Ціни новобудов у районі", `$${d.pMin}–${d.pMax}/м²`],
        ["До центру", km(j.toCenter)],
        ["Оренда 1-кімн. у районі", `~$${d.r1k}/міс`],
        ["єОселя", j.eo ? "є в нашому списку" : "немає в нашому списку — уточнюйте"],
      ]} />

      <h2 style={h2s}>Скільки коштує квартира в ЖК {j.title}</h2>
      <p style={ps}>
        Орієнтовно, за середніми цінами новобудов у районі {d.name}: однокімнатна 40 м² — ${fmt(p40[0])}–{fmt(p40[1])}, двокімнатна 65 м² — ${fmt(p65[0])}–{fmt(p65[1])}.
        Точна ціна залежить від поверху, планування та черги будівництва — її варто уточнити у відділі продажу {j.dev.name}.
      </p>
      <p style={ps}>
        З іпотекою єОселя квартира за ${fmt(price40)} (внесок 20%) коштуватиме ${e7a}/міс під 7% (з 11-го року ${e7b}) або ${e3a}/міс під 3% (далі ${e3b}).
        Ремонт під ключ з меблями для 40 м² — ще близько $26–33 тисяч.
      </p>
      <Chips links={[["/eoselia", "Порахувати єОселю"], ["/repair", "Порахувати ремонт"], ["/investor", "Дохідність під оренду"]]} />

      <h2 style={h2s}>Що поруч із ЖК {j.title}</h2>
      <p style={ps}>
        <strong>Садочки в радіусі 1 км:</strong> {j.kg.length ? list(j.kg) : "у нашій базі комунальних садочків поруч немає"}.
      </p>
      <p style={ps}>
        <strong>Ліцеї в радіусі 1 км:</strong> {j.lyc.length ? list(j.lyc) : "у нашій базі ліцеїв поруч немає"}.
      </p>
      <p style={ps}>
        <strong>Університети в радіусі 2 км:</strong> {j.uni.length ? list(j.uni) : "немає — до найближчого понад 2 км"}.
      </p>
      <p style={ps}>{d.name}: {d.desc}</p>
      <Chips links={[[`/districts/${d.id}`, `Район ${d.name} детально`], ["/map", "Усі ЖК на карті"]]} />

      {sameDev.length > 0 && <>
        <h2 style={h2s}>Інші ЖК {j.dev.name}</h2>
        <Cards items={sameDev.map(x => ({ href: `/jk/${x.slug}`, title: `ЖК ${x.title}`, sub: `${x.district.name}${x.eo ? " · єОселя" : ""}` }))} />
      </>}
      {sameDist.length > 0 && <>
        <h2 style={h2s}>Інші новобудови району {d.name}</h2>
        <Cards items={sameDist.map(x => ({ href: `/jk/${x.slug}`, title: `ЖК ${x.title}`, sub: `${x.dev.name}${x.eo ? " · єОселя" : ""}` }))} />
      </>}
      <Chips links={[[`/zabudovnyky/${j.dev.slug}`, `Усі ЖК ${j.dev.name}`], ["/blog/yak-pereviryty-zabudovnyka", "Як перевірити забудовника"]]} />

      <div style={{ marginTop: 40 }}>
        <ContactForm title={`Цікавить ЖК ${j.title}?`} subtitle="Підкажемо ціни, планування та умови єОселі. Безкоштовно." />
      </div>
      <Note>Ціни — середні для новобудов району станом на грудень 2026 року, відстані — по прямій. Наявність квартир, ціни та акредитацію під єОселю уточнюйте у забудовника і банку.</Note>
    </article>
  );
}
