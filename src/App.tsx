import React, { useState, useEffect } from "react";
import { SelectionType, Progression, MusicData } from "./types";
import {
  generateProgression,
  fetchMusicMetadata,
} from "./services/geminiService";
import { ProgressionDisplay } from "./components/ProgressionDisplay";
import { SearchableDropdown } from "./components/SearchableDropdown";
import { Documentation } from "./components/Documentation";
import { MusicTheory } from "./components/MusicTheory";

type Page = "home" | "docs" | "theory";

const HISTORY_KEY = "harmonix_progression_history";

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectionType, setSelectionType] = useState<SelectionType>(
    SelectionType.GENRE,
  );
  const [target, setTarget] = useState("");
  const [customTarget, setCustomTarget] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [progression, setProgression] = useState<Progression | null>(null);
  const [musicData, setMusicData] = useState<MusicData | null>(null);
  const [history, setHistory] = useState<Progression[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Load history from localStorage on initial mount
  useEffect(() => {
    const savedHistory = localStorage.getItem(HISTORY_KEY);
    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory) as Progression[];
        setHistory(parsedHistory);
        // If we have history, load the most recent one into the display
        if (parsedHistory.length > 0) {
          setProgression(parsedHistory[0]);
        }
      } catch (err) {
        console.error("Failed to parse saved history", err);
      }
    }

    const init = async () => {
      try {
        const data = await fetchMusicMetadata();
        setMusicData(data);
      } catch (err) {
        console.error("Failed to fetch initial music data", err);
      }
    };
    init();
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    }
  }, [history]);

  const handleGenerate = async () => {
    const finalTarget = customTarget || target;
    if (!finalTarget) {
      setError("Please select or type a genre/artist");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const result = await generateProgression(selectionType, finalTarget);
      setProgression(result);
      setHistory((prev) => [result, ...prev].slice(0, 20)); // Store up to 20 items
    } catch (err) {
      setError("Failed to generate progression. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = () => {
    if (
      window.confirm("Are you sure you want to clear your progression history?")
    ) {
      setHistory([]);
      setProgression(null);
      localStorage.removeItem(HISTORY_KEY);
    }
  };

  const currentOptions =
    (selectionType === SelectionType.GENRE
      ? musicData?.genres
      : musicData?.popularArtists) || [];

  const renderContent = () => {
    if (currentPage === "docs")
      return <Documentation onBack={() => setCurrentPage("home")} />;
    if (currentPage === "theory")
      return <MusicTheory onBack={() => setCurrentPage("home")} />;

    return (
      <>
        {/* Hero Section */}
        {!progression && !isLoading && (
          <div className="text-center mb-16 max-w-2xl mx-auto animate-in fade-in duration-1000">
            <h2 className="text-5xl font-extrabold text-white mb-6 leading-tight">
              Unleash your next{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                masterpiece.
              </span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Generate professional chord progressions tailored to your favorite
              genres and legendary artists. Powered by cutting-edge Gemini AI
              for harmonic precision.
            </p>
          </div>
        )}

        {/* Control Panel */}
        <div className="max-w-4xl mx-auto bg-zinc-900/30 border border-zinc-800/50 rounded-3xl p-8 backdrop-blur-sm shadow-2xl mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 block">
                Generator Mode
              </label>
              <div className="flex bg-zinc-950 p-1.5 rounded-xl border border-zinc-800">
                <button
                  onClick={() => {
                    setSelectionType(SelectionType.GENRE);
                    setTarget("");
                  }}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${selectionType === SelectionType.GENRE ? "bg-zinc-800 text-white shadow-lg" : "text-zinc-500 hover:text-zinc-300"}`}
                >
                  By Genre
                </button>
                <button
                  onClick={() => {
                    setSelectionType(SelectionType.ARTIST);
                    setTarget("");
                  }}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${selectionType === SelectionType.ARTIST ? "bg-zinc-800 text-white shadow-lg" : "text-zinc-500 hover:text-zinc-300"}`}
                >
                  By Artist
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 block">
                {selectionType === SelectionType.GENRE
                  ? "Select Genre"
                  : "Select Artist"}
              </label>
              <div className="space-y-3">
                <SearchableDropdown
                  label={
                    selectionType === SelectionType.GENRE ? "Genre" : "Artist"
                  }
                  options={currentOptions}
                  selected={target}
                  onSelect={(val) => {
                    setTarget(val);
                    setCustomTarget("");
                  }}
                  placeholder={`Choose a ${selectionType.toLowerCase()}...`}
                />

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-zinc-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                      />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Or type your own..."
                    value={customTarget}
                    onChange={(e) => {
                      setCustomTarget(e.target.value);
                      setTarget("");
                    }}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-11 pr-4 py-2.5 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all placeholder:text-zinc-600"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-4">
            <button
              onClick={handleGenerate}
              disabled={isLoading || (!target && !customTarget)}
              className="w-full md:w-auto px-12 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-2xl shadow-xl shadow-blue-900/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Composing Harmony...
                </>
              ) : (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Generate Progression
                </>
              )}
            </button>
            {error && (
              <p className="text-red-400 text-sm font-medium animate-pulse">
                {error}
              </p>
            )}
          </div>
        </div>

        {/* Results Area */}
        <div className="min-h-[400px]">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center space-y-4 py-20">
              <div className="flex gap-1 items-end h-12">
                <div
                  className="w-1.5 bg-blue-500 rounded-full animate-[bounce_1s_infinite_100ms]"
                  style={{ height: "40%" }}
                ></div>
                <div
                  className="w-1.5 bg-blue-500 rounded-full animate-[bounce_1s_infinite_200ms]"
                  style={{ height: "80%" }}
                ></div>
                <div
                  className="w-1.5 bg-blue-500 rounded-full animate-[bounce_1s_infinite_300ms]"
                  style={{ height: "60%" }}
                ></div>
                <div
                  className="w-1.5 bg-blue-500 rounded-full animate-[bounce_1s_infinite_400ms]"
                  style={{ height: "100%" }}
                ></div>
                <div
                  className="w-1.5 bg-blue-500 rounded-full animate-[bounce_1s_infinite_500ms]"
                  style={{ height: "50%" }}
                ></div>
              </div>
              <p className="text-zinc-500 text-sm font-medium animate-pulse">
                Consulting the music theory engine...
              </p>
            </div>
          ) : progression ? (
            <ProgressionDisplay progression={progression} />
          ) : (
            <div className="text-center py-20 opacity-50">
              <div className="w-20 h-20 border-2 border-dashed border-zinc-800 rounded-full mx-auto flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-zinc-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <p className="text-zinc-500 italic">
                Select a genre or artist to see the magic
              </p>
            </div>
          )}
        </div>

        {/* History Section */}
        {history.length > 0 && !isLoading && (
          <div className="mt-20 border-t border-zinc-800/50 pt-12">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-zinc-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Recent Progressions
              </h3>
              <button
                onClick={clearHistory}
                className="text-xs font-semibold text-zinc-500 hover:text-red-400 transition-colors uppercase tracking-widest flex items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                Clear History
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {history.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setProgression(item);
                    window.scrollTo({ top: 400, behavior: "smooth" });
                  }}
                  className={`text-left p-4 rounded-xl border transition-all group ${progression?.id === item.id ? "bg-zinc-800 border-zinc-700" : "bg-zinc-900/20 border-zinc-800 hover:border-zinc-700"}`}
                >
                  <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1 group-hover:text-blue-400 transition-colors">
                    {item.target} • {item.type}
                  </div>
                  <div className="text-zinc-200 font-semibold truncate">
                    {item.name}
                  </div>
                  <div className="flex gap-2 mt-2">
                    {item.chords.slice(0, 4).map((c, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono text-zinc-600 bg-zinc-950 px-1.5 py-0.5 rounded"
                      >
                        {c.chord}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-zinc-800/50 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-[100]">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={() => setCurrentPage("home")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              Harmonix <span className="text-blue-500 font-normal">AI</span>
            </h1>
          </button>
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => setCurrentPage("docs")}
              className={`text-sm font-medium transition-colors ${currentPage === "docs" ? "text-blue-400" : "text-zinc-400 hover:text-white"}`}
            >
              Documentation
            </button>
            <button
              onClick={() => setCurrentPage("theory")}
              className={`text-sm font-medium transition-colors ${currentPage === "theory" ? "text-blue-400" : "text-zinc-400 hover:text-white"}`}
            >
              Music Theory 101
            </button>
          </nav>
          <div className="md:hidden">
            {/* Simple Mobile Nav Trigger or indicator can go here if needed */}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-12 w-full">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800/50 py-12 bg-zinc-950 mt-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-zinc-800 rounded flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-zinc-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                  />
                </svg>
              </div>
              <span className="text-zinc-400 font-bold text-sm">
                Harmonix AI
              </span>
            </div>
            <p className="text-zinc-600 text-xs text-center md:text-left">
              Advanced harmonic generation for musicians and composers.
            </p>
          </div>

          <div className="flex gap-8 text-zinc-500 text-sm font-medium">
            <button
              onClick={() => setCurrentPage("docs")}
              className="hover:text-zinc-300"
            >
              Docs
            </button>
            <button
              onClick={() => setCurrentPage("theory")}
              className="hover:text-zinc-300"
            >
              Theory
            </button>
            <a href="https://github.com" className="hover:text-zinc-300">
              Github
            </a>
          </div>

          <div className="text-zinc-600 text-xs">
            &copy; {new Date().getFullYear()} Harmonix Labs. All rights
            reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
