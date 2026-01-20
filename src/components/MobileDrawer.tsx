import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  searchPlaceholder: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  options: string[];
  selectedOption: string;
  onSelect: (option: string) => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  title,
  searchPlaceholder,
  searchValue,
  onSearchChange,
  options,
  selectedOption,
  onSelect,
}) => {
  const [isRendered, setIsRendered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Handle mounting and animation sequence
  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      const timer = setTimeout(() => {
        setIsAnimating(true);
        // Small delay to ensure focus works after animation starts
        setTimeout(() => inputRef.current?.focus(), 400);
      }, 10);
      return () => clearTimeout(timer);
    } else {
      setIsAnimating(false);
      const timer = setTimeout(() => setIsRendered(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Prevent background scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isRendered) return null;

  // Render into document.body for global positioning
  return createPortal(
    <div className="fixed inset-0 z-[999] flex items-end justify-center">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/90 backdrop-blur-[8px] transition-opacity duration-300 ease-out ${isAnimating ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div
        className={`relative w-full bg-zinc-900 border-t border-zinc-800 shadow-[0_-20px_60px_-10px_rgba(0,0,0,1)] transition-transform duration-300 ease-out flex flex-col max-h-[60vh] ${isAnimating ? "translate-y-0" : "translate-y-full"}`}
      >
        {/* Decorative Handle */}
        <div className="flex justify-center py-4 shrink-0" onClick={onClose}>
          <div className="w-12 h-1.5 bg-zinc-800 rounded-full" />
        </div>

        {/* Header & Search Area */}
        <div className="px-6 pb-6 shrink-0 border-b border-zinc-800/50">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-2xl font-bold text-white tracking-tight">
              {title}
            </h3>
            <button
              onClick={onClose}
              className="p-2 bg-zinc-800/80 rounded-full text-zinc-400 active:scale-90 transition-transform"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-zinc-500">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              ref={inputRef}
              type="text"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl pl-11 pr-4 py-4 text-zinc-100 focus:outline-none focus:border-blue-500/50 text-lg appearance-none shadow-sm placeholder:text-zinc-600"
              placeholder={searchPlaceholder}
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        </div>

        {/* List Content - Generous padding for each option */}
        <div className="overflow-y-auto no-scrollbar flex-1 py-2">
          {options.length > 0 ? (
            <div className="flex flex-col">
              {options.map((option, idx) => (
                <button
                  key={`${option}-${idx}`}
                  onClick={() => onSelect(option)}
                  className={`group w-full px-6 py-6 text-left flex items-center justify-between border-b border-zinc-800/30 active:bg-blue-600/20 transition-all ${selectedOption === option ? "bg-blue-600/5" : ""}`}
                >
                  <span
                    className={`text-xl font-medium transition-colors ${selectedOption === option ? "text-blue-400" : "text-zinc-300 group-active:text-white"}`}
                  >
                    {option}
                  </span>
                  {selectedOption === option ? (
                    <div className="w-7 h-7 flex items-center justify-center bg-blue-500/20 rounded-full">
                      <svg
                        className="h-4 w-4 text-blue-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  ) : (
                    <svg
                      className="h-5 w-5 text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  )}
                </button>
              ))}
              {/* Extra spacing at the bottom for comfortable scrolling */}
              <div className="h-12 shrink-0" />
              <div className="h-[env(safe-area-inset-bottom)] shrink-0" />
            </div>
          ) : (
            <div className="px-6 py-20 text-zinc-600 italic text-center">
              <p className="text-lg">No matching {title.toLowerCase()} found</p>
              <p className="text-sm mt-2">Try a different search term</p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>,
    document.body,
  );
};
