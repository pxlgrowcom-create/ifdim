import RepairClient from "./RepairClient";
import { pageMeta } from "@/data/seo";
import SeoText from "@/components/SeoText";

export const metadata = pageMeta("repair");

export default function RepairPage() {
  return (
    <>
      <RepairClient />
      <SeoText page="repair" />
    </>
  );
}
