import React from "react";

interface PianoVisualizerProps {
  notes: string[];
}

const NOTE_TO_INDEX: Record<string, number> = {
  C: 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
};

export const PianoVisualizer: React.FC<PianoVisualizerProps> = ({ notes }) => {
  // We'll show 2 octaves starting from C3 to B4
  const whiteKeys = ["C", "D", "E", "F", "G", "A", "B"];
  const totalWhiteKeys = 14; // 2 octaves

  const getActiveState = (noteName: string, octave: number) => {
    return notes.some((n) => {
      // Normalize note names for comparison
      const match = n.match(/^([A-G][#b]?)([0-9])$/);
      if (!match) return false;
      const [_, name, oct] = match;

      const targetIdx = NOTE_TO_INDEX[name];
      const currentIdx = NOTE_TO_INDEX[noteName];

      return targetIdx === currentIdx && parseInt(oct) === octave;
    });
  };

  const renderWhiteKeys = () => {
    const keys = [];
    for (let i = 0; i < totalWhiteKeys; i++) {
      const noteName = whiteKeys[i % 7];
      const octave = 3 + Math.floor(i / 7);
      const active = getActiveState(noteName, octave);
      keys.push(
        <rect
          key={`white-${i}`}
          x={i * 14}
          y={0}
          width={13.5}
          height={40}
          fill={active ? "#3b82f6" : "#18181b"}
          rx={1}
          className="transition-colors duration-300"
        />,
      );
    }
    return keys;
  };

  const renderBlackKeys = () => {
    const keys = [];
    const blackKeyPatterns = [0, 1, 3, 4, 5]; // Indices where black keys follow
    for (let i = 0; i < totalWhiteKeys - 1; i++) {
      if (blackKeyPatterns.includes(i % 7)) {
        const whiteNoteName = whiteKeys[i % 7];
        const blackNoteName = whiteNoteName + "#";
        const octave = 3 + Math.floor(i / 7);
        const active = getActiveState(blackNoteName, octave);
        keys.push(
          <rect
            key={`black-${i}`}
            x={i * 14 + 9}
            y={0}
            width={8}
            height={24}
            fill={active ? "#60a5fa" : "#09090b"}
            rx={1}
            className="transition-colors duration-300 stroke-[0.5] stroke-zinc-800"
          />,
        );
      }
    }
    return keys;
  };

  return (
    <div className="w-full h-12 bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800/50 flex items-center justify-center">
      <svg
        viewBox={`0 0 ${totalWhiteKeys * 14} 40`}
        className="h-10 w-auto"
        preserveAspectRatio="xMidYMid meet"
      >
        {renderWhiteKeys()}
        {renderBlackKeys()}
      </svg>
    </div>
  );
};
