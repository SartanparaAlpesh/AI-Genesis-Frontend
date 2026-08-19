"use client";

import { Search, Clock } from "lucide-react";
import { useState, useEffect } from "react";import { useTheme } from "../../context/ThemeContext";

export default function SearchModal({ isOpen, onClose }) {
  const { darkMode } = useTheme();

  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

const recentItems = [
  "Explain Python",
  "Build Login Page",
  "AI Models",
  "React Notes",
];

const filteredItems = recentItems.filter((item) =>
  item.toLowerCase().includes(search.toLowerCase())
);

useEffect(() => {
  function handleKeyDown(e) {
    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < filteredItems.length - 1 ? prev + 1 : prev
      );
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev > 0 ? prev - 1 : prev
      );
    }

    if (e.key === "Enter") {
      if (filteredItems[selectedIndex]) {
        setSearch(filteredItems[selectedIndex]);
        onClose();
      }
    }
  }

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [filteredItems, selectedIndex, isOpen]);


  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/40 p-4 pt-24 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl overflow-hidden rounded-3xl shadow-2xl transition-all duration-300 ${
          darkMode
            ? "bg-[#121826] text-white"
            : "bg-white text-gray-900"
        }`}
      >
        {/* Search Input */}
        <div className="flex items-center gap-4 border-b border-gray-200 px-6 py-5 dark:border-gray-700">
          <Search
            size={22}
            className={darkMode ? "text-gray-400" : "text-gray-500"}
          />

          <input
            autoFocus
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search AI Genesis..."
            className={`flex-1 bg-transparent text-lg outline-none ${
              darkMode
                ? "placeholder:text-gray-500"
                : "placeholder:text-gray-400"
            }`}
          />
        </div>

        {/* Recent */}
        <div className="p-4">

          <p className="mb-3 text-sm font-semibold text-violet-500">
           Recent Searches
          </p>

          {filteredItems.length > 0 ? (
filteredItems.map((item, index) => (    
<button
  key={item}
  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-all duration-200 ${
    index === selectedIndex
      ? "bg-violet-600 text-white"
      : darkMode
      ? "hover:bg-[#1D2433]"
      : "hover:bg-gray-100"
  }`}
>
      <Clock size={18} />
      {item}
    </button>
  ))
) : (
  <div className="py-8 text-center text-gray-500">
    No results found 🔍
  </div>
)}
        </div>

        {/* Footer */}
        <div
          className={`flex items-center justify-between border-t px-6 py-4 text-sm ${
            darkMode
              ? "border-gray-700 text-gray-400"
              : "border-gray-200 text-gray-500"
          }`}
        >
          <span>Press ESC to close</span>

          <span className="rounded-lg border px-2 py-1">
            Ctrl + K
          </span>
        </div>
      </div>
    </div>
  );
}