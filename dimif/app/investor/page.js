import InvestorClient from "./InvestorClient";
import { pageMeta } from "@/data/seo";
import SeoText from "@/components/SeoText";

export const metadata = pageMeta("investor");

export default function InvestorPage() {
  return (
    <>
      <InvestorClient />
      <SeoText page="investor" />
    </>
  );
}
