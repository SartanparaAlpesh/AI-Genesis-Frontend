"use client";

import { useState, useEffect } from "react";
import Sidebar from "../../../component/dashboard/Sidebar";
import RightSidebar from "../../../component/dashboard/RightSidebar";
import { useTheme } from "../../../context/ThemeContext";
import {
  Zap,
  Trash2,
  FileText,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Clock,
  RefreshCw,
  AlertCircle,
  Brain,
  X,
  FileCode,
} from "lucide-react";

export default function ShortTermMemoryPage() {
  const { darkMode } = useTheme();

  // Initial Short Term Session Memory Data
  const defaultSessionData = {
    sessionTitle: "Next.js & UI Customization Session",
    startedAt: "10 mins ago",
    contextSummary:
      "Active pair programming session building AI Genesis dashboard with React 19, Tailwind CSS, and dynamic memory state.",
    recentPrompts: [
      { text: "Add Long Term Memory and Short Term Memory to left sidebar", time: "2 mins ago" },
      { text: "Make welcome message dynamic based on logged in user", time: "15 mins ago" },
      { text: "Add chat settings dropdown for sliders icon", time: "25 mins ago" },
    ],
    uploadedFiles: [
      { name: "Sidebar.jsx", size: "9.4 KB", type: "JavaScript" },
      { name: "globals.css", size: "1.1 KB", type: "CSS" },
      { name: "UserContext.jsx", size: "9.8 KB", type: "JavaScript" },
    ],
    activeTasks: [
      { task: "Initialize Short Term Memory page view", completed: true },
      { task: "Enable session auto-clearing toggle", completed: true },
      { task: "Connect recent chat prompts to session context", completed: false },
    ],
  };

  const [sessionData, setSessionData] = useState(defaultSessionData);
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [savedSuccessMsg, setSavedSuccessMsg] = useState("");

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("ai_genesis_short_term_memory");
      if (saved) {
        setSessionData(JSON.parse(saved));
      } else {
        localStorage.setItem(
          "ai_genesis_short_term_memory",
          JSON.stringify(defaultSessionData)
        );
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Save session state
  const saveSessionState = (updated) => {
    setSessionData(updated);
    try {
      localStorage.setItem(
        "ai_genesis_short_term_memory",
        JSON.stringify(updated)
      );
    } catch (e) {
      console.error(e);
    }
  };

  // Clear Session handler
  const handleClearSession = () => {
    const cleared = {
      sessionTitle: "New Chat Session",
      startedAt: "Just now",
      contextSummary: "New chat session initialized. Ready for prompt input.",
      recentPrompts: [],
      uploadedFiles: [],
      activeTasks: [],
    };
    saveSessionState(cleared);
    setIsClearModalOpen(false);
    showNotice("Short term memory cleared successfully!");
  };

  // Delete individual file
  const removeFile = (index) => {
    const updatedFiles = sessionData.uploadedFiles.filter((_, i) => i !== index);
    saveSessionState({ ...sessionData, uploadedFiles: updatedFiles });
  };

  // Toast notice
  const showNotice = (msg) => {
    setSavedSuccessMsg(msg);
    setTimeout(() => setSavedSuccessMsg(""), 3000);
  };

  return (
    <main
      className={`min-h-screen flex ${
        darkMode ? "bg-[#0F172A] text-white" : "bg-[#E5E9EE] text-gray-900"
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
        <div className="max-w-6xl mx-auto w-full space-y-6 animate-message-in">
          {/* Toast Notification */}
          {savedSuccessMsg && (
            <div className="fixed top-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-emerald-500 text-white px-4 py-3 text-xs font-bold shadow-xl animate-message-in">
              <CheckCircle2 size={16} />
              <span>{savedSuccessMsg}</span>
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="h-12 w-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                  <Zap size={26} />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                    Short Term Memory
                  </h1>
                  <p
                    className={`text-xs mt-1 ${
                      darkMode ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    Temporary context and active assets held for the current conversation session.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setIsClearModalOpen(true)}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-red-500/10 border border-red-500/20 px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-500 hover:text-white hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                >
                  <Trash2 size={15} />
                  <span>Clear Session</span>
                </button>
              </div>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Active Context Card (Spans 2 cols on desktop) */}
            <div
              className={`md:col-span-2 rounded-3xl p-6 border shadow-md transition-all hover:shadow-lg ${
                darkMode
                  ? "bg-[#121826] border-slate-800"
                  : "bg-white border-gray-200/80 shadow-xs"
              }`}
            >
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800/80 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-amber-500" />
                  <h3 className="text-sm font-bold">Active Conversation Context</h3>
                </div>
                <span className="flex items-center gap-1 text-[11px] text-gray-400 bg-gray-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                  <Clock size={12} />
                  {sessionData.startedAt}
                </span>
              </div>

              <div>
                <h4 className="text-xs font-bold text-violet-400 uppercase tracking-wider mb-1">
                  Session Topic
                </h4>
                <p className="text-sm font-bold">{sessionData.sessionTitle}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Live Summary
                </h4>
                <p
                  className={`text-xs leading-relaxed ${
                    darkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {sessionData.contextSummary}
                </p>
              </div>
            </div>

            {/* Active Tasks Card */}
            <div
              className={`rounded-3xl p-6 border shadow-md space-y-4 transition-all hover:shadow-lg ${
                darkMode
                  ? "bg-[#121826] border-slate-800"
                  : "bg-white border-gray-200/80 shadow-xs"
              }`}
            >
              <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800/80 pb-3">
                <CheckCircle2 size={18} className="text-emerald-500" />
                <h3 className="text-sm font-bold">Active Goals / Tasks</h3>
              </div>

              <div className="space-y-2 text-xs">
                {sessionData.activeTasks.length === 0 ? (
                  <p className="text-gray-400 text-center py-4">No active tasks</p>
                ) : (
                  sessionData.activeTasks.map((t, idx) => (
                    <div
                      key={idx}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border ${
                        t.completed
                          ? darkMode
                            ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                            : "bg-emerald-50/80 border-emerald-200/80 text-emerald-700 font-medium"
                          : darkMode
                          ? "bg-[#1D2433] border-slate-800 text-gray-300"
                          : "bg-gray-50/80 border-gray-200/60 text-gray-700"
                      }`}
                    >
                      <CheckCircle2
                        size={15}
                        className={`shrink-0 mt-0.5 ${
                          t.completed ? "text-emerald-500" : "text-gray-400"
                        }`}
                      />
                      <span className="leading-snug">{t.task}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Uploaded Session Files */}
            <div
              className={`rounded-3xl p-6 border shadow-md space-y-4 transition-all hover:shadow-lg ${
                darkMode
                  ? "bg-[#121826] border-slate-800"
                  : "bg-white border-gray-200/80 shadow-xs"
              }`}
            >
              <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800/80 pb-3">
                <FileCode size={18} className="text-violet-500" />
                <h3 className="text-sm font-bold">Uploaded Session Assets</h3>
              </div>

              <div className="space-y-2 text-xs">
                {sessionData.uploadedFiles.length === 0 ? (
                  <p className="text-gray-400 text-center py-4">No files uploaded</p>
                ) : (
                  sessionData.uploadedFiles.map((file, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between p-3 rounded-2xl border ${
                        darkMode
                          ? "bg-[#1D2433] border-slate-800"
                          : "bg-gray-50/80 border-gray-200/60"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileText size={16} className="text-violet-500 shrink-0" />
                        <div className="min-w-0">
                          <p className="font-bold truncate text-xs">{file.name}</p>
                          <p className="text-[10px] text-gray-400">{file.size}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile(idx)}
                        className="p-1 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-500/10 transition"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Recent Session Prompts (Spans 2 cols) */}
            <div
              className={`md:col-span-2 rounded-3xl p-6 border shadow-md space-y-4 transition-all hover:shadow-lg ${
                darkMode
                  ? "bg-[#121826] border-slate-800"
                  : "bg-white border-gray-200/80 shadow-xs"
              }`}
            >
              <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800/80 pb-3">
                <MessageSquare size={18} className="text-teal-500" />
                <h3 className="text-sm font-bold">Recent Session Prompts</h3>
              </div>

              <div className="space-y-2.5 text-xs">
                {sessionData.recentPrompts.length === 0 ? (
                  <p className="text-gray-400 text-center py-6">
                    No prompts in current session yet.
                  </p>
                ) : (
                  sessionData.recentPrompts.map((p, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border ${
                        darkMode
                          ? "bg-[#1D2433] border-slate-800"
                          : "bg-gray-50/80 border-gray-200/60"
                      }`}
                    >
                      <p className="font-medium truncate pr-4 text-xs">{p.text}</p>
                      <span className="text-[10px] text-gray-400 shrink-0">{p.time}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Right Sidebar */}
      <div className="hidden xl:block shrink-0 h-screen sticky top-0 overflow-hidden p-4">
        <RightSidebar />
      </div>

      {/* Clear Session Confirmation Dialog Modal */}
      {isClearModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-message-in">
          <div
            className={`w-full max-w-sm rounded-3xl p-6 border shadow-2xl text-center ${
              darkMode
                ? "bg-[#121826] border-slate-800 text-white"
                : "bg-white border-gray-200 text-gray-900"
            }`}
          >
            <div className="h-12 w-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-3">
              <AlertCircle size={24} />
            </div>
            <h3 className="text-base font-bold">Clear Short Term Memory?</h3>
            <p className="text-xs text-gray-400 mt-1">
              This will wipe current conversation context, active assets, and recent prompt history. Long term memories will not be affected.
            </p>

            <div className="mt-6 flex items-center justify-center gap-3 text-xs">
              <button
                onClick={() => setIsClearModalOpen(false)}
                className="w-full py-2.5 rounded-xl font-semibold bg-gray-100 dark:bg-slate-800 text-gray-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleClearSession}
                className="w-full py-2.5 rounded-xl font-bold bg-amber-600 text-white hover:bg-amber-700 shadow-md"
              >
                Clear Session
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
