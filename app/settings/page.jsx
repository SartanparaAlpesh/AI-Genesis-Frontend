"use client";

import { useState, useEffect } from "react";
import Sidebar from "../../component/dashboard/Sidebar";
import RightSidebar from "../../component/dashboard/RightSidebar";
import { useTheme } from "../../context/ThemeContext";
import {
  Settings,
  Sun,
  Moon,
  Globe,
  Bell,
  Bot,
  SlidersHorizontal,
  Lock,
  CheckCircle2,
  Save,
  Volume2,
  ShieldAlert,
  Trash2,
} from "lucide-react";

export default function SettingsPage() {
  const { darkMode, toggleTheme } = useTheme();

  // Settings State
  const [settings, setSettings] = useState({
    themeMode: darkMode ? "dark" : "light",
    language: "English",
    emailNotifications: true,
    pushNotifications: false,
    soundEffects: true,
    aiModel: "GPT-5.5",
    responseStyle: "Professional",
    creativity: 75,
    autoSaveMemory: true,
  });

  const [toastMsg, setToastMsg] = useState("");

  // Sync themeState
  useEffect(() => {
    setSettings((prev) => ({
      ...prev,
      themeMode: darkMode ? "dark" : "light",
    }));
  }, [darkMode]);

  // Load saved settings
  useEffect(() => {
    try {
      const saved = localStorage.getItem("ai_genesis_user_settings");
      if (saved) {
        setSettings((prev) => ({ ...prev, ...JSON.parse(saved) }));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const saveSettings = (updated) => {
    setSettings(updated);
    try {
      localStorage.setItem("ai_genesis_user_settings", JSON.stringify(updated));
      setToastMsg("Settings saved successfully!");
      setTimeout(() => setToastMsg(""), 3000);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <main
      className={`min-h-screen flex ${
        darkMode ? "bg-[#0F172A] text-white" : "bg-[#E5E9EE] text-[#1E293B]"
      }`}
    >
      {/* Mobile Sidebar */}
      <div className="lg:hidden">
        <Sidebar />
      </div>

      {/* Desktop Left Sidebar */}
      <div className="hidden lg:block shrink-0 h-screen sticky top-0 overflow-hidden">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 p-4 pt-16 lg:p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto w-full space-y-6 animate-message-in">
          {/* Toast Notice */}
          {toastMsg && (
            <div className="fixed top-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-emerald-600 text-white px-4 py-3 text-xs font-bold shadow-xl animate-message-in">
              <CheckCircle2 size={16} />
              <span>{toastMsg}</span>
            </div>
          )}

          {/* Header Card */}
          <div
            className={`rounded-3xl p-6 shadow-lg border transition-all ${
              darkMode
                ? "bg-[#121826] border-slate-800"
                : "bg-white border-gray-200/80 shadow-xs"
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 rounded-2xl bg-violet-600/10 flex items-center justify-center text-violet-500 shrink-0">
                <Settings size={26} />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">
                  Application Settings
                </h1>
                <p
                  className={`text-xs mt-1 ${
                    darkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  Manage themes, notifications, AI preferences, and security.
                </p>
              </div>
            </div>
          </div>

          {/* 1. Theme & Appearance */}
          <div
            className={`rounded-3xl p-6 border shadow-md space-y-4 ${
              darkMode
                ? "bg-[#121826] border-slate-800 text-white"
                : "bg-white border-gray-200/80 text-gray-900 shadow-xs"
            }`}
          >
            <h2 className="text-sm font-bold flex items-center gap-2 border-b border-gray-100 dark:border-slate-800/80 pb-3">
              <Sun size={18} className="text-amber-500" />
              <span>Theme &amp; Appearance</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <button
                onClick={() => {
                  if (darkMode) toggleTheme();
                  saveSettings({ ...settings, themeMode: "light" });
                }}
                className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                  !darkMode
                    ? "border-violet-500 bg-violet-500/10 font-bold"
                    : "border-slate-800 bg-[#1D2433] text-gray-400 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Sun size={18} className="text-amber-500" />
                  <span>Light Mode</span>
                </div>
                {!darkMode && <CheckCircle2 size={16} className="text-violet-500" />}
              </button>

              <button
                onClick={() => {
                  if (!darkMode) toggleTheme();
                  saveSettings({ ...settings, themeMode: "dark" });
                }}
                className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                  darkMode
                    ? "border-violet-500 bg-violet-500/10 font-bold text-white"
                    : "border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Moon size={18} className="text-violet-400" />
                  <span>Dark Mode</span>
                </div>
                {darkMode && <CheckCircle2 size={16} className="text-violet-500" />}
              </button>
            </div>
          </div>

          {/* 2. Language & AI Preferences */}
          <div
            className={`rounded-3xl p-6 border shadow-md space-y-4 ${
              darkMode
                ? "bg-[#121826] border-slate-800 text-white"
                : "bg-white border-gray-200/80 text-gray-900 shadow-xs"
            }`}
          >
            <h2 className="text-sm font-bold flex items-center gap-2 border-b border-gray-100 dark:border-slate-800/80 pb-3">
              <Bot size={18} className="text-violet-500" />
              <span>AI Preferences &amp; Language</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold mb-1.5 text-gray-400">
                  Default AI Model
                </label>
                <select
                  value={settings.aiModel}
                  onChange={(e) => saveSettings({ ...settings, aiModel: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                    darkMode
                      ? "bg-[#1D2433] border-slate-800 text-white"
                      : "bg-gray-50 border-gray-200 text-gray-900"
                  }`}
                >
                  <option value="GPT-5.5">GPT-5.5 Pro</option>
                  <option value="Gemini 2.5">Gemini 2.5 Flash</option>
                  <option value="Claude 3.7">Claude 3.7 Sonnet</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1.5 text-gray-400">
                  Interface Language
                </label>
                <select
                  value={settings.language}
                  onChange={(e) => saveSettings({ ...settings, language: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                    darkMode
                      ? "bg-[#1D2433] border-slate-800 text-white"
                      : "bg-gray-50 border-gray-200 text-gray-900"
                  }`}
                >
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="German">German</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <div className="flex items-center justify-between mb-1.5 text-xs">
                <span className="font-semibold text-gray-400">Creativity Temperature</span>
                <span className="font-bold text-violet-500">{settings.creativity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.creativity}
                onChange={(e) => saveSettings({ ...settings, creativity: parseInt(e.target.value) })}
                className="w-full accent-violet-600 h-1.5 rounded-lg bg-gray-200 dark:bg-slate-800 cursor-pointer"
              />
            </div>
          </div>

          {/* 3. Notification Preferences */}
          <div
            className={`rounded-3xl p-6 border shadow-md space-y-4 ${
              darkMode
                ? "bg-[#121826] border-slate-800 text-white"
                : "bg-white border-gray-200/80 text-gray-900 shadow-xs"
            }`}
          >
            <h2 className="text-sm font-bold flex items-center gap-2 border-b border-gray-100 dark:border-slate-800/80 pb-3">
              <Bell size={18} className="text-emerald-500" />
              <span>Notifications</span>
            </h2>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">Email Alerts</p>
                  <p className="text-gray-400 text-[11px]">Receive monthly usage and account summaries.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.emailNotifications}
                  onChange={(e) => saveSettings({ ...settings, emailNotifications: e.target.checked })}
                  className="accent-violet-600 h-4 w-4 rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-slate-800/60">
                <div>
                  <p className="font-semibold">Desktop Push Notifications</p>
                  <p className="text-gray-400 text-[11px]">Notify when AI finishes long background tasks.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.pushNotifications}
                  onChange={(e) => saveSettings({ ...settings, pushNotifications: e.target.checked })}
                  className="accent-violet-600 h-4 w-4 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Right Sidebar */}
      <div className="hidden xl:block shrink-0 h-screen sticky top-0 overflow-hidden p-4">
        <RightSidebar />
      </div>
    </main>
  );
}
