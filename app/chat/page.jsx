"use client";

import { useUser } from "../../context/UserContext";

export default function ChatPage() {
  const { userName, firstName, userInitials } = useUser();

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100">

      <div className="max-w-5xl mx-auto p-6">

        <div className="bg-white rounded-2xl shadow-xl h-[85vh] flex flex-col">

          {/* Header */}
          <div className="border-b p-5 flex items-center justify-between">

            <h1 className="text-2xl font-bold text-gray-800">
              Genesis AI
            </h1>

            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              {userInitials}
            </div>

          </div>

          {/* Chat Area */}
          <div className="flex-1 p-6 overflow-y-auto">

            <div className="bg-blue-100 rounded-xl p-4 max-w-md">

              <h2 className="font-semibold">
                🤖 Genesis AI
              </h2>

              <p className="mt-2 text-gray-700">
                Hello {firstName || userName || "there"} 👋
                <br />
                How can I help you today?
              </p>

            </div>

          </div>

          {/* Input Area */}
          <div className="border-t p-5 flex gap-3">

            <input
              type="text"
              placeholder="Type your message..."
              className="flex-1 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button className="bg-blue-600 text-white px-6 rounded-xl hover:bg-blue-700">
              Send
            </button>

          </div>

        </div>

      </div>

    </main>
  );
}