// ═══ Distance helpers ═══
export const distM = (lat1,lng1,lat2,lng2) => {
  const R=6371000, dLat=(lat2-lat1)*Math.PI/180, dLng=(lng2-lng1)*Math.PI/180;
  const a=Math.sin(dLat/2)**2+Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2;
  return Math.round(R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a)));
};
export const distMin = (lat1,lng1,lat2,lng2) => {
  const d = distM(lat1,lng1,lat2,lng2);
  return d < 800 ? Math.max(1, Math.round(d*1.3/70)) : Math.max(2, Math.round(d*1.3/250));
};

export const POI_CENTER = [48.9227, 24.7104];
export const POI_STATION = [48.9252, 24.7234];

// Ціни новобудов: середня по 10 районах $1000/м² (грудень 2026), різниця між районами збережена.
// Оренда: ~$450/міс (1-кімн., область, серпень 2026), пропорційно по районах.
export const DISTRICTS = [
  { id:"pozytron", name:"Позитрон", lat:48.916, lng:24.737, pMin:910, pMax:1050, r1k:370, r2k:500, r3k:630, schools:4, kg:3, transport:9, green:7, quiet:6, nb:12, desc:"Найбільший район, ТРЦ Veles Mall, METRO." },
  { id:"kaskad", name:"Каскад", lat:48.938, lng:24.740, pMin:950, pMax:1110, r1k:390, r2k:520, r3k:650, schools:3, kg:3, transport:8, green:8, quiet:7, nb:8, desc:"Сучасний район, Вовчинецькі пагорби." },
  { id:"center", name:"Центр", lat:48.922, lng:24.712, pMin:1170, pMax:1390, r1k:440, r2k:610, r3k:780, schools:5, kg:4, transport:10, green:6, quiet:3, nb:3, desc:"Пішохідна зона, кав'ярні, театри." },
  { id:"pasichna", name:"Пасічна", lat:48.938, lng:24.688, pMin:870, pMax:1020, r1k:310, r2k:440, r3k:550, schools:2, kg:2, transport:6, green:9, quiet:9, nb:5, desc:"Тиша, зелень, свіже повітря." },
  { id:"knyahynyn", name:"Княгинин", lat:48.929, lng:24.705, pMin:930, pMax:1090, r1k:400, r2k:520, r3k:650, schools:3, kg:2, transport:7, green:7, quiet:7, nb:10, desc:"Набережна, нові ЖК. Район що росте." },
  { id:"naberezhna", name:"Набережна", lat:48.925, lng:24.695, pMin:1110, pMax:1330, r1k:450, r2k:610, r3k:750, schools:2, kg:2, transport:7, green:8, quiet:8, nb:4, desc:"Преміум, Manhattan UP, Міське озеро." },
  { id:"kalynova", name:"Калинова Слобода", lat:48.901, lng:24.682, pMin:830, pMax:980, r1k:290, r2k:420, r3k:520, schools:2, kg:2, transport:7, green:7, quiet:7, nb:6, desc:"Бюджетний, активно розвивається." },
  { id:"budivelnykiv", name:"Будівельників", lat:48.918, lng:24.720, pMin:800, pMax:950, r1k:280, r2k:400, r3k:500, schools:3, kg:2, transport:7, green:6, quiet:6, nb:4, desc:"Доступний, школи, садки." },
  { id:"bam", name:"БАМ", lat:48.904, lng:24.712, pMin:720, pMax:880, r1k:240, r2k:350, r3k:440, schools:1, kg:1, transport:5, green:7, quiet:8, nb:2, desc:"Найдешевший, приватний сектор." },
  { id:"vokzal", name:"Вокзал", lat:48.923, lng:24.718, pMin:880, pMax:1030, r1k:330, r2k:460, r3k:580, schools:2, kg:2, transport:9, green:5, quiet:4, nb:3, desc:"Біля вокзалу, зручний транспорт." },
];

