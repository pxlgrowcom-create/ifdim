import EoseliaClient from "../EoseliaClient";
import { metaFor } from "@/data/seo";
import SeoText from "@/components/SeoText";

export const metadata = metaFor(
  "Калькулятор єОселя для ВПО: іпотека під 7%, умови",
  "Розрахунок єОселі для внутрішньо переміщених осіб: 7% перші 10 років, далі 10%. Хто має право, норма площі, перший внесок, приклад платежу.",
  "/eoselia/vpo"
);

export default function Page() {
  return (
    <>
      <EoseliaClient
        defRate={7}
        h1="Калькулятор єОселя для ВПО — іпотека під 7%"
        intro="Внутрішньо переміщені особи та інші громадяни без власного житла отримують єОселю під 7% річних перші 10 років, з 11-го року — 10%. Вкажіть ціну квартири й перший внесок, щоб побачити платіж."
      />
      <SeoText page="eoselia-vpo" />
    </>
  );
}
