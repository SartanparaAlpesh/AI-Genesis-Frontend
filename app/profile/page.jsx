"use client";

import { useState, useRef } from "react";
import Sidebar from "../../component/dashboard/Sidebar";
import RightSidebar from "../../component/dashboard/RightSidebar";
import { useTheme } from "../../context/ThemeContext";
import { useUser } from "../../context/UserContext";
import {
  User,
  Mail,
  Briefcase,
  Calendar,
  Camera,
  Trash2,
  CheckCircle2,
  Save,
  ShieldCheck,
  Brain,
  Zap,
} from "lucide-react";

export default function ProfilePage() {
  const { darkMode } = useTheme();
  const {
    userName,
    userEmail,
    userRole,
    userJoinedDate,
    profileImage,
    userInitials,
    updateUserProfile,
    removeProfileImage,
    handleFileSelect,
  } = useUser();

  const fileInputRef = useRef(null);

  // Form State
  const [formData, setFormData] = useState({
    name: userName || "",
    email: userEmail || "",
    role: userRole || "",
  });

  const [toastMsg, setToastMsg] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaving(true);

    updateUserProfile({
      name: formData.name,
      email: formData.email,
      role: formData.role,
    });

    setTimeout(() => {
      setIsSaving(false);
      setToastMsg("Profile updated successfully!");
      setTimeout(() => setToastMsg(""), 3000);
    }, 300);
  };

  return (
    <main
      className={`min-h-screen flex ${
        darkMode ? "bg-[#0F172A] text-white" : "bg-[#E5E9EE] text-gray-900"
      }`}
    >
      {/* Hidden File Input for Avatar */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            handleFileSelect(e.target.files[0]);
          }
        }}
      />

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
          {/* Toast Alert */}
          {toastMsg && (
            <div className="fixed top-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-emerald-600 text-white px-4 py-3 text-xs font-bold shadow-xl animate-message-in">
              <CheckCircle2 size={16} />
              <span>{toastMsg}</span>
            </div>
          )}

          {/* Profile Banner & Header Card */}
          <div
            className={`rounded-3xl p-6 shadow-lg border relative overflow-hidden transition-all ${
              darkMode
                ? "bg-[#121826] border-slate-800"
                : "bg-white border-gray-200/80 shadow-xs"
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
              {/* Profile Avatar Container */}
              <div className="relative group">
                <div className="h-24 w-24 rounded-full overflow-hidden border-4 border-violet-500/30 bg-violet-600 flex items-center justify-center text-white font-bold text-3xl shadow-xl shrink-0">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="User Avatar"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span>{userInitials}</span>
                  )}
                </div>

                {/* Upload Hover Button */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Change Profile Picture"
                  className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-violet-600 text-white flex items-center justify-center shadow-lg hover:bg-violet-700 hover:scale-110 active:scale-95 transition cursor-pointer border-2 border-white dark:border-[#121826]"
                >
                  <Camera size={14} />
                </button>
              </div>

              {/* User Title & Quick Info */}
              <div className="text-center sm:text-left flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h1 className="text-2xl font-bold">{userName}</h1>
                    <p
                      className={`text-xs mt-0.5 font-medium ${
                        darkMode ? "text-violet-400" : "text-violet-600"
                      }`}
                    >
                      {userRole}
                    </p>
                  </div>

                  {profileImage && (
                    <button
                      onClick={removeProfileImage}
                      className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-500/20 text-red-500 hover:bg-red-500/10 text-xs font-semibold transition cursor-pointer self-center sm:self-auto"
                    >
                      <Trash2 size={13} />
                      <span>Remove Photo</span>
                    </button>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <Mail size={14} className="text-violet-400" />
                    {userEmail}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-violet-400" />
                    Member since {userJoinedDate}
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-500 font-semibold bg-emerald-500/10 px-2.5 py-0.5 rounded-md">
                    <ShieldCheck size={14} /> Account Verified
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div
              className={`rounded-2xl p-4 border flex items-center gap-3 ${
                darkMode
                  ? "bg-[#121826] border-slate-800"
                  : "bg-white border-gray-200/80 shadow-2xs"
              }`}
            >
              <div className="h-10 w-10 rounded-xl bg-violet-600/10 text-violet-500 flex items-center justify-center shrink-0">
                <Brain size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-400">Long Term Memories</p>
                <p className="text-sm font-bold mt-0.5">6 Active Entries</p>
              </div>
            </div>

            <div
              className={`rounded-2xl p-4 border flex items-center gap-3 ${
                darkMode
                  ? "bg-[#121826] border-slate-800"
                  : "bg-white border-gray-200/80 shadow-2xs"
              }`}
            >
              <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                <Zap size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-400">Short Term Memory</p>
                <p className="text-sm font-bold mt-0.5">Active Session</p>
              </div>
            </div>

            <div
              className={`rounded-2xl p-4 border flex items-center gap-3 ${
                darkMode
                  ? "bg-[#121826] border-slate-800"
                  : "bg-white border-gray-200/80 shadow-2xs"
              }`}
            >
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                <User size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-400">Current AI Model</p>
                <p className="text-sm font-bold mt-0.5">GPT-5.5 Pro</p>
              </div>
            </div>
          </div>

          {/* Edit Profile Information Form */}
          <div
            className={`rounded-3xl p-6 border shadow-md ${
              darkMode
                ? "bg-[#121826] border-slate-800 text-white"
                : "bg-white border-gray-200/80 text-gray-900 shadow-xs"
            }`}
          >
            <h2 className="text-base font-bold mb-4 flex items-center gap-2">
              <User size={18} className="text-violet-500" />
              <span>Edit Personal Details</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1.5 text-gray-400">
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border outline-none transition-all ${
                        darkMode
                          ? "bg-[#1D2433] border-slate-800 text-white focus:border-violet-500"
                          : "bg-gray-50 border-gray-200 text-gray-900 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1.5 text-gray-400">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border outline-none transition-all ${
                        darkMode
                          ? "bg-[#1D2433] border-slate-800 text-white focus:border-violet-500"
                          : "bg-gray-50 border-gray-200 text-gray-900 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      }`}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1.5 text-gray-400">
                  Role / Title
                </label>
                <div className="relative">
                  <Briefcase
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border outline-none transition-all ${
                      darkMode
                        ? "bg-[#1D2433] border-slate-800 text-white focus:border-violet-500"
                        : "bg-gray-50 border-gray-200 text-gray-900 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                    }`}
                  />
                </div>
              </div>

              <div className="flex items-center justify-end pt-4 border-t border-gray-100 dark:border-slate-800">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex items-center gap-2 rounded-2xl bg-violet-600 px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-violet-700 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                >
                  <Save size={15} />
                  <span>{isSaving ? "Saving..." : "Save Changes"}</span>
                </button>
              </div>
            </form>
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
