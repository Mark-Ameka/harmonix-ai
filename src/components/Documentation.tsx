import React from "react";

interface DocumentationProps {
  onBack: () => void;
}

export const Documentation: React.FC<DocumentationProps> = ({ onBack }) => {
  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-8 group"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
        Back to Generator
      </button>

      <div className="space-y-12">
        <header>
          <h1 className="text-4xl font-bold text-white mb-4">Documentation</h1>
          <p className="text-zinc-400 text-lg">
            Welcome to Harmonix AI. This guide will help you navigate the
            features of our advanced chord progression engine and make the most
            out of your musical compositions.
          </p>
        </header>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-blue-500 pl-4">
            Getting Started
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
              <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold">
                  1
                </span>
                Choose a Mode
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Toggle between <span className="text-zinc-200">By Genre</span>{" "}
                to explore stylistic blueprints like Jazz, Blues, or Lo-Fi, or{" "}
                <span className="text-zinc-200">By Artist</span> to emulate the
                harmonic language of specific legends.
              </p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
              <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold">
                  2
                </span>
                Search or Type
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Use our curated dropdown list of artists and genres, or use the{" "}
                <span className="text-zinc-200">Type your own</span> field to
                enter any obscure artist or specific sub-genre.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-blue-500 pl-4">
            Interpreting the Results
          </h2>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
            <div className="p-8 space-y-8">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3">
                  <h4 className="text-blue-400 font-bold uppercase tracking-widest text-[10px] mb-2">
                    Chord Notation
                  </h4>
                  <p className="text-zinc-400 text-sm">
                    Chords are displayed with their standard names (e.g., Cmaj9)
                    and their Roman Numeral equivalent (e.g., Imaj9) relative to
                    the generated key.
                  </p>
                </div>
                <div className="md:w-1/3">
                  <h4 className="text-blue-400 font-bold uppercase tracking-widest text-[10px] mb-2">
                    Theory Breakdown
                  </h4>
                  <p className="text-zinc-400 text-sm">
                    AI analyzes the harmonic relationships, explaining voice
                    leading, tensions, and the logic behind the "turnaround."
                  </p>
                </div>
                <div className="md:w-1/3">
                  <h4 className="text-blue-400 font-bold uppercase tracking-widest text-[10px] mb-2">
                    Stylistic Context
                  </h4>
                  <p className="text-zinc-400 text-sm">
                    Learn why these specific chords define the genre or artist
                    you selected, helping you internalize different musical
                    styles.
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-zinc-800">
                <h3 className="text-xl font-bold text-white mb-4">
                  Instrument Visualizers
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 flex items-center justify-center h-20">
                      <span className="text-zinc-500 font-mono text-[10px]">
                        Piano View
                      </span>
                    </div>
                    <p className="text-zinc-500 text-xs">
                      Highlights specific keys across two octaves for clear MIDI
                      translation.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 flex items-center justify-center h-20">
                      <span className="text-zinc-500 font-mono text-[10px]">
                        Guitar View
                      </span>
                    </div>
                    <p className="text-zinc-500 text-xs">
                      Shows vertical fretboard fingering diagrams for standard
                      6-string guitar.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 flex items-center justify-center h-20">
                      <span className="text-zinc-500 font-mono text-[10px]">
                        Ukulele View
                      </span>
                    </div>
                    <p className="text-zinc-500 text-xs">
                      Compact 4-string fretboard layout for string players.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-blue-500 pl-4">
            The AI Engine
          </h2>
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl p-8">
            <p className="text-zinc-400 leading-relaxed">
              Harmonix AI utilizes{" "}
              <span className="text-blue-400 font-semibold">Gemini 3 Pro</span>{" "}
              models to analyze musical corpora. It doesn't just "guess" chords;
              it understands the specific voice-leading rules and harmonic
              tropes associated with your selection. From the quartal harmonies
              of McCoy Tyner to the power chords of 90s Grunge, the engine
              mimics the nuances that make music feel authentic.
            </p>
          </div>
        </section>

        <section className="pb-20 text-center">
          <p className="text-zinc-600 text-sm italic">
            Need more help? Check our Music Theory 101 guide for a deeper dive
            into how harmony works.
          </p>
        </section>
      </div>
    </div>
  );
};
