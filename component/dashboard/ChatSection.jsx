"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useUser } from "../../context/UserContext";
import ChatSettingsModal from "./ChatSettingsModal";
import {
  FileText,
  Image,
  SlidersHorizontal,
  SendHorizontal,
  X,
  LayoutGrid,
  Code2,
  BookOpen,
  Lightbulb,
  Check,
} from "lucide-react";

export default function ChatSection({ onChatStart, onInputFocus, pendingPrompt, clearPendingPrompt }) {
  const { darkMode } = useTheme();
  const { profileImage, activeChat, addMessageToChat, activeAiMode, setActiveAiMode } = useUser();

  const bottomRef = useRef(null);
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const settingsBtnRef = useRef(null);

  const messagesContainerRef = useRef(null);

  const [message, setMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isModePopupOpen, setIsModePopupOpen] = useState(false);
  const [isChangingMode, setIsChangingMode] = useState(false);

  const allModes = [
    {
      id: "explain",
      title: "Explain Mode",
      tooltip: "🟪 Explain Mode",
      color: "text-violet-500",
      bgColor: "bg-violet-500/10",
      badgeColor: "bg-violet-600",
    },
    {
      id: "coding",
      title: "Coding Mode",
      tooltip: "💻 Coding Mode",
      color: "text-teal-500",
      bgColor: "bg-teal-500/10",
      badgeColor: "bg-teal-500",
    },
    {
      id: "summary",
      title: "Summary Mode",
      tooltip: "📖 Summary Mode",
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
      badgeColor: "bg-emerald-500",
    },
    {
      id: "project",
      title: "Project Mode",
      tooltip: "💡 Project Mode",
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
      badgeColor: "bg-amber-500",
    },
  ];

  const getModeIcon = (id) => {
    switch (id) {
      case "explain":
        return LayoutGrid;
      case "coding":
        return Code2;
      case "summary":
        return BookOpen;
      default:
        return LayoutGrid;
    }
  };

  const getCleanFileType = (file) => {
    if (!file || !file.name) return "FILE";
    const extMatch = file.name.lastIndexOf(".");
    if (extMatch !== -1) {
      const ext = file.name.substring(extMatch + 1).toUpperCase();
      if (ext.length <= 5) return ext;
    }
    return "FILE";
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const messages = activeChat ? activeChat.messages : [];

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const getTime = () => {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  useEffect(() => {
    if (pendingPrompt) {
      const userMessage = {
        type: "user",
        text: pendingPrompt,
        file: null,
        time: getTime(),
      };
      const aiReply = {
        type: "ai",
        text: "This is an intelligent AI response based on your prompt.",
        file: null,
        time: getTime(),
      };
      addMessageToChat(userMessage, aiReply);
      onChatStart?.();
      clearPendingPrompt?.();
    }
  }, [pendingPrompt]);

  const sendMessage = () => {
    if (!message.trim() && !selectedFile) return;

    onChatStart?.();

    const userMessage = {
      type: "user",
      text: message,
      file: selectedFile,
      image: imagePreview,
      time: getTime(),
    };

    const aiReply = {
      type: "ai",
      text: `I've analyzed your prompt "${message.trim()}". Here is the solution you need!`,
      file: null,
      time: getTime(),
    };

    addMessageToChat(userMessage, aiReply);

    setMessage("");
    setSelectedFile(null);
    setImagePreview(null);
  };

  return (
    <section
      className={`h-full flex flex-col rounded-3xl p-4 shadow-lg transition-all duration-300 ${
        darkMode
          ? "bg-[#121826] text-white"
          : "bg-[#F8FAFC] border border-gray-200/70 text-gray-900"
      }`}
    >
      {/* Messages — scrolls internally, fills all available space */}
      <div ref={messagesContainerRef} className="flex-1 min-h-0 overflow-y-auto scrollbar-hide pb-2">
        {messages.map((msg, index) =>
          msg.type === "user" ? (
            /* User message */
            <div key={index} className="mb-4 animate-message-in">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="You"
                      className="h-9 w-9 shrink-0 rounded-full object-cover shadow-sm border border-violet-500/30"
                    />
                  ) : (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">
                      A
                    </div>
                  )}

                  <div>
                    <h3 className="text-sm font-semibold">You</h3>

            {msg.image && (
                        <img
                            src={msg.image}
                            alt="Uploaded"
                            className="mb-2 h-28 w-28 rounded-2xl object-cover border border-white/10"
                        />
                 )}

                {msg.file && !msg.image && (                 
                     <div
                        className={`mt-2 mb-2 rounded-lg px-3 py-2 text-sm ${
                          darkMode ? "bg-[#1D2433]" : "bg-gray-100"
                        }`}
                      >
                        📄 {msg.file.name}
                      </div>
                    )}

                    {msg.text && (
                      <p
                        className={`mt-1 text-sm ${
                          darkMode ? "text-gray-300" : "text-gray-600"
                        }`}
                      >
                        {msg.text}
                      </p>
                    )}
                  </div>
                </div>

                <span
                  className={`shrink-0 text-xs ${
                    darkMode ? "text-gray-500" : "text-gray-400"
                  }`}
                >
                  {msg.time}
                </span>
              </div>
            </div>
          ) : (
            /* AI message */
            <div
              key={index}
              className={`mb-4 rounded-2xl border p-4 animate-message-in ${
                darkMode
                  ? "border-white/10 bg-[#1D2433]"
                  : "border-gray-200 bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  {/* OpenAI-style spiral icon for AI */}
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1e293b] border border-white/10">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-violet-400">
                      <path d="M21.74 11.23a4.7 4.7 0 0 0-.25-1.92 4.75 4.75 0 0 0-1.38-1.78 4.8 4.8 0 0 0-.3-2.6 4.74 4.74 0 0 0-1.85-2.29 4.74 4.74 0 0 0-2.6-.46A4.75 4.75 0 0 0 13.5 1h-3a4.75 4.75 0 0 0-1.86 1.18 4.74 4.74 0 0 0-2.6.46 4.74 4.74 0 0 0-1.85 2.29 4.8 4.8 0 0 0-.3 2.6 4.75 4.75 0 0 0-1.38 1.78 4.7 4.7 0 0 0-.25 1.92 4.75 4.75 0 0 0 1.18 1.86 4.7 4.7 0 0 0 .25 1.92 4.75 4.75 0 0 0 1.38 1.78 4.8 4.8 0 0 0 .3 2.6 4.74 4.74 0 0 0 1.85 2.29 4.74 4.74 0 0 0 2.6.46 4.75 4.75 0 0 0 1.86 1.18h3a4.75 4.75 0 0 0 1.86-1.18 4.74 4.74 0 0 0 2.6-.46 4.74 4.74 0 0 0 1.85-2.29 4.8 4.8 0 0 0 .3-2.6 4.75 4.75 0 0 0 1.38-1.78 4.7 4.7 0 0 0 .25-1.92 4.75 4.75 0 0 0-1.18-1.86zm-8.24 8.65c-.75.44-1.63.5-2.43.19l4.5-2.6 2.43 1.41a2.82 2.82 0 0 1-1.42 2.45c-1 .58-2.13.68-3.08.55zm-5.78-2c-.44-.75-.5-1.63-.19-2.43l4.5 2.6-2.43 1.41a2.82 2.82 0 0 1-2.45-1.42c-.58-1-.68-2.13-.55-3.08zm-1.47-5.78c.44-.75 1.25-1.25 2.14-1.38l.06 5.2-2.43 1.41a2.82 2.82 0 0 1-1.42-2.45c-.06-1.15.22-2.27.65-3.2zm6.27-5.59c.75-.44 1.63-.5 2.43-.19l-4.5 2.6-2.43-1.41a2.82 2.82 0 0 1 1.42-2.45c1-.58 2.13-.68 3.08-.55zm5.78 2c.44.75.5 1.63.19 2.43l-4.5-2.6 2.43-1.41a2.82 2.82 0 0 1 2.45 1.42c.58 1 .68 2.13.55 3.08zm1.47 5.78c-.44.75-1.25 1.25-2.14 1.38l-.06-5.2 2.43-1.41a2.82 2.82 0 0 1 1.42 2.45c.06 1.15-.22 2.27-.65 3.2z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-violet-500">
                    AI Genesis
                  </h3>
                </div>

                <span
                  className={`text-xs ${
                    darkMode ? "text-gray-500" : "text-gray-400"
                  }`}
                >
                  {msg.time}
                </span>
              </div>

              <p
                className={`mt-3 text-sm leading-6 ${
                  darkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                {msg.text}
              </p>
            </div>
          )
        )}

        <div ref={bottomRef} />
      </div>

      {/* Message Box — always pinned at bottom, never moves */}
      <div
        className={`mt-3 shrink-0 rounded-2xl border p-4 ${
          darkMode
            ? "border-white/10 bg-[#1D2433]"
            : "border-gray-200/80 bg-[#EEF2F7]"
        }`}
      >
        {/* Content column: file preview + text input */}
        <div className="flex flex-col">

           {imagePreview && (
<div className="group relative mb-3 inline-flex w-fit">   
     <img
      src={imagePreview}
      alt="Preview"
className="h-24 w-24 rounded-2xl object-cover border border-white/10"
   />

    <button
      onClick={() => {
        setSelectedFile(null);
        setImagePreview(null);
      }}
      className="absolute -top-2 -right-2 hidden h-7 w-7 items-center justify-center rounded-full bg-white text-black shadow-md transition group-hover:flex hover:bg-red-500 hover:text-white"
    >
      <X size={14} />
    </button>
  </div>
)}
{selectedFile && !imagePreview && (           
<div className="relative mb-3 inline-flex max-w-sm items-center gap-3 rounded-2xl border border-white/10 bg-[#121826] px-4 py-3 pr-12">  <span className="text-lg">📄</span>

  <div className="min-w-0">
    <p className="truncate text-sm font-medium">
      {selectedFile.name}
    </p>

    <p className="text-xs text-gray-400 font-medium tracking-wide">
      {getCleanFileType(selectedFile)} {selectedFile.size ? `• ${formatFileSize(selectedFile.size)}` : ""}
    </p>
  </div>

 <button
  onClick={() => setSelectedFile(null)}
  className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full text-gray-400 transition hover:bg-white/10 hover:text-red-500"
>
  <X size={16} />
</button>
</div>
          )}

          <input
            type="text"
            value={message}
            onFocus={() => onInputFocus?.()}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            placeholder="Type your message..."
            className={`w-full bg-transparent text-sm outline-none ${
              darkMode
                ? "text-white placeholder:text-gray-500"
                : "text-gray-900 placeholder:text-gray-400"
            }`}
          />
        </div>

        {/* Bottom toolbar: always stays at the bottom */}
        <div className="mt-4 flex items-center justify-between">
          <div
            className={`flex items-center gap-4 ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}
          >
            <>
              <input
                ref={fileInputRef}
                type="file"
                hidden
                onChange={(e) => {
                  if (e.target.files?.length) {
                    setSelectedFile(e.target.files[0]);
                  }
                }}
              />
              <FileText
                size={20}
                onClick={() => fileInputRef.current.click()}
                className="cursor-pointer transition hover:text-violet-500"
              />
            </>

           <>
  <input
    ref={imageInputRef}
    type="file"
    accept="image/*"
    hidden
   onChange={(e) => {
  if (e.target.files?.length) {
    const file = e.target.files[0];

    setSelectedFile(file);
    setImagePreview(URL.createObjectURL(file));
  }
}}
  />

  <Image
    size={18}
    onClick={() => imageInputRef.current.click()}
    className="cursor-pointer transition hover:text-violet-500"
  />
</>

            <div ref={settingsBtnRef} className="relative inline-flex items-center">
              <SlidersHorizontal
                size={20}
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className={`cursor-pointer transition hover:text-violet-500 ${
                  isSettingsOpen ? "text-violet-500 scale-110" : ""
                }`}
              />

              <ChatSettingsModal
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
                onClearChat={() => {
                  setActiveAiMode(null);
                }}
                anchorRef={settingsBtnRef}
              />
            </div>

            {/* Active AI Mode Indicator Icon & Divider Line */}
            {activeAiMode && (
              <div className="flex items-center gap-2 animate-message-in transition-all duration-300">
                <div className="h-4 w-[1px] bg-gray-300 dark:bg-slate-700 mx-0.5" />

                <div className="relative group">
                  <button
                    type="button"
                    onClick={() => setIsModePopupOpen(!isModePopupOpen)}
                    className={`p-1.5 rounded-xl transition-all duration-200 cursor-pointer ${activeAiMode.bgColor} ${activeAiMode.color} hover:scale-110 active:scale-95 shadow-2xs`}
                  >
                    {(() => {
                      const ModeIcon = getModeIcon(activeAiMode.id);
                      return <ModeIcon size={20} />;
                    })()}
                  </button>

                  {/* Tooltip on Hover */}
                  <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-max rounded-lg border border-gray-200/80 dark:border-slate-800 bg-white/95 dark:bg-[#121826]/95 px-2.5 py-1 text-[11px] font-bold shadow-xl backdrop-blur-md z-50 animate-message-in">
                    {activeAiMode.tooltip}
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={sendMessage}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white transition hover:bg-violet-700 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <SendHorizontal size={18} />
          </button>
        </div>
      </div>

      {/* Mode Popup Modal */}
      {isModePopupOpen && activeAiMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-message-in">
          <div
            className={`w-full max-w-xs rounded-3xl p-5 border shadow-2xl transition-all ${
              darkMode
                ? "border-slate-800 bg-[#121826] text-white"
                : "border-gray-200 bg-white text-gray-900"
            }`}
          >
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800/80 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-md text-white text-[10px] font-bold ${activeAiMode.badgeColor}`}>
                  Active Mode
                </span>
                <h3 className="text-xs font-bold">{activeAiMode.title}</h3>
              </div>
              <button
                onClick={() => {
                  setIsModePopupOpen(false);
                  setIsChangingMode(false);
                }}
                className="p-1 rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <p className="text-xs text-gray-400 mb-4">
              Current Mode: <strong className="text-violet-400">{activeAiMode.title}</strong>
            </p>

            {/* Mode Switcher */}
            {isChangingMode && (
              <div className="space-y-1.5 mb-4 animate-message-in">
                {allModes.map((m) => {
                  const IconComp = getModeIcon(m.id);
                  return (
                    <button
                      key={m.id}
                      onClick={() => {
                        setActiveAiMode(m);
                        setIsChangingMode(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border transition cursor-pointer ${
                        activeAiMode.id === m.id
                          ? "border-violet-500 bg-violet-500/10 font-bold"
                          : darkMode
                          ? "border-slate-800 bg-[#1D2433] hover:bg-slate-800 text-gray-300"
                          : "border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <IconComp size={15} className={m.color} />
                        <span>{m.title}</span>
                      </div>
                      {activeAiMode.id === m.id && <Check size={14} className="text-violet-500" />}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex items-center gap-2 text-xs">
              <button
                onClick={() => setIsChangingMode(!isChangingMode)}
                className="flex-1 py-2 rounded-xl font-semibold border border-violet-500/30 text-violet-500 hover:bg-violet-500/10 transition cursor-pointer"
              >
                {isChangingMode ? "Hide Switcher" : "Change Mode"}
              </button>

              <button
                onClick={() => {
                  setActiveAiMode(null);
                  setIsModePopupOpen(false);
                  setIsChangingMode(false);
                }}
                className="flex-1 py-2 rounded-xl font-semibold border border-red-500/30 text-red-500 hover:bg-red-500/10 transition cursor-pointer"
              >
                Clear Mode
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}