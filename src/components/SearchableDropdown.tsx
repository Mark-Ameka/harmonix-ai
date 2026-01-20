import React, { useState, useRef, useEffect, useMemo } from "react";
import { MobileDrawer } from "./MobileDrawer";

interface SearchableDropdownProps {
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
  placeholder: string;
  label: string;
}

export const SearchableDropdown: React.FC<SearchableDropdownProps> = ({
  options,
  selected,
  onSelect,
  placeholder,
  label,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Responsive check
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Close when clicking outside (Desktop only)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        !isMobile &&
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobile]);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isMobile && isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen, isMobile]);

  const filteredOptions = useMemo(() => {
    return options.filter((opt) =>
      opt.toLowerCase().includes(search.toLowerCase()),
    );
  }, [options, search]);

  const handleSelect = (option: string) => {
    onSelect(option);
    setIsOpen(false);
    setSearch("");
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-zinc-950 border ${isOpen && !isMobile ? "border-blue-500/50 ring-2 ring-blue-500/10" : "border-zinc-800"} rounded-xl px-4 py-3 text-left transition-all duration-200 flex items-center justify-between group cursor-pointer`}
      >
        <span className={selected ? "text-zinc-100" : "text-zinc-600"}>
          {selected || placeholder}
        </span>
        <svg
          className={`h-4 w-4 text-zinc-500 transition-transform duration-200 ${isOpen && !isMobile ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Desktop Dropdown */}
      {isOpen && !isMobile && (
        <div className="absolute z-[60] mt-2 w-full bg-zinc-900/95 backdrop-blur-xl border border-zinc-800 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top">
          <div className="p-2 border-b border-zinc-800">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-zinc-500">
                <svg
                  className="h-4 w-4"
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
                autoFocus
                type="text"
                className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg pl-9 pr-3 py-1.5 text-sm text-zinc-200 focus:outline-none focus:border-blue-500/50 transition-colors"
                placeholder={`Search ${label.toLowerCase()}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
          <div className="max-h-60 overflow-y-auto custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleSelect(option)}
                  className={`w-full px-4 py-2 text-left text-sm flex items-center justify-between transition-colors hover:bg-blue-500/10 group ${selected === option ? "text-blue-400 bg-blue-500/5" : "text-zinc-400 hover:text-zinc-100"}`}
                >
                  <span>{option}</span>
                  {selected === option && (
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-sm text-zinc-500 italic text-center">
                No results found
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Drawer (Dedicated Component) */}
      <MobileDrawer
        isOpen={isMobile && isOpen}
        onClose={() => setIsOpen(false)}
        title={label}
        searchPlaceholder={`Search ${label.toLowerCase()}...`}
        searchValue={search}
        onSearchChange={setSearch}
        options={filteredOptions}
        selectedOption={selected}
        onSelect={handleSelect}
      />

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #27272a; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #3f3f46; }
      `}</style>
    </div>
  );
};
