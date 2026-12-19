// Каталог для SEO-сторінок: ЖК, забудовники, райони.
// Дані беруться з карти (map.js) і районів (districts.js), тож оновлюються разом із ними.
import { NOVOBUD, JK_LIST, KG_COM, LYCEES, UNIS, RAT, hav } from "./map.js";
import { DISTRICTS } from "./districts.js";

const TR = { а:"a",б:"b",в:"v",г:"h",ґ:"g",д:"d",е:"e",є:"ye",ж:"zh",з:"z",и:"y",і:"i",ї:"yi",й:"i",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"kh",ц:"ts",ч:"ch",ш:"sh",щ:"shch",ь:"",ю:"yu",я:"ya","'":"","’":"" };
export const slugify = s => s.toLowerCase().split("").map(c => TR[c] ?? c).join("")
  .replace(/№/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Забудовники: повні назви для сторінок
export const DEVS = [
  { key: "blago", name: "blago", full: "blago (Благо)", slug: "blago" },
  { key: "Ярковиця", name: "Ярковиця", full: "Ярковиця", slug: "yarkovytsia" },
  { key: "Квартал", name: "БК Квартал", full: "Будівельна компанія «Квартал»", slug: "bk-kvartal" },
  { key: "VAMBUD", name: "VAMBUD", full: "VAMBUD", slug: "vambud" },
  { key: "Socium", name: "Socium", full: "Socium", slug: "socium" },
  { key: "Vertical", name: "Vertical", full: "Vertical", slug: "vertical" },
  { key: "Франківський Дім", name: "Франківський дім", full: "Франківський дім", slug: "frankivskyi-dim" },
  { key: "МЖК Експрес", name: "МЖК Експрес", full: "МЖК Експрес", slug: "mzhk-ekspres" },
  { key: "Alliance", name: "Alliance", full: "Alliance", slug: "alliance" },
  { key: "BAUcomfort", name: "BAUcomfort", full: "BAUcomfort", slug: "baucomfort" },
];
const devByKey = Object.fromEntries(DEVS.map(d => [d.key, d]));

const nearestDistrict = (lat, lng) =>
  DISTRICTS.reduce((best, d) => {
    const m = hav([lat, lng], [d.lat, d.lng]);
    return m < best.m ? { d, m } : best;
  }, { d: null, m: Infinity }).d;

const near = (list, p, r = 1000) => list
  .map(x => ({ n: x.n, m: hav(p, [x.lat, x.lng]) }))
  .filter(x => x.m <= r).sort((a, b) => a.m - b.m);

// Райони ЖК — як у статті «ЖК Івано-Франківська по районах»; решта — за найближчим центром району
const DIST_OVERRIDE = {
  "Silver": "pasichna", "Comfort Park": "pasichna", "Comfort House": "pasichna", "Гармонія": "pasichna", "Альпійський": "pasichna", "Акварелі": "pasichna",
  "КАСКАД-ЯРКО": "kaskad", "WAWEL": "kaskad",
  "Manhattan UP": "naberezhna", "Manhattan": "naberezhna", "ЛИПКИ 2": "naberezhna", "Lake Park": "naberezhna", "HydroPark DeLuxe": "naberezhna",
  "ЯРКО Центр": "center", "Central Park": "center", "City": "center",
  "Family Plaza": "knyahynyn", "Княгинин Центр": "knyahynyn", "PORTO FRANKO": "knyahynyn",
};
const TITLE = { "ЛИПКИ 2": "Липки 2", "PARK AVENUE": "Park Avenue", "КАСКАД-ЯРКО": "Каскад-Ярко", "ЯРКО Центр": "Ярко Центр", "WAWEL": "Wawel", "TRIVIUM": "Trivium", "PORTO FRANKO": "Porto Franko", "SKYGARDEN": "Skygarden" };

const EO = new Set(JK_LIST.filter(j => j.eo).map(j => j.n.toLowerCase()));

// ЖК: без записів без забудовника і без «Княгинин район» (це не окремий ЖК)
const seen = new Set();
export const JKS = NOVOBUD
  .filter(j => j.dev && devByKey[j.dev] && !seen.has(j.n.toLowerCase()) && seen.add(j.n.toLowerCase()))
  .map(j => {
    const p = [j.lat, j.lng];
    const d = DIST_OVERRIDE[j.n] ? DISTRICTS.find(x => x.id === DIST_OVERRIDE[j.n]) : nearestDistrict(j.lat, j.lng);
    return {
      name: j.n,
      title: TITLE[j.n] || j.n,
      slug: slugify(j.n),
      dev: devByKey[j.dev],
      district: d,
      eo: EO.has(j.n.toLowerCase()),
      lat: j.lat, lng: j.lng,
      toCenter: hav(p, RAT),
      kg: near(KG_COM, p),
      lyc: near(LYCEES, p),
      uni: near(UNIS, p, 2000),
    };
  });

export const devJks = dev => JKS.filter(j => j.dev.slug === dev.slug);
export const districtJks = d => JKS.filter(j => j.district.id === d.id);

// Платіж єОселя: 10 років базова ставка, далі +3 п.п.
export function eoPay(price, rate, down = 0.2) {
  const L = price * (1 - down), ann = (P, r, n) => { const m = r / 1200; return P * m / (1 - Math.pow(1 + m, -n)); };
  const m1 = rate / 1200, p1 = ann(L, rate, 240);
  const bal = L * Math.pow(1 + m1, 120) - p1 * (Math.pow(1 + m1, 120) - 1) / m1;
  return [Math.round(p1), Math.round(ann(bal, rate + 3, 120))];
}

export const km = m => m < 1000 ? `${Math.round(m / 10) * 10} м` : `${(m / 1000).toFixed(1).replace(".", ",")} км`;