export const DICON = {
  pozytron: "building", kaskad: "mountain", center: "landmark",
  pasichna: "treePine", knyahynyn: "waves", naberezhna: "sparkles",
  kalynova: "home", budivelnykiv: "hammer", bam: "warehouse", vokzal: "train",
};

export const PRIORITIES = [
  { id: "cheap", label: "Бюджет", ic: "wallet" },
  { id: "kids", label: "Для сім'ї", ic: "baby" },
  { id: "transport", label: "Транспорт", ic: "bus" },
  { id: "quiet", label: "Тиша і зелень", ic: "trees" },
  { id: "newbuild", label: "Новобудови", ic: "crane" },
];

export function scoreD(d, sel) {
  if (!sel.length) return 50;
  let s = 0, w = 0;
  if (sel.includes("cheap")) { s += (1250 - d.pMin) / 6; w++; }
  if (sel.includes("kids")) { s += (d.schools + d.kg) * 8; w++; }
  if (sel.includes("transport")) { s += d.transport * 10; w++; }
  if (sel.includes("quiet")) { s += (d.quiet + d.green) * 5; w++; }
  if (sel.includes("newbuild")) { s += d.nb * 6; w++; }
  return Math.round(s / w);
}

// Середня вартість ремонту + меблів за м² з калькулятора ремонту (з коефіцієнтом площі)
// Коефіцієнти площі (1.0 = базова ціна за м²):
// fixed  — велика фіксована частина (котел, бойлер, кухня, техніка): 0.6 + 40/площа → ×1.6 на 40 м², ×1.0 на 100 м²
// soft   — менша фіксована частина (щиток, автомати, ввід): 0.8 + 20/площа → ×1.3 на 40 м², ×1.0 на 100 м²
// volume — знижка за обсяг (стяжка): 0.79 + 8.4/площа, в межах 0.85–1.0 → ×1.0 на 40 м², ×0.93 на 60 м², ×0.87 на 100 м²
// Фінішні роботи — без коефіцієнта (стіни ≈ підлога × 3, ростуть разом з площею).
const COEF = {
  fixed: a => 0.6 + 40 / a,
  soft: a => 0.8 + 20 / a,
  volume: a => Math.min(1, Math.max(0.85, 0.79 + 8.4 / a)),
  // меблі: кухня з технікою коштує однаково для будь-якої площі, тому мала квартира дорожча за м²
  furn: a => 0.4 + 60 / a,
};
export function areaCoef(r, area) {
  const f = COEF[r.coef];
  return f ? Math.round(f(area) * 100) / 100 : 1;
}

export function repairAvgPerM2(area) {
  return Object.values(RD).reduce((s, r) => s + ((r.matMin + r.workMin + r.matMax + r.workMax) / 2) * areaCoef(r, area), 0);
}

export function investScore(d, rooms) {
  const r = rooms || 1;
  const area = r === 1 ? 40 : r === 2 ? 65 : 90;
  const avgP = (d.pMin + d.pMax) / 2;
  const totalInv = avgP * area + repairAvgPerM2(area) * area;
  const rent = d["r" + r + "k"];
  const roi = (rent * 11) / totalInv * 100;
  const uniCoords = [[48.9293,24.6964],[48.9150,24.7010],[48.9215,24.7089]];
  const uniTimes = uniCoords.map(([la,lo]) => distMin(d.lat, d.lng, la, lo));
  const proxAvg = uniTimes.reduce((s, t) => s + t, 0) / uniTimes.length;
  const xS = Math.min(1, Math.max(0, (18 - proxAvg) / 12));
  const yS = Math.min(1, Math.max(0, (roi - 4.1) / 2.2));
  const pS = Math.min(1, Math.max(0, (1220 - avgP) / 445));
  const nS = Math.min(1, Math.max(0, (d.nb - 2) / 8));
  const raw = xS * 0.50 + yS * 0.20 + pS * 0.15 + nS * 0.15;
  return Math.min(10, Math.max(5, Math.round((5 + raw * 5.5) * 10) / 10));
}

