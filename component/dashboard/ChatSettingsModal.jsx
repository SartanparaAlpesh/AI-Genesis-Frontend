"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";
import {
  X,
  Bot,
  FileText,
  Sparkles,
  Globe,
  Thermometer,
  Cpu,
  ArrowDownCircle,
  SunMoon,
  Trash2,
  Check,
} from "lucide-react";

export default function ChatSettingsModal({
  isOpen,
  onClose,
  onClearChat,
  anchorRef,
}) {
  const { darkMode, toggleTheme } = useTheme();
  const modalRef = useRef(null);

  // Settings State with LocalStorage Persistence
  const [settings, setSettings] = useState({
    aiModel: "GPT-5.5",
    responseLength: "Medium",
    responseStyle: "Professional",
    language: "Auto Detect",
    creativity: 70,
    memory: true,
    autoScroll: true,
    theme: "Dark",
  });

  // Load saved settings from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("ai_genesis_chat_settings");
      if (saved) {
        setSettings((prev) => ({ ...prev, ...JSON.parse(saved) }));
      }
    } catch (e) {
      console.error("Failed to load chat settings:", e);
    }
  }, []);

  // Save settings helper
  const updateSetting = (key, value) => {
    setSettings((prev) => {
      const updated = { ...prev, [key]: value };
      try {
        localStorage.setItem("ai_genesis_chat_settings", JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save chat settings:", e);
      }
      return updated;
    });
  };

  // Close on Escape key press & Click Outside
  useEffect(() => {
    if (!isOpen) return; 

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const handleClickOutside = (e) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(e.target) &&
        anchorRef.current &&
        !anchorRef.current.contains(e.target)
      ) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose, anchorRef]);

  if (!isOpen) return null;

  return (
    <>
      {/* Mobile Backdrop Overlay (<768px) */}
      
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden animate-message-in"
      />

      {/* Settings Container (Mobile: Bottom Sheet, Desktop: Floating Popover) */}
      <div
        ref={modalRef}
        className={`fixed md:absolute z-50 transition-all duration-300 animate-message-in ${
          // Mobile Bottom Sheet
          "inset-x-0 bottom-0 max-h-[85vh] rounded-t-3xl border-t p-5 overflow-y-auto scrollbar-hide md:inset-auto md:bottom-14 md:left-0 md:w-96 md:max-h-[75vh] md:rounded-3xl md:border md:shadow-2xl"
        } ${
          darkMode
            ? "border-slate-800 bg-[#121826]/95 text-white shadow-violet-950/20"
            : "border-gray-200 bg-white/95 text-gray-900 shadow-xl"
        } backdrop-blur-xl`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800/80 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-violet-500" />
            <h3 className="text-base font-bold">Chat Settings</h3>
          </div>

          <button
            onClick={onClose}
            className="rounded-full p-1.5 transition hover:bg-gray-100 dark:hover:bg-slate-800/80 text-gray-400 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        <div className="space-y-5 text-xs">
          {/* 🤖 AI Model */}
          <div>
            <label className="flex items-center gap-1.5 font-semibold text-gray-400 mb-2">
              <Bot size={14} className="text-violet-500" />
              <span>AI Model</span>
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-gray-100 dark:bg-[#1D2433] border border-gray-200/50 dark:border-slate-800">
              {["GPT-5.5", "Gemini", "Claude"].map((model) => (
                <button
                  key={model}
                  onClick={() => updateSetting("aiModel", model)}
                  className={`py-2 px-2 rounded-xl font-medium transition-all text-center ${
                    settings.aiModel === model
                      ? "bg-violet-600 text-white shadow-md font-bold"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {model}
                </button>
              ))}
            </div>
          </div>

          {/* 📝 Response Length */}
          <div>
            <label className="flex items-center gap-1.5 font-semibold text-gray-400 mb-2">
              <FileText size={14} className="text-teal-500" />
              <span>Response Length</span>
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-gray-100 dark:bg-[#1D2433] border border-gray-200/50 dark:border-slate-800">
              {["Short", "Medium", "Long"].map((len) => (
                <button
                  key={len}
                  onClick={() => updateSetting("responseLength", len)}
                  className={`py-2 px-2 rounded-xl font-medium transition-all text-center ${
                    settings.responseLength === len
                      ? "bg-violet-600 text-white shadow-md font-bold"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {len}
                </button>
              ))}
            </div>
          </div>

          {/* 🎨 Response Style */}
          <div>
            <label className="flex items-center gap-1.5 font-semibold text-gray-400 mb-2">
              <Sparkles size={14} className="text-amber-500" />
              <span>Response Style</span>
            </label>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-gray-100 dark:bg-[#1D2433] border border-gray-200/50 dark:border-slate-800">
              {["Professional", "Friendly", "Simple", "Creative"].map((style) => (
                <button
                  key={style}
                  onClick={() => updateSetting("responseStyle", style)}
                  className={`py-2 px-2 rounded-xl font-medium transition-all text-center ${
                    settings.responseStyle === style
                      ? "bg-violet-600 text-white shadow-md font-bold"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          {/* 🌐 Language */}
          <div>
            <label className="flex items-center gap-1.5 font-semibold text-gray-400 mb-2">
              <Globe size={14} className="text-emerald-500" />
              <span>Language</span>
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-gray-100 dark:bg-[#1D2433] border border-gray-200/50 dark:border-slate-800">
              {["Auto Detect", "English", "Hindi"].map((lang) => (
                <button
                  key={lang}
                  onClick={() => updateSetting("language", lang)}
                  className={`py-2 px-2 rounded-xl font-medium transition-all text-center truncate ${
                    settings.language === lang
                      ? "bg-violet-600 text-white shadow-md font-bold"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* 🌡️ Creativity Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="flex items-center gap-1.5 font-semibold text-gray-400">
                <Thermometer size={14} className="text-rose-500" />
                <span>Creativity</span>
              </label>
              <span className="font-bold text-violet-400">{settings.creativity}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={settings.creativity}
              onChange={(e) => updateSetting("creativity", parseInt(e.target.value))}
              className="w-full h-1.5 bg-gray-200 dark:bg-slate-800 rounded-lg accent-violet-600 cursor-pointer"
            />
          </div>

          {/* 💾 Memory & ⚡ Auto Scroll Toggles */}
          <div className="space-y-3 border-t border-gray-100 dark:border-slate-800/80 pt-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu size={14} className="text-sky-500" />
                <span className="font-semibold text-gray-300">Memory</span>
              </div>
              <button
                onClick={() => updateSetting("memory", !settings.memory)}
                className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
                  settings.memory ? "bg-violet-600" : "bg-gray-300 dark:bg-slate-800"
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                    settings.memory ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ArrowDownCircle size={14} className="text-indigo-400" />
                <span className="font-semibold text-gray-300">Auto Scroll</span>
              </div>
              <button
                onClick={() => updateSetting("autoScroll", !settings.autoScroll)}
                className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
                  settings.autoScroll ? "bg-violet-600" : "bg-gray-300 dark:bg-slate-800"
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                    settings.autoScroll ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* 🌙 Theme */}
          <div className="border-t border-gray-100 dark:border-slate-800/80 pt-3">
            <label className="flex items-center gap-1.5 font-semibold text-gray-400 mb-2">
              <SunMoon size={14} className="text-yellow-500" />
              <span>Theme</span>
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-gray-100 dark:bg-[#1D2433] border border-gray-200/50 dark:border-slate-800">
              {["System", "Dark", "Light"].map((th) => (
                
                <button
                  key={th}
                  onClick={() => {
                    updateSetting("theme", th);
                    if ((th === "Dark" && !darkMode) || (th === "Light" && darkMode)) {
                      toggleTheme();
                    }
                  }}
                  className={`py-2 px-2 rounded-xl font-medium transition-all text-center ${
                    settings.theme === th
                      ? "bg-violet-600 text-white shadow-md font-bold"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {th}
                </button>
              ))}
            </div>
          </div>

          {/* 🗑️ Clear Current Chat */}
          <div className="border-t border-gray-100 dark:border-slate-800/80 pt-3">
            <button
              onClick={() => {
                onClearChat?.();
                onClose();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white py-2.5 font-bold transition-all border border-red-500/20 active:scale-95 cursor-pointer"
            >
              <Trash2 size={15} />
              <span>Clear Current Chat</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
