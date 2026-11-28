import type { Metadata } from "next";
import { ResultsBoard } from "@/components/ResultsBoard";
import {
  archivedCardSections,
  archivedEvent,
  archivedFights,
  archivedResults,
} from "@/data/archive/utma-20";

export const metadata: Metadata = {
  title: "UTMA #20 · ARCHYVAS",
  description: "Kaip baigėsi UTMA #20 spėjimų žaidimas — galutinė lentelė ir kovų rezultatai.",
};

export default function Utma20ArchivePage() {
  return (
    <ResultsBoard
      event={archivedEvent}
      cardSections={archivedCardSections}
      fights={archivedFights}
      results={archivedResults}
      archived
    />
  );
}
