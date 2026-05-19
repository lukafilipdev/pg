export const HERO_WORDS = ["PROJEKTIRAMO", "GRADIMO", "NADZIRAMO"];

export const SERVICES = [
  {
    n: "01",
    sl: "Projektiranje",
    en: "Inženiring & načrtovanje",
    summary:
      "Od idejne zasnove do PZI. Arhitekturni, gradbeni, strojni in elektro načrti — usklajeno v enotnem Revit modelu s tedenskim pregledom kolizij.",
    list: [
      "Idejna zasnova (IZP)",
      "Dokumentacija DGD",
      "PZI delavniški načrti",
      "BIM koordinacija",
      "Energetska bilanca · PURES-3",
      "Spomeniška in krajinska usklajenost",
    ],
    code: "PROJ.07.",
    samples: ["Enodružinska hiša · A2", "Mešani blok · L4", "Industrijska hala · H1"],
    tag: "NAČRT",
  },
  {
    n: "02",
    sl: "Gradnja",
    en: "Generalna izvedba",
    summary:
      "Lastni izvajalec za grobo in mehko fazo. Šest stalnih ekip. Lasten opaž. Merjen ritem od izkopa do primopredaje.",
    list: [
      "Zemeljska dela in temelji",
      "Armiranobetonske konstrukcije",
      "Jeklene in lesene konstrukcije",
      "Stavbni ovoj",
      "Notranja oprema in finalne obdelave",
      "Logistika in varnost na gradbišču",
    ],
    code: "GRAD.07.",
    samples: ["AB konstrukcija · 6 nad.", "Fasada · ALU/les", "Komunalna ureditev · javno"],
    tag: "IZVEDBA",
  },
  {
    n: "03",
    sl: "Nadzor",
    en: "Strokovni nadzor",
    summary:
      "Neodvisen tehnični in finančni nadzor za investitorje, banke in občine. Dnevna gradbeniška poročila, nadzor stroškov, zagotavljanje kakovosti — podpisano.",
    list: [
      "Strokovni nadzor (ZGO-1)",
      "Revizija stroškov in terminskega plana",
      "Kakovost in odobritve materialov",
      "Pregled tveganj in varnosti",
      "Bančna in skrbniška poročila",
      "Primopredaja in pregled napak",
    ],
    code: "NADZ.07.",
    samples: ["Investitorski · zasebno", "Bančni · 12 M€+", "Občinski · javno"],
    tag: "NADZOR",
  },
];

export const WORKS = [
  {
    id: "K24",
    title: "Hiša Kuzma",
    loc: "Kuzma · Prekmurje",
    year: "2024",
    type: "Zasebna rezidenca · 280 m²",
    scope: "Celoten triptih",
    h: 520,
    span: "5 / 9",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    id: "M23",
    title: "Kmetija Borak",
    loc: "Murska Sobota · Prekmurje",
    year: "2023",
    type: "Agro-turizem · 12 enot",
    scope: "GI + Nadzor",
    h: 360,
    span: "1 / 5",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
  },
  {
    id: "G22",
    title: "Vila Goričko",
    loc: "Grad · Prekmurje",
    year: "2022",
    type: "Zasebna rezidenca",
    scope: "Načrt + Izvedba",
    h: 460,
    span: "1 / 6",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    id: "L22",
    title: "Občinski dom",
    loc: "Lendava · Prekmurje",
    year: "2022",
    type: "Javno · kulturni center",
    scope: "Projektiranje",
    h: 380,
    span: "6 / 10",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    id: "B21",
    title: "Terme Banovci",
    loc: "Banovci · Prekmurje",
    year: "2021",
    type: "Wellness · prenova",
    scope: "Načrt + Nadzor",
    h: 340,
    span: "1 / 4",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
  },
  {
    id: "R20",
    title: "Vinogradniška hiša",
    loc: "Radenci · Prekmurje",
    year: "2020",
    type: "Vinogradništvo · klet + degustacija",
    scope: "GI + Nadzor",
    h: 520,
    span: "4 / 10",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
];

export const STATS = [
  { v: "18", suf: "", l: "let neprekinjene prakse", sub: "Ustanovljeno 2007" },
  { v: "317", suf: "+", l: "izvedenih projektov", sub: "SI · AT · IT" },
  {
    v: "€340",
    suf: " M",
    l: "kumulativna vrednost izvedbe",
    sub: "Javno 31% · Zasebno 69%",
  },
  {
    v: "42",
    suf: "",
    l: "ljudi v ekipi",
    sub: "6 stalnih ekip · 14 projektantov",
  },
];

export const PHASES = [
  {
    n: "Ø1",
    t: "Naročilo & branje terena",
    w: "01 — 03",
    desc: "Pogovor o programu, terenski ogled, geomehanika, pravni kontekst. Ne rišemo, dokler ne preberemo tal.",
  },
  {
    n: "Ø2",
    t: "Idejna zasnova",
    w: "04 — 08",
    desc: "Volumni, masivne študije, konstrukcijska strategija, energetski in stroškovni modeli. Tri možnosti, ena izbrana.",
  },
  {
    n: "Ø3",
    t: "DGD & dovoljenja",
    w: "09 — 16",
    desc: "Dokumentacija za pridobitev gradbenega dovoljenja, koordinacija deležnikov, dediščina in komunala. Spise nesemo skozi institucije sami.",
  },
  {
    n: "Ø4",
    t: "PZI & razpis",
    w: "17 — 24",
    desc: "Delavniški načrti, specifikacije, popisi del. Razpisni paket ali predaja interni gradnji.",
  },
  {
    n: "Ø5",
    t: "Gradnja",
    w: "25 — 90",
    desc: "Lastna izvedba ali izbran izvajalec. Tedenska poročila. Živ BIM model do zaključka.",
  },
  {
    n: "Ø6",
    t: "Nadzor & primopredaja",
    w: "91 — END",
    desc: "Tehnična zaključitev, pregled napak, uporabno dovoljenje, 5-letna konstrukcijska garancija, 24-mesečno vzdrževalno obdobje.",
  },
];

export const DIGITAL_CAPS = [
  {
    n: "01",
    t: "Spletne strani & platforme",
    b: "Premium spletišča za studie, investitorje in javne naročnike. Uredniški CMS, večjezičnost, hitra dostava na vsakem omrežju.",
  },
  {
    n: "02",
    t: "Marketing & vsebine",
    b: "Uredniška režija, fotografija, copywriting, video. Četrtletni vsebinski cikli, vezani na mejnike projektov.",
  },
  {
    n: "03",
    t: "Družbeno & skupnost",
    b: "Strategija kanalov in tedenski program za LinkedIn, Instagram in YouTube — okrog resničnih posnetkov z gradbišča.",
  },
];

export const NAV_LINKS = [
  { href: "#delo", label: "Dela" },
  { href: "#storitve", label: "Storitve" },
  { href: "#proces", label: "Proces" },
  { href: "#digital", label: "PG Digital" },
  { href: "#kontakt", label: "Kontakt" },
];

export const FOOTER_COLUMNS = [
  {
    t: "Praksa",
    l: ["Manifest", "Metoda", "Studio", "Karierne priložnosti"],
  },
  { t: "Discipline", l: ["Projektiranje", "Gradnja", "Nadzor", "PG Digital"] },
  { t: "Dela", l: ["Izbrano", "Stanovanjsko", "Javno", "Industrijsko"] },
  { t: "Stik", l: ["Povpraševanje", "Press kit", "Dobavitelji", "Pravno"] },
];
