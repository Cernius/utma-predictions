import type { Corner } from "./event";

/** Matches the pick vocabulary: every decision is "points", every stoppage "ko". */
export type ResultMethod = "ko" | "points";

export type FightResult = {
  winner: Corner;
  method: ResultMethod;
  /** Round the fight ended in — the final round for a decision. */
  round: number;
  /** UTMA's own wording: TKO, KO, VIENBALSIS TEISĖJŲ SPRENDIMAS… */
  label: string;
  time: string;
};

/**
 * Official outcomes for the live event, transcribed from the UTMA stats fight cards:
 * https://stats.uniquetma.com/fightcard/22/main-card and /prelims.
 * Keyed by the fight ids in event.ts — a missing entry means "not fought yet", so
 * /rezultatai fills in through the night as results are added here.
 *
 * Past events keep their own copy, e.g. src/data/archive/utma-20.ts.
 */
export const results: Record<string, FightResult> = {
  "prelim-105-233": {
    winner: "blue",
    method: "points",
    round: 3,
    label: "VIENBALSIS TEISĖJŲ SPRENDIMAS",
    time: "3:00",
  },
  "prelim-28-213": {
    winner: "blue",
    method: "points",
    round: 3,
    label: "VIENBALSIS TEISĖJŲ SPRENDIMAS",
    time: "3:00",
  },
  "prelim-232-167": { winner: "blue", method: "ko", round: 2, label: "TKO", time: "0:23" },
  "prelim-181-54": { winner: "red", method: "ko", round: 1, label: "TKO", time: "1:01" },
  "main-38-231": {
    winner: "blue",
    method: "points",
    round: 3,
    label: "NEVIENBALSIS TEISĖJŲ SPRENDIMAS",
    time: "3:00",
  },
  "main-199-230": {
    winner: "red",
    method: "points",
    round: 3,
    label: "VIENBALSIS TEISĖJŲ SPRENDIMAS",
    time: "3:00",
  },
  "main-52-127": {
    winner: "blue",
    method: "points",
    round: 3,
    label: "VIENBALSIS TEISĖJŲ SPRENDIMAS",
    time: "3:00",
  },
  "main-50-190": {
    winner: "red",
    method: "points",
    round: 3,
    label: "VIENBALSIS TEISĖJŲ SPRENDIMAS",
    time: "3:00",
  },
  "main-229-136": { winner: "red", method: "ko", round: 1, label: "KO", time: "1:08" },
  "main-99-36": {
    winner: "blue",
    method: "points",
    round: 5,
    label: "VIENBALSIS TEISĖJŲ SPRENDIMAS",
    time: "3:00",
  },
  // Not on the stats card yet at transcription time: called on the night as a round-1 KO.
  "main-133-228": { winner: "red", method: "ko", round: 1, label: "KO", time: "—" },
};
