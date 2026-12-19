import BankPage, { bankMeta } from "@/components/BankPage";
import { metaFor } from "@/data/seo";

const [t, d] = bankMeta("pryvatbank");
export const metadata = metaFor(t, d, "/eoselia/pryvatbank");

export default function Page() {
  return <BankPage slug="pryvatbank" />;
}
