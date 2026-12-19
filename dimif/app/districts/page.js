import DistrictsClient from "./DistrictsClient";
import { pageMeta } from "@/data/seo";
import SeoText from "@/components/SeoText";
import { DISTRICTS } from "@/data/districts";
import { wrap, h2s, Cards } from "@/components/Catalog";

export const metadata = pageMeta("districts");

export default function DistrictsPage() {
  return (
    <>
      <DistrictsClient />
      <section style={{ ...wrap, paddingBottom: 0 }}>
        <h2 style={h2s}>Кожен район детально</h2>
        <Cards items={DISTRICTS.map(d => ({ href: `/districts/${d.id}`, title: d.name, sub: `$${d.pMin}–${d.pMax}/м² · оренда 1к ~$${d.r1k}` }))} />
      </section>
      <SeoText page="districts" />
    </>
  );
}
