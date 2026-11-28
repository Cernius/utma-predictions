export type Corner = "red" | "blue";

export type CardId = "main" | "prelims";

export type Fighter = {
  /** UTMA stats profile id */
  id: number;
  name: string;
  /** file in /public/fighters, or null when UTMA has no portrait for this fighter */
  photo: string | null;
};

export type Fight = {
  id: string;
  card: CardId;
  /** label shown in the order column: "PAGRINDINĖ KOVA" or "#2" */
  order: string;
  isMain: boolean;
  weight: string;
  rules: string;
  rounds: string;
  roundTime: string;
  red: Fighter;
  blue: Fighter;
};

/** Everything about an event that isn't the fights themselves. */
export type EventMeta = {
  id: string;
  name: string;
  tagline: string;
  date: string;
  venue: string;
  cardLabel: string;
  ticketsUrl: string;
  fightcardUrl: string;
  prelimsUrl: string;
  fighterProfileBase: string;
};

export type CardSection = { id: CardId; label: string; url: string };

/** Selectable KO rounds for a fight — 1…N, from the scheduled distance. */
export function roundOptions(fight: Fight): number[] {
  const total = Number.parseInt(fight.rounds, 10);
  const count = Number.isFinite(total) && total > 0 ? total : 3;
  return Array.from({ length: count }, (_, i) => i + 1);
}

export const event: EventMeta = {
  id: "utma-21",
  name: "UTMA #21",
  tagline: "KICKBOXING · MUAY THAI",
  date: "2026 11 28 · 19:00",
  venue: "KAUNO ŽALGIRIO ARENA",
  cardLabel: "PAGRINDINĖ KORTA",
  ticketsUrl: "https://kakava.lt/renginys/utma-21/13056/27630",
  fightcardUrl: "https://stats.uniquetma.com/fightcard/22/main-card",
  prelimsUrl: "https://stats.uniquetma.com/fightcard/22/prelims",
  fighterProfileBase: "https://stats.uniquetma.com/fighters",
};

export const cardSections: CardSection[] = [
  { id: "prelims", label: "PRELIMS", url: event.prelimsUrl },
  { id: "main", label: "PAGRINDINĖ KORTA", url: event.fightcardUrl },
];

/**
 * Display order: prelims first, then the main card — last fight of each card on top.
 * UTMA also runs an early prelims card; it is deliberately left out of the game.
 */
export const fights: Fight[] = [
  {
    id: "prelim-105-233",
    card: "prelims",
    order: "#4",
    isMain: false,
    weight: "63.5 KG",
    rules: "KICKBOXING",
    rounds: "3",
    roundTime: "3:00",
    red: { id: 105, name: "ŽYGIMANTAS KIUDELIS", photo: "zygimantas-kiudelis.png" },
    blue: { id: 233, name: "GUY HAGAG", photo: null },
  },
  {
    id: "prelim-28-213",
    card: "prelims",
    order: "#3",
    isMain: false,
    weight: "81 KG",
    rules: "KICKBOXING",
    rounds: "3",
    roundTime: "3:00",
    red: { id: 28, name: "OSKARAS BUINICKAS", photo: "oskaras-buinickas.png" },
    blue: { id: 213, name: "NEDAS NEDZVECKAS", photo: "nedas-nedzveckas.png" },
  },
  {
    id: "prelim-232-167",
    card: "prelims",
    order: "#2",
    isMain: false,
    weight: "86 KG",
    rules: "KICKBOXING",
    rounds: "3",
    roundTime: "3:00",
    red: { id: 232, name: "ROKAS KIULIS", photo: null },
    blue: { id: 167, name: "RIČARDS OZOLS", photo: "ricards-ozols.png" },
  },
  {
    id: "prelim-181-54",
    card: "prelims",
    order: "#1",
    isMain: false,
    weight: "81 KG",
    rules: "KICKBOXING",
    rounds: "3",
    roundTime: "3:00",
    red: { id: 181, name: "RIČARDAS KULIS", photo: "ricardas-kulis.png" },
    blue: { id: 54, name: "ARNOLDAS MISIŪNAS", photo: "arnoldas-misiunas.png" },
  },
  {
    id: "main-38-231",
    card: "main",
    order: "#7",
    isMain: false,
    weight: "67 KG",
    rules: "KICKBOXING",
    rounds: "3",
    roundTime: "3:00",
    red: { id: 38, name: "MATAS PULTARAŽINSKAS", photo: "matas-pultarazinskas.png" },
    blue: { id: 231, name: "ITAI GUYER", photo: null },
  },
  {
    id: "main-199-230",
    card: "main",
    order: "#6",
    isMain: false,
    weight: "59 KG",
    rules: "MUAY THAI/MMA GLOVES",
    rounds: "3",
    roundTime: "3:00",
    red: { id: 199, name: "RUACH GORDON", photo: "ruach-gordon.png" },
    blue: { id: 230, name: "VALERII STRUNGARI", photo: null },
  },
  {
    id: "main-52-127",
    card: "main",
    order: "#5",
    isMain: false,
    weight: "81 KG",
    rules: "KICKBOXING",
    rounds: "3",
    roundTime: "3:00",
    red: { id: 52, name: "DOVYDAS RIMKUS", photo: "dovydas-rimkus.png" },
    blue: { id: 127, name: "AINAS BARANAUSKAS", photo: "ainas-baranauskas.png" },
  },
  {
    id: "main-50-190",
    card: "main",
    order: "#4",
    isMain: false,
    weight: "75 KG",
    rules: "KICKBOXING",
    rounds: "3",
    roundTime: "3:00",
    red: { id: 50, name: "RAIMONDAS KRILAVIČIUS", photo: "raimondas-krilavicius.png" },
    blue: { id: 190, name: "AKRAM BELMEKI", photo: "akram-belmeki.png" },
  },
  {
    id: "main-229-136",
    card: "main",
    order: "#3",
    isMain: false,
    weight: "68 KG",
    rules: "BOXING/MMA GLOVES",
    rounds: "3",
    roundTime: "3:00",
    red: { id: 229, name: "IGNAS BARYSAS", photo: null },
    blue: { id: 136, name: "ROBERT MASTERS", photo: "robert-masters.png" },
  },
  {
    id: "main-99-36",
    card: "main",
    order: "#2",
    isMain: false,
    weight: "75 KG",
    rules: "KICKBOXING",
    rounds: "5",
    roundTime: "3:00",
    red: { id: 99, name: "NIKOLA CVETKOVIČ", photo: "nikola-cvetkovic.png" },
    blue: { id: 36, name: "RAIMONDAS AVLASEVIČIUS", photo: "raimondas-avlasevicius.png" },
  },
  {
    id: "main-133-228",
    card: "main",
    order: "PAGRINDINĖ KOVA",
    isMain: true,
    weight: "95+ KG",
    rules: "KICKBOXING",
    rounds: "3",
    roundTime: "3:00",
    red: { id: 133, name: "MANTAS RIMDEIKA", photo: "mantas-rimdeika.png" },
    blue: { id: 228, name: "NICO HORTA", photo: "nico-horta.png" },
  },
];
