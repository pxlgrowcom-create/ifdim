import MapClient from "./MapClient";
import { pageMeta } from "@/data/seo";
import SeoText from "@/components/SeoText";
import { JKS, DEVS, devJks } from "@/data/catalog";
import { wrap, h2s, Cards, Chips } from "@/components/Catalog";

export const metadata = pageMeta("map");

export default function MapPage() {
  return (
    <>
      <MapClient />
      <SeoText page="map" />
      <section style={{ ...wrap, paddingTop: 0 }}>
        <h2 style={h2s}>Усі ЖК Івано-Франківська</h2>
        <Cards items={JKS.map(j => ({ href: `/jk/${j.slug}`, title: `ЖК ${j.title}`, sub: `${j.dev.name} · ${j.district.name}${j.eo ? " · єОселя" : ""}` }))} />
        <h2 style={h2s}>Забудовники</h2>
        <Chips links={DEVS.map(d => [`/zabudovnyky/${d.slug}`, `${d.name} (${devJks(d).length})`])} />
      </section>
    </>
  );
}
