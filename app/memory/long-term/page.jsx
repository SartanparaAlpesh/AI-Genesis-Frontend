"use client";

import { useState, useEffect } from "react";
import Sidebar from "../../../component/dashboard/Sidebar";
import RightSidebar from "../../../component/dashboard/RightSidebar";
import { useTheme } from "../../../context/ThemeContext";
import {
  Brain,
  Search,
  Plus,
  Pin,
  Trash2,
  Edit3,
  Check,
  X,
  Sparkles,
  Calendar,
  Tag,
  AlertTriangle,
} from "lucide-react";

export default function LongTermMemoryPage() {
  const { darkMode } = useTheme();

  // Initial Default Memories
  const defaultMemories = [
    {
      id: "1",
      category: "Personal Info",
      title: "User Full Name",
      content: "Alpesh Parmar (BCA Student)",
      pinned: true,
      updatedAt: "Today, 10:30 AM",
    },
    {
      id: "2",
      category: "AI Config",
      title: "Preferred AI Model",
      content: "GPT-5.5 with Concise Professional Output",
      pinned: true,
      updatedAt: "Yesterday, 4:15 PM",
    },
    {
      id: "3",
      category: "Coding",
      title: "Favorite Programming Language",
      content: "JavaScript, Next.js, Python, & Tailwind CSS",
      pinned: true,
      updatedAt: "3 days ago",
    },
    {
      id: "4",
      category: "Preferences",
      title: "Communication Style",
      content: "Prefers concise, practical explanations with runnable code snippets.",
      pinned: false,
      updatedAt: "Aug 5, 2026",
    },
    {
      id: "5",
      category: "Language",
      title: "Preferred Language",
      content: "English (Technical terms in English)",
      pinned: false,
      updatedAt: "Aug 2, 2026",
    },
    {
      id: "6",
      category: "Instructions",
      title: "Code Quality Guidelines",
      content: "Always use modern React functional components with clean hooks and zero external dependencies.",
      pinned: false,
      updatedAt: "Jul 28, 2026",
    },
  ];

  const [memories, setMemories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingMemory, setEditingMemory] = useState(null);
  const [deletingMemoryId, setDeletingMemoryId] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    category: "Preferences",
    content: "",
    pinned: false,
  });

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("ai_genesis_long_term_memories");
      if (saved) {
        setMemories(JSON.parse(saved));
      } else {
        setMemories(defaultMemories);
        localStorage.setItem(
          "ai_genesis_long_term_memories",
          JSON.stringify(defaultMemories)
        );
      }
    } catch (e) {
      setMemories(defaultMemories);
    }
  }, []);

  // Save memories to localStorage
  const saveMemories = (updated) => {
    setMemories(updated);
    try {
      localStorage.setItem(
        "ai_genesis_long_term_memories",
        JSON.stringify(updated)
      );
    } catch (e) {
      console.error(e);
    }
  };

  // Categories list
  const categories = [
    "All",
    "Personal Info",
    "AI Config",
    "Coding",
    "Preferences",
    "Instructions",
    "Language",
  ];

  // Filtered & Sorted memories (pinned first)
  const filteredMemories = memories
    .filter((mem) => {
      const matchesSearch =
        mem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mem.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat =
        selectedCategory === "All" || mem.category === selectedCategory;
      return matchesSearch && matchesCat;
    })
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  // Toggle Pin
  const togglePin = (id) => {
    const updated = memories.map((m) =>
      m.id === id ? { ...m, pinned: !m.pinned } : m
    );
    saveMemories(updated);
  };

  // Handle Add/Edit Submit
  const handleSubmitForm = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) return;

    if (editingMemory) {
      // Edit mode
      const updated = memories.map((m) =>
        m.id === editingMemory.id
          ? {
              ...m,
              title: formData.title,
              category: formData.category,
              content: formData.content,
              pinned: formData.pinned,
              updatedAt: "Just now",
            }
          : m
      );
      saveMemories(updated);
      setEditingMemory(null);
    } else {
      // Create mode
      const newMemory = {
        id: Date.now().toString(),
        title: formData.title,
        category: formData.category,
        content: formData.content,
        pinned: formData.pinned,
        updatedAt: "Just now",
      };
      saveMemories([newMemory, ...memories]);
    }

    setFormData({ title: "", category: "Preferences", content: "", pinned: false });
    setIsAddModalOpen(false);
  };

  // Confirm Delete
  const confirmDelete = () => {
    if (!deletingMemoryId) return;
    const updated = memories.filter((m) => m.id !== deletingMemoryId);
    saveMemories(updated);
    setDeletingMemoryId(null);
  };

  // Open Edit Modal
  const openEditModal = (mem) => {
    setEditingMemory(mem);
    setFormData({
      title: mem.title,
      category: mem.category,
      content: mem.content,
      pinned: mem.pinned,
    });
    setIsAddModalOpen(true);
  };

  const getCategoryStyles = (category) => {
    switch (category) {
      case "Personal Info":
        return {
          badge: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
          borderLeft: "border-l-4 border-l-indigo-500",
        };
      case "AI Config":
        return {
          badge: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
          borderLeft: "border-l-4 border-l-teal-500",
        };
      case "Coding":
        return {
          badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
          borderLeft: "border-l-4 border-l-emerald-500",
        };
      case "Preferences":
        return {
          badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
          borderLeft: "border-l-4 border-l-amber-500",
        };
      case "Instructions":
        return {
          badge: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
          borderLeft: "border-l-4 border-l-rose-500",
        };
      case "Language":
        return {
          badge: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
          borderLeft: "border-l-4 border-l-sky-500",
        };
      default:
        return {
          badge: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
          borderLeft: "border-l-4 border-l-violet-500",
        };
    }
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
                <div className="h-12 w-12 rounded-2xl bg-violet-600/10 flex items-center justify-center text-violet-500 shrink-0">
                  <Brain size={26} />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">
                    Long Term Memory
                  </h1>
                  <p
                    className={`text-xs mt-1 ${
                      darkMode ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    Permanent facts and preferences remembered across future AI conversations.
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  setEditingMemory(null);
                  setFormData({
                    title: "",
                    category: "Preferences",
                    content: "",
                    pinned: false,
                  });
                  setIsAddModalOpen(true);
                }}
                className="flex items-center justify-center gap-2 rounded-2xl bg-violet-600 px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-violet-700 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer shrink-0"
              >
                <Plus size={16} />
                <span>Add Memory</span>
              </button>
            </div>

            {/* Search & Category Filter */}
            <div className="mt-6 flex flex-col md:flex-row gap-3">
              {/* Search Bar */}
              <div
                className={`flex-1 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border transition-all ${
                  darkMode
                    ? "bg-[#1D2433] border-slate-800 text-white focus-within:border-violet-500"
                    : "bg-white border-gray-200/80 text-gray-900 shadow-xs focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/20"
                }`}
              >
                <Search size={16} className="text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search long term memories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-xs outline-none"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")}>
                    <X size={14} className="text-gray-400 hover:text-white" />
                  </button>
                )}
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide py-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-violet-600 text-white shadow-md hover:bg-violet-700"
                        : darkMode
                        ? "bg-[#1D2433] text-gray-400 hover:text-white"
                        : "bg-white border border-gray-200/80 text-gray-600 hover:bg-gray-50 hover:text-gray-900 shadow-2xs"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Memories Grid */}
          {filteredMemories.length === 0 ? (
            <div
              className={`rounded-3xl p-12 text-center border ${
                darkMode
                  ? "bg-[#121826] border-slate-800 text-gray-400"
                  : "bg-white border-gray-200/80 text-gray-500 shadow-xs"
              }`}
            >
              <Brain size={40} className="mx-auto mb-3 text-violet-500/50" />
              <h3 className="text-base font-bold">No memories found</h3>
              <p className="text-xs mt-1">
                Try searching for something else or add a new memory manually.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredMemories.map((mem) => {
                const catStyle = getCategoryStyles(mem.category);

                return (
                  <div
                    key={mem.id}
                    className={`group relative rounded-3xl p-4 sm:p-4 border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${catStyle.borderLeft} ${
                      mem.pinned
                        ? darkMode
                          ? "border-violet-500/50 bg-[#121826] shadow-violet-950/20"
                          : "border-violet-300 bg-white shadow-violet-100/50"
                        : darkMode
                        ? "border-slate-800 bg-[#121826]/80 hover:bg-[#121826]"
                        : "border-gray-200/80 bg-white hover:border-gray-300 shadow-2xs"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${catStyle.badge}`}>
                          {mem.category}
                        </span>
                        {mem.pinned && (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md">
                            <Pin size={10} className="fill-amber-500" /> Pinned
                          </span>
                        )}
                      </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => togglePin(mem.id)}
                        title={mem.pinned ? "Unpin Memory" : "Pin Memory"}
                        className={`p-1.5 rounded-lg transition ${
                          mem.pinned
                            ? "text-amber-500 bg-amber-500/10"
                            : "text-gray-400 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <Pin size={14} className={mem.pinned ? "fill-amber-500" : ""} />
                      </button>

                      <button
                        onClick={() => openEditModal(mem)}
                        title="Edit Memory"
                        className="p-1.5 rounded-lg text-gray-400 hover:bg-violet-500/10 hover:text-violet-500 transition"
                      >
                        <Edit3 size={14} />
                      </button>

                      <button
                        onClick={() => setDeletingMemoryId(mem.id)}
                        title="Delete Memory"
                        className="p-1.5 rounded-lg text-gray-400 hover:bg-red-500/10 hover:text-red-500 transition"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <h3 className="mt-2.5 text-sm font-bold truncate leading-tight">
                    {mem.title}
                  </h3>

                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      darkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    {mem.content}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-gray-100 dark:border-slate-800/60 flex items-center justify-between text-[11px] text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {mem.updatedAt}
                    </span>
                  </div>
                </div>
              );
            })}
            </div>
          )}
        </div>
      </div>

      {/* Desktop Right Sidebar */}
      <div className="hidden xl:block shrink-0 h-screen sticky top-0 overflow-hidden p-4">
        <RightSidebar />
      </div>

      {/* Add / Edit Memory Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-message-in">
          <div
            className={`w-full max-w-md rounded-3xl p-6 border shadow-2xl transition-all ${
              darkMode
                ? "bg-[#121826] border-slate-800 text-white"
                : "bg-white border-gray-200 text-gray-900"
            }`}
          >
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-slate-800">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Brain size={18} className="text-violet-500" />
                {editingMemory ? "Edit Long Term Memory" : "Add Long Term Memory"}
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:text-white hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1.5 text-gray-400">
                  Memory Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Favorite Programming Language"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                    darkMode
                      ? "bg-[#1D2433] border-slate-800 text-white"
                      : "bg-gray-50 border-gray-200 text-gray-900"
                  }`}
                />
              </div>

              <div>
                <label className="block font-semibold mb-1.5 text-gray-400">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                    darkMode
                      ? "bg-[#1D2433] border-slate-800 text-white"
                      : "bg-gray-50 border-gray-200 text-gray-900"
                  }`}
                >
                  <option value="Personal Info">Personal Info</option>
                  <option value="AI Config">AI Config</option>
                  <option value="Coding">Coding</option>
                  <option value="Preferences">Preferences</option>
                  <option value="Instructions">Instructions</option>
                  <option value="Language">Language</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1.5 text-gray-400">
                  Memory Details / Value
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Prefers concise code with zero external library dependencies..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                    darkMode
                      ? "bg-[#1D2433] border-slate-800 text-white"
                      : "bg-gray-50 border-gray-200 text-gray-900"
                  }`}
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="pinCheck"
                  checked={formData.pinned}
                  onChange={(e) => setFormData({ ...formData, pinned: e.target.checked })}
                  className="accent-violet-600 h-4 w-4 rounded cursor-pointer"
                />
                <label htmlFor="pinCheck" className="font-semibold text-gray-300 cursor-pointer">
                  Pin this memory to top
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-gray-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-gray-100 dark:bg-slate-800 text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-violet-600 text-white hover:bg-violet-700 shadow-md cursor-pointer"
                >
                  Save Memory
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog Modal */}
      {deletingMemoryId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-message-in">
          <div
            className={`w-full max-w-sm rounded-3xl p-6 border shadow-2xl text-center ${
              darkMode
                ? "bg-[#121826] border-slate-800 text-white"
                : "bg-white border-gray-200 text-gray-900"
            }`}
          >
            <div className="h-12 w-12 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center mx-auto mb-3">
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-base font-bold">Delete Memory?</h3>
            <p className="text-xs text-gray-400 mt-1">
              Are you sure you want to delete this memory? The AI will no longer remember this information.
            </p>

            <div className="mt-6 flex items-center justify-center gap-3 text-xs">
              <button
                onClick={() => setDeletingMemoryId(null)}
                className="w-full py-2.5 rounded-xl font-semibold bg-gray-100 dark:bg-slate-800 text-gray-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="w-full py-2.5 rounded-xl font-bold bg-red-600 text-white hover:bg-red-700 shadow-md"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
