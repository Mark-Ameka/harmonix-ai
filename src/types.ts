export enum SelectionType {
  GENRE = "GENRE",
  ARTIST = "ARTIST",
}

export enum InstrumentType {
  PIANO = "PIANO",
  GUITAR = "GUITAR",
  UKULELE = "UKULELE",
}

export interface ChordDetail {
  chord: string;
  duration: string;
  description: string;
  romanNumeral: string;
  notes: string[]; // e.g. ["C3", "E3", "G3", "B3"]
  guitarFingering: (number | "x")[]; // 6 values, e.g. ['x', 3, 2, 0, 1, 0]
  ukuleleFingering: (number | "x")[]; // 4 values, e.g. [0, 0, 0, 3]
}

export interface Progression {
  id: string;
  name: string;
  target: string;
  type: SelectionType;
  key: string;
  tempo: number;
  mood: string;
  chords: ChordDetail[];
  theoryBreakdown: string;
  stylisticContext: string;
  timestamp: number;
}

export interface MusicData {
  genres: string[];
  popularArtists: string[];
}
