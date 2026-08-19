"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "../../context/ThemeContext";
import { useUser } from "../../context/UserContext";
import {
  ChevronDown,
  User,
  Settings,
  LogOut,
  Bell,
  Sun,
  Moon,
  FileText,
  ChevronRight,
  Camera,
  Trash2,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function RightSidebar() {
  const router = useRouter();
  const { darkMode, toggleTheme } = useTheme();
  const { profileImage, removeProfileImage, handleFileSelect, userName, userInitials, logoutUser } = useUser();

  const [openProfile, setOpenProfile] = useState(false);
  const [openNotification, setOpenNotification] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  
  const profileRef = useRef(null);
  const notificationRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target)
      ) {
        setOpenProfile(false);
      }
      if (
        notificationRef.current &&
        !notificationRef.current.contains(e.target)
      ) {
        setOpenNotification(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const notifications = [
    { title: "🎉 Welcome to AI Genesis", time: "2 min ago" },
    { title: "🤖 New AI Model Added", time: "15 min ago" },
    { title: "🚀 Dashboard Updated", time: "1 hour ago" },
  ];

  // Circular progress calculations for Usage (72%)
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const percentage = 72;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="w-full space-y-6 pb-6">
      {/* Hidden File Input for Avatar Upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            handleFileSelect(e.target.files[0]);
            setOpenProfile(false);
          }
        }}
      />

      {/* Top Header Actions */}
      <div className="flex items-center justify-end gap-2 relative">
        <div className="flex items-center gap-2">
          {/* Notifications Bell */}
          <div ref={notificationRef}>
            <button
              onClick={() => setOpenNotification(!openNotification)}
              className={`flex h-[42px] w-[42px] items-center justify-center rounded-xl transition-all hover:scale-105 cursor-pointer relative ${
                darkMode
                  ? "bg-[#1e293b]/70 hover:bg-slate-800 text-gray-300 hover:text-white"
                  : "bg-white hover:bg-white border border-gray-200/80 text-gray-700 shadow-xs hover:shadow-md hover:border-violet-500/40"
              }`}
            >
              <Bell size={18} />
              <span className="absolute right-3.5 top-3.5 h-1.5 w-1.5 rounded-full bg-red-500"></span>
            </button>

            {openNotification && (
              <div
                style={{ right: 0, left: 'auto', top: '100%', marginTop: '8px' }}
                className={`absolute z-50 w-72 overflow-hidden rounded-2xl border shadow-xl transition-all ${
                  darkMode
                    ? "border-slate-800 bg-[#121826] text-white"
                    : "border-gray-200 bg-white text-gray-900"
                }`}
              >
                <div className="border-b border-gray-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold">Notifications</h3>
                </div>

                <div className="max-h-60 overflow-y-auto">
                  {notifications.map(({ title, time }) => (
                    <div
                      key={title}
                      className="cursor-pointer px-4 py-3 text-xs transition border-b border-gray-100/50 dark:border-slate-800/40 hover:bg-violet-50 dark:hover:bg-[#1D2433]"
                    >
                      <p className="font-medium">{title}</p>
                      <span className="text-[10px] text-gray-400">{time}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full border-t border-gray-200 dark:border-slate-800 py-2.5 text-xs font-semibold text-violet-500 hover:bg-violet-50 dark:hover:bg-[#1D2433] transition">
                  View All Notifications
                </button>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`flex h-[42px] w-[42px] items-center justify-center rounded-xl transition-all hover:scale-105 cursor-pointer ${
              darkMode
                ? "bg-[#1e293b]/70 hover:bg-slate-800 text-yellow-500"
                : "bg-white hover:bg-white border border-gray-200/80 text-slate-700 shadow-xs hover:shadow-md hover:border-violet-500/40"
            }`}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Profile Dropdown */}
          <div ref={profileRef} className="shrink-0 relative">
            <button
              onClick={() => setOpenProfile(!openProfile)}
              className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full overflow-hidden hover:scale-105 transition-all shadow cursor-pointer focus:outline-none"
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

            {openProfile && (
              <div
                style={{ right: 0, left: 'auto', top: '100%', marginTop: '8px' }}
                className={`absolute z-50 w-56 overflow-hidden rounded-2xl border shadow-xl transition-all ${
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
                  {/* Change Photo Button */}
                  <button
                    onClick={() => {
                      fileInputRef.current?.click();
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

                  {/* Remove Photo Button */}
                  {profileImage && (
                    <button
                      onClick={() => {
                        removeProfileImage();
                        setOpenProfile(false);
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
                    onClick={() => setOpenProfile(false)}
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
                    onClick={() => setOpenProfile(false)}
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
                      setOpenProfile(false);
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
        </div>
      </div>

      {/* Knowledge Base Card */}
      <div
        className={`rounded-2xl p-5 border transition-all duration-300 ${
          darkMode
            ? "bg-[#121826] border-slate-800/40 text-white"
            : "bg-[#F8FAFC] border-gray-200/70 text-gray-900 shadow-2xs"
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold tracking-tight">Knowledge Base</h2>
          <button className="text-xs font-semibold text-violet-400 hover:text-violet-300 transition cursor-pointer">
            View all
          </button>
        </div>

        <div className="space-y-2.5">
          {[
            "AI_Genesis_Docs.pdf",
            "Python_Notes.pdf",
            "DAA_Summary.pdf",
            "Project_Ideas.docx",
          ].map((file) => (
            <div
              key={file}
              className={`flex items-center justify-between rounded-xl p-3 border transition-all duration-200 cursor-pointer ${
                darkMode
                  ? "border-slate-800/40 bg-[#1e293b]/10 hover:bg-[#1e293b]/30 text-gray-300 hover:text-white"
                  : "border-gray-200/60 bg-[#F1F5F9] hover:bg-gray-200/60 text-gray-700"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText size={16} className={darkMode ? "text-gray-400" : "text-gray-500"} />
                <span className="text-xs font-medium truncate pr-2">{file}</span>
              </div>
              <ChevronRight size={14} className="text-gray-400 shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* Usage Card */}
      <div
        className={`rounded-2xl p-5 border transition-all duration-300 ${
          darkMode
            ? "bg-[#121826] border-slate-800/40 text-white"
            : "bg-gradient-to-br from-[#F8FAFC] via-violet-50/20 to-purple-50/20 border-violet-100/80 text-gray-900 shadow-2xs hover:shadow-xs"
        }`}
      >
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-sm font-bold tracking-tight">Usage</h2>
          <span className="text-[11px] font-medium text-gray-400 dark:text-gray-500">This Month</span>
        </div>

        {/* Circular progress bar */}
        <div className="flex justify-center py-3">
          <div className="relative flex items-center justify-center">
            <svg className="h-28 w-28 transform -rotate-90">
              <defs>
                <linearGradient id="usageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              {/* Track */}
              <circle
                cx="56"
                cy="56"
                r="40"
                className={darkMode ? "stroke-slate-800" : "stroke-slate-100"}
                strokeWidth="7"
                fill="transparent"
              />
              {/* Progress */}
              <circle
                cx="56"
                cy="56"
                r="40"
                stroke="url(#usageGrad)"
                strokeWidth="7"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-lg font-bold tracking-tight">{percentage}%</span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400">Used</span>
            </div>
          </div>
        </div>

        <p className="text-center text-xs font-semibold text-gray-400 dark:text-gray-400 mt-1">
          72 / 100 messages used
        </p>

        {/* Horizontal linear progress bar matching radial */}
        <div className="mt-4">
          <div
            className={`h-2.5 w-full rounded-full overflow-hidden ${
              darkMode ? "bg-slate-800" : "bg-slate-100"
            }`}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-600 transition-all duration-500"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
      </div>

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
    </div>
  );
}