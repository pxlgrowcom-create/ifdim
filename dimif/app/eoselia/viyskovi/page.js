import EoseliaClient from "../EoseliaClient";
import { metaFor } from "@/data/seo";
import SeoText from "@/components/SeoText";

export const metadata = metaFor(
  "Калькулятор єОселя для військових і УБД: іпотека під 3%",
  "Розрахунок єОселі для військових, ветеранів, УБД і сімей загиблих: 3% перші 10 років, далі 6%. Платіж, перший внесок від 10%, документи, банки.",
  "/eoselia/viyskovi"
);

export default function Page() {
  return (
    <>
      <EoseliaClient
        defRate={3}
        h1="Калькулятор єОселя для військових і УБД — іпотека під 3%"
        intro="Для військовослужбовців, ветеранів, учасників бойових дій і сімей загиблих захисників ставка 3% річних перші 10 років, з 11-го року — 6%. Калькулятор уже налаштований на 3%: вкажіть ціну квартири й перший внесок."
      />
      <SeoText page="eoselia-viyskovi" />
    </>
  );
}
