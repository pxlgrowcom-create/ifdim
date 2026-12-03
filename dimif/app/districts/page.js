import DistrictsClient from "./DistrictsClient";
import { pageMeta } from "@/data/seo";
import SeoText from "@/components/SeoText";

export const metadata = pageMeta("districts");

export default function DistrictsPage() {
  return (
    <>
      <DistrictsClient />
      <SeoText page="districts" />
    </>
  );
}
