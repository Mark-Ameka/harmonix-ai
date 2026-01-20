import React from "react";

interface FretboardVisualizerProps {
  fingering: (number | "x")[];
  type: "GUITAR" | "UKULELE";
}

export const FretboardVisualizer: React.FC<FretboardVisualizerProps> = ({
  fingering,
  type,
}) => {
  const numStrings = type === "GUITAR" ? 6 : 4;
  const numFrets = 4;
  const width = numStrings * 12;
  const height = 50;
  const stringSpacing = width / (numStrings - 1);
  const fretSpacing = height / numFrets;

  // Find the starting fret if there's a high fret number
  const numericFrets = fingering.filter(
    (f): f is number => typeof f === "number" && f > 0,
  );
  const minFret = numericFrets.length > 0 ? Math.min(...numericFrets) : 0;
  const startFret = minFret > 4 ? minFret : 1;

  return (
    <div className="w-full h-16 bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800/50 flex items-center justify-center py-2">
      <svg
        viewBox={`-5 -10 ${width + 10} ${height + 15}`}
        className="h-12 w-auto"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Nut / Top Line */}
        <line
          x1={0}
          y1={0}
          x2={width}
          y2={0}
          stroke={startFret === 1 ? "#fff" : "#444"}
          strokeWidth={startFret === 1 ? 2 : 1}
        />

        {/* Frets */}
        {[...Array(numFrets + 1)].map((_, i) => (
          <line
            key={`fret-${i}`}
            x1={0}
            y1={i * fretSpacing}
            x2={width}
            y2={i * fretSpacing}
            stroke="#444"
            strokeWidth={1}
          />
        ))}

        {/* Strings */}
        {[...Array(numStrings)].map((_, i) => (
          <line
            key={`string-${i}`}
            x1={i * stringSpacing}
            y1={0}
            x2={i * stringSpacing}
            y2={height}
            stroke="#666"
            strokeWidth={1}
          />
        ))}

        {/* Start Fret Marker if not at the nut */}
        {startFret > 1 && (
          <text
            x={-6}
            y={fretSpacing / 1.5}
            fill="#888"
            fontSize="6"
            textAnchor="middle"
          >
            {startFret}fr
          </text>
        )}

        {/* Fingers and Open/Muted indicators */}
        {fingering.map((fret, stringIdx) => {
          const x = stringIdx * stringSpacing;

          if (fret === "x") {
            return (
              <text
                key={stringIdx}
                x={x}
                y={-4}
                fill="#ef4444"
                fontSize="6"
                textAnchor="middle"
                fontWeight="bold"
              >
                ×
              </text>
            );
          }

          if (fret === 0) {
            return (
              <circle
                key={stringIdx}
                cx={x}
                cy={-5}
                r={1.5}
                fill="none"
                stroke="#3b82f6"
                strokeWidth={0.5}
              />
            );
          }

          // Position relative to start fret
          const relativeFret = (fret as number) - startFret + 1;
          if (relativeFret >= 1 && relativeFret <= numFrets) {
            const y = (relativeFret - 0.5) * fretSpacing;
            return (
              <circle
                key={stringIdx}
                cx={x}
                cy={y}
                r={3}
                fill="#3b82f6"
                className="transition-all duration-300"
              />
            );
          }

          return null;
        })}
      </svg>
    </div>
  );
};
