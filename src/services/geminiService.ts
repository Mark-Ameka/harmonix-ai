import { GoogleGenAI, Type } from "@google/genai";
import { SelectionType, Progression, MusicData } from "../types";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

const PROGRESSION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    name: {
      type: Type.STRING,
      description: "A descriptive name for this progression",
    },
    key: {
      type: Type.STRING,
      description: "The musical key (e.g., C Major, Am)",
    },
    tempo: { type: Type.NUMBER, description: "Recommended BPM" },
    mood: {
      type: Type.STRING,
      description: "The mood or vibe of the progression",
    },
    chords: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          chord: {
            type: Type.STRING,
            description: "Chord name (e.g., Cmaj7, Dm9)",
          },
          duration: {
            type: Type.STRING,
            description:
              "Duration in beats or measures (e.g., 2 beats, 1 measure)",
          },
          description: {
            type: Type.STRING,
            description: "Brief musical role of this chord",
          },
          romanNumeral: {
            type: Type.STRING,
            description: "Roman numeral analysis (e.g., Imaj7, ii9)",
          },
          notes: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description:
              "The specific notes in the chord in MIDI notation, including octave (e.g., ['C3', 'E3', 'G3', 'B3'])",
          },
          guitarFingering: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description:
              "6 strings fingering. Use 'x' for muted, '0' for open, or number for fret. Order: E, A, D, G, B, e.",
          },
          ukuleleFingering: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description:
              "4 strings fingering. Use 'x' for muted, '0' for open, or number for fret. Order: G, C, E, A.",
          },
        },
        required: [
          "chord",
          "duration",
          "description",
          "romanNumeral",
          "notes",
          "guitarFingering",
          "ukuleleFingering",
        ],
      },
    },
    theoryBreakdown: {
      type: Type.STRING,
      description: "A deep explanation of why these chords work together",
    },
    stylisticContext: {
      type: Type.STRING,
      description:
        "How this specific progression relates to the chosen genre or artist",
    },
  },
  required: [
    "name",
    "key",
    "tempo",
    "mood",
    "chords",
    "theoryBreakdown",
    "stylisticContext",
  ],
};

export async function generateProgression(
  type: SelectionType,
  target: string,
): Promise<Progression> {
  const prompt = `Generate a highly stylistically accurate chord progression for the ${type === SelectionType.GENRE ? "genre" : "artist"}: "${target}". 
  The progression should be sophisticated and reflect the signature harmonic language of the subject. 
  Include 4 to 8 chords. 
  For each chord, provide:
  1. Exact notes used in a standard voicing.
  2. Guitar fingering array (6 elements, use 'x' for muted).
  3. Ukulele fingering array (4 elements, use 'x' for muted).
  Explain the music theory behind the transitions.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: PROGRESSION_SCHEMA,
    },
  });

  const rawData = JSON.parse(response.text as string);

  // Clean up data to ensure fingerings are handled as expected
  const cleanedChords = rawData.chords.map((c: any) => ({
    ...c,
    guitarFingering: c.guitarFingering.map((f: string) =>
      f === "x" ? "x" : parseInt(f),
    ),
    ukuleleFingering: c.ukuleleFingering.map((f: string) =>
      f === "x" ? "x" : parseInt(f),
    ),
  }));

  return {
    ...rawData,
    chords: cleanedChords,
    id: Math.random().toString(36).substring(7),
    target,
    type,
    timestamp: Date.now(),
  };
}

export async function fetchMusicMetadata(): Promise<MusicData> {
  const prompt =
    "List 20 diverse music genres and 20 legendary/influential music artists across different eras and styles.";

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          genres: { type: Type.ARRAY, items: { type: Type.STRING } },
          popularArtists: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["genres", "popularArtists"],
      },
    },
  });

  return JSON.parse(response.text as string);
}
