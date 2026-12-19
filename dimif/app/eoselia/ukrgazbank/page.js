import BankPage, { bankMeta } from "@/components/BankPage";
import { metaFor } from "@/data/seo";

const [t, d] = bankMeta("ukrgazbank");
export const metadata = metaFor(t, d, "/eoselia/ukrgazbank");

export default function Page() {
  return <BankPage slug="ukrgazbank" />;
}
