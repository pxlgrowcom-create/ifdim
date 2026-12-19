import { DEVS, devJks, JKS } from "@/data/catalog";
import { metaFor } from "@/data/seo";
import { wrap, h1s, h2s, ps, Crumbs, Cards, Chips } from "@/components/Catalog";

export const metadata = metaFor(
  "Забудовники Івано-Франківська: усі ЖК і новобудови",
  "Забудовники Івано-Франківська: blago, Ярковиця, БК Квартал, VAMBUD, Socium, Vertical, Франківський дім та інші. Їхні ЖК, райони та єОселя.",
  "/zabudovnyky"
);

export default function DevsPage() {
  return (
    <article style={wrap}>
      <Crumbs items={[["Головна", "/"], ["Забудовники", "/zabudovnyky"]]} />
      <h1 style={h1s}>Забудовники Івано-Франківська</h1>
      <p style={ps}>
        На карті IFdim — {JKS.length} житлових комплексів від {DEVS.length} забудовників Івано-Франківська. Оберіть забудовника, щоб побачити всі його ЖК, райони та комплекси під єОселю.
      </p>
      <Cards items={DEVS.map(d => { const n = devJks(d).length; return { href: `/zabudovnyky/${d.slug}`, title: d.name, sub: `${n} ЖК на карті` }; })} />
      <h2 style={h2s}>Як обрати забудовника</h2>
      <p style={ps}>
        Головне — перевірити документи: дозвіл на будівництво, право на землю і чи здавав забудовник попередні будинки вчасно. Покроково — у статті «Як перевірити забудовника».
      </p>
      <Chips links={[["/blog/yak-pereviryty-zabudovnyka", "Як перевірити забудовника"], ["/map", "Усі ЖК на карті"], ["/districts", "Порівняти райони"]]} />
    </article>
  );
}
