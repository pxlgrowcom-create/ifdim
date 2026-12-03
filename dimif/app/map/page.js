import MapClient from "./MapClient";
import { pageMeta } from "@/data/seo";
import SeoText from "@/components/SeoText";

export const metadata = pageMeta("map");

export default function MapPage() {
  return (
    <>
      <MapClient />
      <SeoText page="map" />
    </>
  );
}