export function fmt(n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
export function fmtK(n) { return n >= 1000 ? "$" + (n / 1000).toFixed(1).replace(/\.0$/, "") + "K" : "$" + n; }
export function roomsFromArea(a) { return a <= 40 ? 1 : a <= 65 ? 2 : 3; }

// ═══ Repair data ═══
// $/м² підлоги, курс 45 грн/$. Фінішні роботи: стіни = підлога × 3 × 1330 грн + стеля, підлога, плитка; без коефіцієнта площі.
// Стяжка ~700 грн/м² — одна ціна за матеріали і роботу. Фінішні роботи — прайс майстрів (грудень 2026),
// матеріали для фінішу — оцінка. Електрика — калькуляція на 100 м². Опалення+каналізація: 193 870 грн на 100 м² разом з роботою (≈58 000 грн), курс 43.
const RD_BASE = {
  floor: { name: "Стяжка підлоги", ic: "layers", matMin: 0, matMax: 0, workMin: 14, workMax: 17, coef: "volume", allIn: true },
  electro: { name: "Електромонтаж", ic: "zap", matMin: 8, matMax: 10, workMin: 10, workMax: 13, coef: "soft", logistics: true },
  heat: { name: "Опалення та каналізація (котел, труби, розводка)", ic: "flame", matMin: 27, matMax: 31.5, workMin: 11, workMax: 13.5, coef: "fixed", logistics: true },
  // Фінішні роботи без коефіцієнта площі. Курс 45. Стіни = площа квартири × 3.
  // Стіни: робота 1330 грн/м² стіни (штукатурка, шпаклівка, фарбування, плитка) → ×3 = $85–92 на м² квартири;
  //   матеріали — з кошторису майстрів: 279 264 грн на 100 м² (плитка + матеріали) ≈ $62/м² → $58–66.
  walls: { name: "Стіни (штукатурка, шпаклівка, фарбування, плитка)", ic: "paintBrush", matMin: 58, matMax: 66, workMin: 85, workMax: 92, logistics: true },
  // Підлога: робота ~800 грн/м², матеріали в середньому ~800 грн/м² (ламінат / вініл / плитка).
  floorcover: { name: "Підлога (ламінат, вініл, плитка)", ic: "hammer", matMin: 15.5, matMax: 20, workMin: 17, workMax: 18.5, logistics: true },
  // Стеля: ~1100 грн/м² — матеріали + робота разом.
  ceiling: { name: "Стеля (матеріали + робота)", ic: "home", matMin: 0, matMax: 0, workMin: 23, workMax: 26, allIn: true },
  // Меблі + техніка (кошторис 12.2026, курс 45): кухня 280 тис. + вбудована техніка 69 тис. + холодильник 30 тис. грн;
  //   шафи 30–50 тис./шт, ліжка 22–45 тис., ванна 45–90 тис., ТВ 30–50 тис., диван, стіл, світло, штори.
  //   1-кімн. 40 м² ≈ $333–444/м², 2-кімн. 65 м² ≈ $236–330/м², 3-кімн. 100 м² ≈ $178–261/м².
  furniture: { name: "Меблі + техніка (кухня, ванна, спальня, побутова)", ic: "sofa", matMin: 160, matMax: 228, workMin: 20, workMax: 27, coef: "furn" },
};

// Доставка та логістика матеріалів: +7% (доставка на об'єкт, розвантаження, підйом, довози).
// Меблі не враховуються — там доставка і збірка вже в ціні.
export const LOGISTICS = 0.07;
const r1 = n => Math.round(n * 10) / 10;
export const RD = Object.fromEntries(Object.entries(RD_BASE).map(([k, r]) => [k,
  r.logistics ? { ...r, matMin: r1(r.matMin * (1 + LOGISTICS)), matMax: r1(r.matMax * (1 + LOGISTICS)) } : r]));

