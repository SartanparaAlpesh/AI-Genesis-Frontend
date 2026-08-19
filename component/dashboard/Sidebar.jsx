"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "../../context/ThemeContext";
import { useUser } from "../../context/UserContext";
import { useState, useRef, useEffect } from "react";

import {
  Menu,
  X,
  Plus,
  Home,
  Bot,
  BookOpen,
  Brain,
  Zap,
  FileText,
  Settings,
  ChevronDown,
  Camera,
  Trash2,
  User,
  LogOut,
  Pin,
  Edit3,
  MessageSquare,
  Search,
  Check,
} from "lucide-react";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const { darkMode } = useTheme();
  const {
    profileImage,
    removeProfileImage,
    handleFileSelect,
    userName,
    userInitials,
    logoutUser,
    chats,
    activeChatId,
    startNewChat,
    selectChat,
    deleteChat,
    renameChat,
    togglePinChat,
  } = useUser();

  const [isOpen, setIsOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [openTopProfile, setOpenTopProfile] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  // Chat inline edit state
  const [editingChatId, setEditingChatId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [recentSearch, setRecentSearch] = useState("");

  const sidebarFileRef = useRef(null);
  const topProfileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (topProfileRef.current && !topProfileRef.current.contains(e.target)) {
        setOpenTopProfile(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    { href: "/dashboard", icon: Home, label: "Home" },
    { href: "/models", icon: Bot, label: "AI Models" },
    { href: "/knowledge", icon: BookOpen, label: "Knowledge Base" },
    { href: "/documents", icon: FileText, label: "Documents" },
    { href: "/settings", icon: Settings, label: "Settings" },
    {
      href: "/memory/long-term",
      icon: Brain,
      label: "Long Term Memory",
      tooltipTitle: "🧠 Long Term Memory",
      tooltipText:
        "This data is permanent and will be remembered across future conversations until you delete it.",
    },
    {
      href: "/memory/short-term",
      icon: Zap,
      label: "Short Term Memory",
      tooltipTitle: "⚡ Short Term Memory",
      tooltipText:
        "This data is temporary and will be automatically deleted after 7 days unless saved to Long Term Memory.",
    },
  ];

  return (
    <>
      <input
        ref={sidebarFileRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            handleFileSelect(e.target.files[0]);
            setShowProfileMenu(false);
            setOpenTopProfile(false);
          }
        }}
      />

      {/* Mobile Top-Left Hamburger Menu */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-4 z-50 rounded-xl bg-violet-600 p-3 text-white lg:hidden cursor-pointer shadow-md hover:scale-105 transition-all"
      >
        <Menu size={20} />
      </button>

      {/* Mobile & Tablet Top-Right Profile Avatar */}
      <div ref={topProfileRef} className="fixed right-4 top-4 z-50 xl:hidden">
        <button
          onClick={() => setOpenTopProfile(!openTopProfile)}
          className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full overflow-hidden hover:scale-105 transition-all shadow-md cursor-pointer focus:outline-none"
        >
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="h-full w-full object-cover rounded-full border border-violet-500/40 animate-message-in"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-violet-600 text-sm font-bold text-white">
              {userInitials}
            </div>
          )}
        </button>

        {openTopProfile && (
          <div
            className={`absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-2xl border shadow-xl transition-all z-50 ${
              darkMode
                ? "border-slate-800 bg-[#121826] text-white"
                : "border-gray-200 bg-white text-gray-900"
            }`}
          >
            <div className="px-4 py-3 border-b border-gray-100 dark:border-slate-800/50 flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 rounded-full overflow-hidden bg-violet-600 flex items-center justify-center text-white font-bold text-sm">
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  userInitials
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold truncate">{userName || "User"}</p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">BCA Student</p>
              </div>
            </div>

            <div className="p-1.5 space-y-0.5">
              <button
                onClick={() => {
                  sidebarFileRef.current?.click();
                  setOpenTopProfile(false);
                }}
                className={`flex w-full items-center gap-3 px-3 py-2 text-xs font-medium rounded-lg cursor-pointer transition-all duration-200 ${
                  darkMode
                    ? "text-violet-400 hover:bg-violet-500/10"
                    : "text-violet-600 hover:bg-violet-50/80"
                }`}
              >
                <Camera size={15} />
                Change Photo
              </button>

              {profileImage && (
                <button
                  onClick={() => {
                    removeProfileImage();
                    setOpenTopProfile(false);
                  }}
                  className={`flex w-full items-center gap-3 px-3 py-2 text-xs font-medium rounded-lg cursor-pointer transition-all duration-200 ${
                    darkMode
                      ? "text-amber-400 hover:bg-amber-500/10"
                      : "text-amber-600 hover:bg-amber-50/80"
                  }`}
                >
                  <Trash2 size={15} />
                  Remove Photo
                </button>
              )}

              <div className="my-1 border-t border-gray-100 dark:border-slate-800/60" />

              <Link
                href="/profile"
                onClick={() => setOpenTopProfile(false)}
                className={`flex w-full items-center gap-3 px-3 py-2 text-xs font-medium rounded-lg cursor-pointer transition-all duration-200 ${
                  darkMode
                    ? "text-gray-200 hover:bg-slate-800/60"
                    : "text-gray-700 hover:bg-slate-100/70"
                }`}
              >
                <User size={15} />
                My Profile
              </Link>
              <Link
                href="/settings"
                onClick={() => setOpenTopProfile(false)}
                className={`flex w-full items-center gap-3 px-3 py-2 text-xs font-medium rounded-lg cursor-pointer transition-all duration-200 ${
                  darkMode
                    ? "text-gray-200 hover:bg-slate-800/60"
                    : "text-gray-700 hover:bg-slate-100/70"
                }`}
              >
                <Settings size={15} />
                Settings
              </Link>

              <div className="my-1 border-t border-gray-100 dark:border-slate-800/60" />

              <button
                onClick={() => {
                  setOpenTopProfile(false);
                  setIsLogoutModalOpen(true);
                }}
                className={`flex w-full items-center gap-3 px-3 py-2 text-xs font-medium rounded-lg cursor-pointer transition-all duration-200 ${
                  darkMode
                    ? "text-red-400 hover:bg-red-500/10"
                    : "text-red-600 hover:bg-red-50/80"
                }`}
              >
                <LogOut size={15} />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-64 min-w-[256px] max-w-[256px] box-border flex-col transform transition-transform duration-300 lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${
          darkMode
            ? "bg-[#111827] text-white"
            : "border-r border-gray-200/80 bg-[#F3F6FA] text-gray-900"
        }`}
      >
        <div className="flex-1 overflow-y-auto p-5 scrollbar-hide">
          {/* Mobile Close */}
          <div className="mb-4 flex justify-end lg:hidden">
            <button onClick={() => setIsOpen(false)}>
              <X size={22} />
            </button>
          </div>

          {/* Logo */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold">
              AI Genesis
            </h1>

            <p
              className={`mt-1 text-xs ${
                darkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Your AI Workspace
            </p>
          </div>

          {/* New Chat Button */}
          <button
            onClick={() => {
              startNewChat();
              if (pathname !== "/dashboard" && pathname !== "/") {
                router.push("/dashboard");
              }
              setIsOpen(false);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 py-3 font-medium text-white transition hover:scale-[1.02] cursor-pointer shadow-md active:scale-95"
          >
            <Plus size={18} />
            New Chat
          </button>

          {/* Menu */}
          <nav className="mt-6 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href === "/dashboard" && (pathname === "/" || pathname === "/dashboard"));

              return (
                <div key={item.href} className="relative group">
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                      isActive
                        ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white font-medium shadow-md"
                        : darkMode
                        ? "hover:bg-white/10 text-gray-300 hover:text-white"
                        : "hover:bg-gray-100 text-gray-700 hover:text-gray-900"
                    }`}
                  >
                    <Icon size={18} />
                    <span className="text-sm">
                      {item.label}
                    </span>
                  </Link>

                  {/* Attached Tooltip - Compact & Centered Directly Above Button */}
                  {item.tooltipTitle && (
                    <div
                      className={`pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden sm:group-hover:block w-max max-w-[230px] rounded-lg border p-2.5 shadow-xl transition-all duration-200 animate-message-in backdrop-blur-xl z-50 ${
                        darkMode
                          ? "border-slate-800 bg-[#121826]/95 text-white shadow-violet-950/30"
                          : "border-gray-200 bg-white/95 text-gray-900 shadow-lg"
                      }`}
                    >
                      {/* Arrow pointing down to hovered button */}
                      <div
                        className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#121826]"
                      />

                      <div className="flex items-center gap-1 text-[11px] font-bold text-violet-400">
                        <span>{item.tooltipTitle}</span>
                      </div>
                      <p
                        className={`mt-0.5 text-[11px] leading-snug font-normal ${
                          darkMode ? "text-gray-300" : "text-gray-600"
                        }`}
                      >
                        {item.tooltipText}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Recent Conversations */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <p
                className={`text-xs uppercase tracking-widest font-bold ${
                  darkMode ? "text-gray-500" : "text-gray-400"
                }`}
              >
                Recent
              </p>
              {chats.length > 3 && (
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={recentSearch}
                    onChange={(e) => setRecentSearch(e.target.value)}
                    className={`w-24 px-2 py-0.5 rounded-lg text-[11px] border outline-none ${
                      darkMode
                        ? "bg-[#1D2433] border-slate-800 text-white placeholder-gray-500"
                        : "bg-gray-100 border-gray-200 text-gray-800 placeholder-gray-400"
                    }`}
                  />
                </div>
              )}
            </div>

            <div className="space-y-1">
              {chats.length === 0 ? (
                <p className="text-xs text-gray-400 italic px-2">No recent chats yet.</p>
              ) : (
                chats
                  .filter((c) =>
                    c.title.toLowerCase().includes(recentSearch.toLowerCase())
                  )
                  .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0))
                  .map((chat) => {
                    if (editingChatId === chat.id) {
                      return (
                        <div
                          key={chat.id}
                          className="flex items-center gap-1 px-2 py-1.5 bg-violet-500/10 rounded-xl border border-violet-500/30"
                        >
                          <input
                            type="text"
                            autoFocus
                            value={editingTitle}
                            onChange={(e) => setEditingTitle(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                renameChat(chat.id, editingTitle);
                                setEditingChatId(null);
                              }
                              if (e.key === "Escape") setEditingChatId(null);
                            }}
                            className="w-full bg-transparent text-xs outline-none font-medium text-violet-500"
                          />
                          <button
                            onClick={() => {
                              renameChat(chat.id, editingTitle);
                              setEditingChatId(null);
                            }}
                            className="text-emerald-500 p-1 hover:bg-emerald-500/10 rounded"
                          >
                            <Check size={13} />
                          </button>
                          <button
                            onClick={() => setEditingChatId(null)}
                            className="text-gray-400 p-1 hover:bg-red-500/10 rounded"
                          >
                            <X size={13} />
                          </button>
                        </div>
                      );
                    }

                    const isActive = activeChatId === chat.id;

                    return (
                      <div
                        key={chat.id}
                        onClick={() => {
                          selectChat(chat.id);
                          if (pathname !== "/dashboard" && pathname !== "/") {
                            router.push("/dashboard");
                          }
                          setIsOpen(false);
                        }}
                        className={`group relative flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                          isActive
                            ? "bg-violet-600/15 text-violet-500 font-bold border border-violet-500/30"
                            : darkMode
                            ? "text-gray-300 hover:bg-white/10 hover:text-white"
                            : "text-gray-700 hover:bg-gray-200/60 hover:text-gray-900"
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          <MessageSquare
                            size={14}
                            className={
                              isActive ? "text-violet-500 shrink-0" : "text-gray-400 shrink-0"
                            }
                          />
                          <span className="truncate">{chat.title}</span>
                        </div>

                        {/* Hover Quick Actions */}
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              togglePinChat(chat.id);
                            }}
                            title={chat.pinned ? "Unpin Chat" : "Pin Chat"}
                            className={`p-1 rounded transition ${
                              chat.pinned
                                ? "text-amber-500"
                                : "text-gray-400 hover:text-violet-400"
                            }`}
                          >
                            <Pin
                              size={12}
                              className={chat.pinned ? "fill-amber-500" : ""}
                            />
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingChatId(chat.id);
                              setEditingTitle(chat.title);
                            }}
                            title="Rename Chat"
                            className="p-1 text-gray-400 hover:text-violet-400 transition"
                          >
                            <Edit3 size={12} />
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteChat(chat.id);
                            }}
                            title="Delete Chat"
                            className="p-1 text-gray-400 hover:text-red-400 transition"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    );
                  })
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Logout Confirmation Modal */}
      {isLogoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-message-in">
          <div
            className={`w-full max-w-sm rounded-3xl p-6 border shadow-2xl text-center ${
              darkMode
                ? "bg-[#121826] border-slate-800 text-white"
                : "bg-white border-gray-200 text-gray-900"
            }`}
          >
            <div className="h-12 w-12 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center mx-auto mb-3">
              <LogOut size={24} />
            </div>
            <h3 className="text-base font-bold">Confirm Logout</h3>
            <p className="text-xs text-gray-400 mt-1">
              Are you sure you want to log out of AI Genesis?
            </p>

            <div className="mt-6 flex items-center justify-center gap-3 text-xs">
              <button
                onClick={() => setIsLogoutModalOpen(false)}
                className="w-full py-2.5 rounded-xl font-semibold bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  logoutUser();
                  router.push("/login");
                }}
                className="w-full py-2.5 rounded-xl font-bold bg-red-600 text-white hover:bg-red-700 shadow-md cursor-pointer transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}