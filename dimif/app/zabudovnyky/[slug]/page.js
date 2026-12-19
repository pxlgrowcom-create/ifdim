import { notFound } from "next/navigation";
import { DEVS, devJks, km } from "@/data/catalog";
import { metaFor } from "@/data/seo";
import { ContactForm } from "@/components/Forms";
import { wrap, h1s, h2s, ps, Crumbs, Facts, Chips, Cards, Note } from "@/components/Catalog";

export function generateStaticParams() {
  return DEVS.map(d => ({ slug: d.slug }));
}

export function generateMetadata({ params }) {
  const d = DEVS.find(x => x.slug === params.slug);
  if (!d) return {};
  const jks = devJks(d);
  return metaFor(
    `${d.name} Івано-Франківськ: новобудови та ЖК забудовника`,
    `Усі ЖК забудовника ${d.name} в Івано-Франківську: ${jks.map(j => j.title).join(", ")}. Райони, ціни, єОселя, що поруч.`.slice(0, 158),
    `/zabudovnyky/${d.slug}`
  );
}

export default function DevPage({ params }) {
  const d = DEVS.find(x => x.slug === params.slug);
  if (!d) notFound();
  const jks = devJks(d);
  const dists = [...new Map(jks.map(j => [j.district.id, j.district])).values()];
  const eo = jks.filter(j => j.eo);
  const pMin = Math.min(...dists.map(x => x.pMin)), pMax = Math.max(...dists.map(x => x.pMax));

  return (
    <article style={wrap}>
      <Crumbs items={[["Головна", "/"], ["Забудовники", "/zabudovnyky"], [d.name, `/zabudovnyky/${d.slug}`]]} />
      <h1 style={h1s}>{d.name}: новобудови в Івано-Франківську</h1>
      <p style={ps}>
        {d.full} — забудовник Івано-Франківська. На нашій карті {jks.length === 1 ? "є 1 житловий комплекс" : `є ${jks.length} житлових комплексів`} цього забудовника
        {dists.length === 1 ? ` у районі ${dists[0].name}` : ` у районах: ${dists.map(x => x.name).join(", ")}`}.
        {eo.length ? ` Під єОселю, за нашими даними, можна купити квартиру в ${eo.map(j => j.title).join(", ")}.` : ""}
      </p>
      <Facts rows={[
        ["ЖК на карті IFdim", String(jks.length)],
        ["Райони", dists.map(x => x.name).join(", ")],
        ["Ціни новобудов у цих районах", `$${pMin}–${pMax}/м²`],
        ["ЖК з єОселею (наш список)", eo.length ? String(eo.length) : "немає"],
      ]} />

      <h2 style={h2s}>ЖК {d.name} в Івано-Франківську</h2>
      <Cards items={jks.map(j => ({ href: `/jk/${j.slug}`, title: `ЖК ${j.title}`, sub: `${j.district.name} · ${km(j.toCenter)} до центру${j.eo ? " · єОселя" : ""}` }))} />

      <h2 style={h2s}>Перед покупкою квартири у забудовника {d.name}</h2>
      <p style={ps}>
        Перевірте дозвіл на будівництво і документи на землю в державних реєстрах, історію зданих будинків забудовника та тип договору, який вам пропонують.
        Покрокова інструкція — у статті «Як перевірити забудовника». Порахувати іпотеку можна в калькуляторі єОселя, а вартість ремонту — в калькуляторі ремонту.
      </p>
      <Chips links={[["/blog/yak-pereviryty-zabudovnyka", "Як перевірити забудовника"], ["/eoselia", "Калькулятор єОселя"], ["/repair", "Калькулятор ремонту"], ["/zabudovnyky", "Усі забудовники"]]} />

      <div style={{ marginTop: 40 }}>
        <ContactForm title={`Цікавлять квартири від забудовника ${d.name}?`} subtitle="Підберемо ЖК і планування під ваш бюджет. Безкоштовно." />
      </div>
      <Note>Список ЖК — за даними карти IFdim на грудень 2026 року. Актуальні ціни, черги та акредитацію під єОселю уточнюйте у відділі продажу забудовника.</Note>
    </article>
  );
}
