import EoseliaClient from "./EoseliaClient";
import { pageMeta } from "@/data/seo";
import SeoText from "@/components/SeoText";

export const metadata = pageMeta("eoselia");

export default function EoseliaPage() {
  return (
    <>
      <EoseliaClient />
      <SeoText page="eoselia" />
    </>
  );
}
