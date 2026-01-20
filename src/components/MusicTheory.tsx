import React from "react";

interface MusicTheoryProps {
  onBack: () => void;
}

export const MusicTheory: React.FC<MusicTheoryProps> = ({ onBack }) => {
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

      <div className="space-y-16">
        <header>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-blue-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-white">Music Theory 101</h1>
          </div>
          <p className="text-zinc-400 text-lg leading-relaxed">
            Understanding why certain chords sound good together is the first
            step toward becoming a better songwriter. This crash course covers
            the essential pillars of harmony that power Harmonix AI.
          </p>
        </header>

        <section className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              1. The Concept of "Keys"
            </h2>
            <p className="text-zinc-400 leading-relaxed">
              Think of a <span className="text-zinc-100">Key</span> as a palette
              of colors. Most songs are built around a central note (the tonic)
              and a set of 7 notes that make up a scale. If you're in the Key of
              C Major, your palette consists primarily of the white keys on a
              piano. Harmonix AI generates progressions within these keys to
              ensure tonal consistency.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-6">
              2. Roman Numeral Analysis
            </h3>
            <p className="text-zinc-400 mb-6 leading-relaxed">
              To understand chord functions regardless of the key, musicians use
              Roman Numerals. Each degree of a major scale produces a specific
              type of chord:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {[
                { r: "I", t: "Major", f: "Home/Root" },
                { r: "ii", t: "Minor", f: "Pre-dominant" },
                { r: "iii", t: "Minor", f: "Mediant" },
                { r: "IV", t: "Major", f: "Predominant" },
                { r: "V", t: "Major", f: "Dominant" },
                { r: "vi", t: "Minor", f: "Relative Minor" },
                { r: "vii°", t: "Diminished", f: "Leading Tone" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-center group hover:border-blue-500/30 transition-colors"
                >
                  <div className="text-blue-400 font-mono font-bold text-lg mb-1">
                    {item.r}
                  </div>
                  <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-tight mb-2">
                    {item.t}
                  </div>
                  <div className="text-[9px] text-zinc-600 italic leading-tight">
                    {item.f}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-zinc-500 text-xs mt-6 italic">
              Example: In C Major, a I-IV-V progression is C - F - G.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">
                3. Harmonic Tension & Resolution
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                The heart of a chord progression is the dance between{" "}
                <span className="text-blue-400">Tension</span> (instability) and{" "}
                <span className="text-indigo-400">Resolution</span> (coming
                home).
                <br />
                <br />
                The <span className="text-zinc-100 font-semibold">
                  V chord
                </span>{" "}
                (Dominant) contains a "tritone" that desperately wants to
                resolve back to the{" "}
                <span className="text-zinc-100 font-semibold">I chord</span>{" "}
                (Tonic). This pull is what makes music feel like it has a
                direction.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-4">
                4. Chord Extensions
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                Simple triads (3 notes) are great for Rock and Pop, but genres
                like Jazz and Neo-Soul use{" "}
                <span className="text-zinc-100 font-semibold">Extensions</span>{" "}
                (7ths, 9ths, 11ths, 13ths) to add color and complexity.
                <br />
                <br />A <span className="text-blue-400">Cmaj7</span> adds an
                ethereal shimmer, while a{" "}
                <span className="text-indigo-400">C13</span> adds a
                sophisticated, "busy" texture.
              </p>
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-12">
            <h2 className="text-2xl font-bold text-white mb-6">
              Common Stylistic Blueprints
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl">
                <h4 className="text-blue-400 font-bold mb-2">The Blues</h4>
                <p className="text-zinc-500 text-sm">
                  Uses I7, IV7, and V7 chords. It breaks standard theory rules
                  by using "Dominant 7th" chords on every degree to create a
                  gritty, bluesy sound.
                </p>
              </div>
              <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl">
                <h4 className="text-indigo-400 font-bold mb-2">
                  The Jazz "2-5-1"
                </h4>
                <p className="text-zinc-500 text-sm">
                  The gold standard of jazz harmony. It creates a smooth cycle
                  of tension that eventually resolves perfectly to the root
                  chord.
                </p>
              </div>
              <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl">
                <h4 className="text-zinc-200 font-bold mb-2">Lo-Fi / Soul</h4>
                <p className="text-zinc-500 text-sm">
                  Often utilizes minor 9th and 11th chords with "out-of-key"
                  (modal interchange) chords to create a nostalgic, moody
                  atmosphere.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-20 text-center border-t border-zinc-800 pt-12">
          <h3 className="text-xl font-bold text-white mb-4">
            Ready to hear these in action?
          </h3>
          <button
            onClick={onBack}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-900/20"
          >
            Go Back to Generator
          </button>
        </section>
      </div>
    </div>
  );
};
