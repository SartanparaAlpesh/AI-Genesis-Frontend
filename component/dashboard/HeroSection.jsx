"use client";

import { useTheme } from "../../context/ThemeContext";
import { useUser } from "../../context/UserContext";
import {
  LayoutGrid,
  Code2,
  BookOpen,
  Lightbulb,
} from "lucide-react";

export default function HeroSection({ onSelectCard }) {
  const { darkMode } = useTheme();
  const { setActiveAiMode } = useUser();

  const cards = [
    {
      id: "explain",
      icon: LayoutGrid,
      iconBg: "bg-violet-600",
      title: "Explain a complex topic",
      subtitle: "in simple terms",
      mode: {
        id: "explain",
        title: "Explain Mode",
        tooltip: "🟪 Explain Mode",
        iconName: "LayoutGrid",
        color: "text-violet-500",
        bgColor: "bg-violet-500/10",
        badgeColor: "bg-violet-600",
      },
    },
    {
      id: "coding",
      icon: Code2,
      iconBg: "bg-teal-500",
      title: "Help me write code",
      subtitle: "for my project",
      mode: {
        id: "coding",
        title: "Coding Mode",
        tooltip: "💻 Coding Mode",
        iconName: "Code2",
        color: "text-teal-500",
        bgColor: "bg-teal-500/10",
        badgeColor: "bg-teal-500",
      },
    },
    {
      id: "summary",
      icon: BookOpen,
      iconBg: "bg-emerald-500",
      title: "Summarize a document",
      subtitle: "or article",
      mode: {
        id: "summary",
        title: "Summary Mode",
        tooltip: "📖 Summary Mode",
        iconName: "BookOpen",
        color: "text-emerald-500",
        bgColor: "bg-emerald-500/10",
        badgeColor: "bg-emerald-500",
      },
    },
    {
      id: "project",
      icon: Lightbulb,
      iconBg: "bg-amber-500",
      title: "Give me project ideas",
      subtitle: "for AI Genesis",
      mode: {
        id: "project",
        title: "Project Mode",
        tooltip: "💡 Project Mode",
        iconName: "Lightbulb",
        color: "text-amber-500",
        bgColor: "bg-amber-500/10",
        badgeColor: "bg-amber-500",
      },
    },
  ];

  return (
    <section
      className={`rounded-3xl px-5 py-5 shadow-lg transition-all duration-300 ${
        darkMode
          ? "bg-[#121826] text-white"
          : "bg-[#F8FAFC] text-gray-900 border border-gray-200/70"
      }`}
    >
      {/* OpenAI-style spiral logo */}
      <div className="flex justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600/10">
          <svg viewBox="0 0 24 24" className="h-10 w-10 fill-violet-500">
            <path d="M21.74 11.23a4.7 4.7 0 0 0-.25-1.92 4.75 4.75 0 0 0-1.38-1.78 4.8 4.8 0 0 0-.3-2.6 4.74 4.74 0 0 0-1.85-2.29 4.74 4.74 0 0 0-2.6-.46A4.75 4.75 0 0 0 13.5 1h-3a4.75 4.75 0 0 0-1.86 1.18 4.74 4.74 0 0 0-2.6.46 4.74 4.74 0 0 0-1.85 2.29 4.8 4.8 0 0 0-.3 2.6 4.75 4.75 0 0 0-1.38 1.78 4.7 4.7 0 0 0-.25 1.92 4.75 4.75 0 0 0 1.18 1.86 4.7 4.7 0 0 0 .25 1.92 4.75 4.75 0 0 0 1.38 1.78 4.8 4.8 0 0 0 .3 2.6 4.74 4.74 0 0 0 1.85 2.29 4.74 4.74 0 0 0 2.6.46 4.75 4.75 0 0 0 1.86 1.18h3a4.75 4.75 0 0 0 1.86-1.18 4.74 4.74 0 0 0 2.6-.46 4.74 4.74 0 0 0 1.85-2.29 4.8 4.8 0 0 0 .3-2.6 4.75 4.75 0 0 0 1.38-1.78 4.7 4.7 0 0 0 .25-1.92 4.75 4.75 0 0 0-1.18-1.86zm-8.24 8.65c-.75.44-1.63.5-2.43.19l4.5-2.6 2.43 1.41a2.82 2.82 0 0 1-1.42 2.45c-1 .58-2.13.68-3.08.55zm-5.78-2c-.44-.75-.5-1.63-.19-2.43l4.5 2.6-2.43 1.41a2.82 2.82 0 0 1-2.45-1.42c-.58-1-.68-2.13-.55-3.08zm-1.47-5.78c.44-.75 1.25-1.25 2.14-1.38l.06 5.2-2.43 1.41a2.82 2.82 0 0 1-1.42-2.45c-.06-1.15.22-2.27.65-3.2zm6.27-5.59c.75-.44 1.63-.5 2.43-.19l-4.5 2.6-2.43-1.41a2.82 2.82 0 0 1 1.42-2.45c1-.58 2.13-.68 3.08-.55zm5.78 2c.44.75.5 1.63.19 2.43l-4.5-2.6 2.43-1.41a2.82 2.82 0 0 1 2.45 1.42c.58 1 .68 2.13.55 3.08zm1.47 5.78c-.44.75-1.25 1.25-2.14 1.38l-.06-5.2 2.43-1.41a2.82 2.82 0 0 1 1.42 2.45c.06 1.15-.22 2.27-.65 3.2z" />
          </svg>
        </div>
      </div>

      {/* Title */}
      <h2 className="mt-3 text-center text-3xl font-bold bg-gradient-to-r from-violet-400 to-purple-500 bg-clip-text text-transparent">
        AI Genesis
      </h2>

      {/* Subtitle */}
      <p
        className={`mt-2 text-center text-sm ${
          darkMode ? "text-gray-400" : "text-gray-500"
        }`}
      >
        Your intelligent partner for learning, building &amp; exploring.
      </p>

      {/* Responsive suggestion cards: 1 col on mobile, 2 on tablet, 4 on desktop */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-3">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <button
              key={card.title}
              onClick={() => {
                setActiveAiMode(card.mode);
                onSelectCard?.(`${card.title} ${card.subtitle}`);
              }}
              className={`w-full rounded-2xl border p-4 sm:p-3 text-left transition-all duration-300 hover:-translate-y-1 active:scale-[0.98] hover:border-violet-500/50 hover:shadow-lg ${
                darkMode
                  ? "border-white/10 bg-white/5 hover:bg-white/10"
                  : "border-gray-200/80 bg-[#F1F5F9] hover:bg-white shadow-2xs hover:shadow-sm"
              }`}
            >
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.iconBg}`}
              >
                <Icon size={18} className="text-white" />
              </div>

              <h3 className="mt-3 text-sm font-semibold leading-5">
                {card.title}
              </h3>

              <p
                className={`mt-1 text-xs ${
                  darkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {card.subtitle}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}