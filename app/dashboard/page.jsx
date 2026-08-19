"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ChatSection from "../../component/dashboard/ChatSection";
import Sidebar from "../../component/dashboard/Sidebar";
import HeroSection from "../../component/dashboard/HeroSection";
import RightSidebar from "../../component/dashboard/RightSidebar";
import { useTheme } from "../../context/ThemeContext";
import { useUser } from "../../context/UserContext";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const { darkMode } = useTheme();
  const { welcomeMessage } = useUser();
  const [hasStartedChat, setHasStartedChat] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [shouldRenderHero, setShouldRenderHero] = useState(true);
  const [pendingPrompt, setPendingPrompt] = useState("");
  const [isFocusMode, setIsFocusMode] = useState(false);

  useEffect(() => {
    try {
      const isAuth = localStorage.getItem("ai_genesis_authenticated") === "true";
      if (!isAuth) {
        router.replace("/login");
      }
    } catch (e) {
      console.error("Dashboard auth check error:", e);
    }
  }, [router]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isFocusMode) {
        setIsFocusMode(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFocusMode]);

  const triggerExit = (promptText = "") => {
    setIsFocusMode(true);
    if (isExiting || hasStartedChat) return;
    if (promptText) setPendingPrompt(promptText);
    setIsExiting(true);

    setTimeout(() => {
      setHasStartedChat(true);
      setShouldRenderHero(false);
    }, 1500);
  };

  const handleInputFocus = () => {
    setIsFocusMode(true);
  };

  return (
    <main
      className={`relative flex flex-col lg:flex-row lg:h-screen lg:overflow-hidden ${
        shouldRenderHero ? "min-h-dvh overflow-y-auto" : "h-dvh overflow-hidden"
      } ${
        darkMode ? "bg-[#0F172A]" : "bg-[#E5E9EE]"
      }`}
    >
      {/* Floating Left Arrow (❮) near left edge when sidebars are hidden in Focus Mode */}
      {isFocusMode && (
        <button
          onClick={() => setIsFocusMode(false)}
          title="Restore Left Sidebar"
          className={`fixed left-3 top-1/2 -translate-y-1/2 z-50 flex h-10 w-10 items-center justify-center rounded-full border shadow-xl backdrop-blur-md transition-all duration-500 hover:scale-110 active:scale-95 cursor-pointer ${
            darkMode
              ? "bg-[#1E293B]/80 border-white/10 text-gray-300 hover:bg-violet-600 hover:text-white hover:border-violet-500"
              : "bg-white/90 border-gray-200 text-gray-700 hover:bg-violet-600 hover:text-white hover:border-violet-500"
          } animate-message-in`}
        >
          <ChevronRight size={18} />
        </button>
      )}

      {/* Floating Right Arrow (❯) near right edge when sidebars are hidden in Focus Mode */}
      {isFocusMode && (
        <button
          onClick={() => setIsFocusMode(false)}
          title="Restore Right Sidebar"
          className={`fixed right-3 top-1/2 -translate-y-1/2 z-50 flex h-10 w-10 items-center justify-center rounded-full border shadow-xl backdrop-blur-md transition-all duration-500 hover:scale-110 active:scale-95 cursor-pointer ${
            darkMode
              ? "bg-[#1E293B]/80 border-white/10 text-gray-300 hover:bg-violet-600 hover:text-white hover:border-violet-500"
              : "bg-white/90 border-gray-200 text-gray-700 hover:bg-violet-600 hover:text-white hover:border-violet-500"
          } animate-message-in`}
        >
          <ChevronLeft size={18} />
        </button>
      )}

      {/* Left Sidebar Container with Focus Mode transition */}
      <div
        className="hidden lg:block shrink-0 h-full overflow-hidden"
        style={{
          width: isFocusMode ? "0px" : "256px",
          opacity: isFocusMode ? 0 : 1,
          transform: isFocusMode ? "translateX(-20px)" : "translateX(0px)",
          transition: "all 500ms cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: isFocusMode ? "none" : "auto",
        }}
      >
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      <div className="lg:hidden">
        <Sidebar />
      </div>

      {/* Main Container */}
      <div className={`flex flex-col lg:flex-row lg:overflow-hidden ${shouldRenderHero ? "flex-1" : "flex-1 min-h-0 overflow-hidden"}`}>

        {/* Center Content */}
        <div className={`flex min-w-0 flex-1 flex-col p-4 pt-16 lg:p-5 lg:min-h-0 transition-all duration-500 ${!shouldRenderHero ? "min-h-0 overflow-hidden" : ""}`}>

          {/* Content Area - no outer scroll, flex column */}
          <div className={`mt-2 flex flex-col gap-3 lg:flex-1 lg:overflow-hidden lg:min-h-0 ${!shouldRenderHero ? "flex-1 min-h-0 overflow-hidden" : ""}`}>

            {/* Welcome Greeting & Hero Section - smooth exit animation */}
            
            {shouldRenderHero && (
              <div
                className="grid shrink-0 origin-top"
                style={{
                  gridTemplateRows: isExiting ? "0fr" : "1fr",
                  opacity: isExiting ? 0 : 1,
                  transform: isExiting
                    ? "translateY(-30px) scale(0.98)"
                    : "translateY(0px) scale(1)",
                  pointerEvents: isExiting ? "none" : "auto",
                  transition: "all 1300ms cubic-bezier(0.16, 1, 0.3, 1) 200ms",
                }}
              >
                <div className="overflow-hidden flex flex-col gap-3">
                  <div className="shrink-0">
                    <h1 className={`text-lg font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {welcomeMessage}
                    </h1>
                    <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                      Let&apos;s build something amazing with AI.
                    </p>
                  </div>

                  <div className="shrink-0">
                    <HeroSection onSelectCard={(prompt) => triggerExit(prompt)} />
                  </div>
                </div>
              </div>
            )}

            {/* Chat Section - fills remaining space */}
            <div className="flex-1 min-h-0 overflow-hidden">
              <ChatSection
                onChatStart={() => triggerExit()}
                onInputFocus={handleInputFocus}
                pendingPrompt={pendingPrompt}
                clearPendingPrompt={() => setPendingPrompt("")}
              />
            </div>

          </div>

        </div>

        {/* Right Sidebar Container with Focus Mode transition */}
        <aside
          className="hidden xl:block shrink-0 overflow-hidden"
          style={{
            width: isFocusMode ? "0px" : "320px",
            padding: isFocusMode ? "0px" : "16px",
            opacity: isFocusMode ? 0 : 1,
            transform: isFocusMode ? "translateX(20px)" : "translateX(0px)",
            transition: "all 500ms cubic-bezier(0.16, 1, 0.3, 1)",
            pointerEvents: isFocusMode ? "none" : "auto",
          }}
        >
          <div className="w-full overflow-y-auto scrollbar-hide h-full">
            <RightSidebar />
          </div>
        </aside>

      </div>
    </main>
  );
}