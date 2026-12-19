import BankPage, { bankMeta } from "@/components/BankPage";
import { metaFor } from "@/data/seo";

const [t, d] = bankMeta("oschadbank");
export const metadata = metaFor(t, d, "/eoselia/oschadbank");

export default function Page() {
  return <BankPage slug="oschadbank" />;
}
