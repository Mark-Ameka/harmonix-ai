import React, { useState } from "react";
import { Progression, ChordDetail, InstrumentType } from "../types";
import { PianoVisualizer } from "./PianoVisualizer";
import { FretboardVisualizer } from "./FretboardVisualizer";

interface ProgressionDisplayProps {
  progression: Progression;
}

const ChordCard: React.FC<{
  chord: ChordDetail;
  index: number;
  instrument: InstrumentType;
}> = ({ chord, index, instrument }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 transition-all hover:border-blue-500/50 hover:bg-zinc-900/80 group flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest">
          Step {index + 1}
        </span>
        <span className="text-blue-400 font-mono text-xs bg-blue-400/10 px-2 py-1 rounded">
          {chord.romanNumeral}
        </span>
      </div>
      <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
        {chord.chord}
      </h3>
      <p className="text-zinc-400 text-sm mb-4 leading-relaxed flex-grow">
        {chord.description}
      </p>

      <div className="space-y-4 mt-auto">
        {instrument === InstrumentType.PIANO && (
          <PianoVisualizer notes={chord.notes} />
        )}
        {instrument === InstrumentType.GUITAR && (
          <FretboardVisualizer
            fingering={chord.guitarFingering}
            type="GUITAR"
          />
        )}
        {instrument === InstrumentType.UKULELE && (
          <FretboardVisualizer
            fingering={chord.ukuleleFingering}
            type="UKULELE"
          />
        )}

        <div className="pt-4 border-t border-zinc-800 flex justify-between items-center">
          <span className="text-zinc-500 text-[10px] font-medium uppercase tracking-tighter">
            Dur: {chord.duration}
          </span>
          <div className="flex gap-1">
            {chord.notes.slice(0, 3).map((n, i) => (
              <span key={i} className="text-[9px] text-zinc-500 font-mono">
                {n}
              </span>
            ))}
            {chord.notes.length > 3 && (
              <span className="text-[9px] text-zinc-500 font-mono">...</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ProgressionDisplay: React.FC<ProgressionDisplayProps> = ({
  progression,
}) => {
  const [instrument, setInstrument] = useState<InstrumentType>(
    InstrumentType.PIANO,
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest rounded border border-blue-500/30">
              {progression.type} BASED
            </span>
            <span className="text-zinc-500">•</span>
            <span className="text-zinc-400 text-sm font-medium">
              {progression.target}
            </span>
          </div>
          <h2 className="text-4xl font-bold text-white">{progression.name}</h2>
        </div>

        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex bg-zinc-900 border border-zinc-800 p-1 rounded-xl">
            {(Object.values(InstrumentType) as InstrumentType[]).map((inst) => (
              <button
                key={inst}
                onClick={() => setInstrument(inst)}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${instrument === inst ? "bg-blue-600 text-white shadow-lg" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                {inst}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5">
              <div className="text-zinc-500 text-[9px] uppercase font-bold tracking-wider mb-0.5">
                Key
              </div>
              <div className="text-white text-xs font-mono">
                {progression.key}
              </div>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5">
              <div className="text-zinc-500 text-[9px] uppercase font-bold tracking-wider mb-0.5">
                Tempo
              </div>
              <div className="text-white text-xs font-mono">
                {progression.tempo}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {progression.chords.map((chord, idx) => (
          <ChordCard
            key={idx}
            chord={chord}
            index={idx}
            instrument={instrument}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
          <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            Theory Breakdown
          </h4>
          <p className="text-zinc-400 leading-relaxed text-sm italic">
            {progression.theoryBreakdown}
          </p>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
          <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            Stylistic Context
          </h4>
          <p className="text-zinc-400 leading-relaxed text-sm">
            {progression.stylisticContext}
          </p>
        </div>
      </div>
    </div>
  );
};
