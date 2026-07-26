import React, { useState } from "react";
import { Bot, X, Paperclip, SendHorizontal } from "lucide-react";
import { Icon } from "@iconify/react";

export default function TuraAi() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;
    // TODO: send `message` to your chat handler
    setMessage("");
  };

  return (
    <>
      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-md bg-pink-600 px-4 py-2 text-sm font-semibold cursor-pointer text-white shadow-sm hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-300"
      >
        <Icon icon="solar:stars-bold" className="h-4 w-4" />
        Ask Tura
      </button>

      {/* Panel — only rendered when open */}
      {isOpen && (
        <aside className="fixed right-0 top-0 z-50 flex h-screen w-full max-w-md flex-col border-l border-slate-700 bg-slate-950/80 backdrop:blur-3xl shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500 text-white">
                <Bot size={24} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">Tura AI</h2>
                <p className="text-sm text-slate-400">Your Smart Assistant</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Chat Area */}
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-800 p-4 text-sm text-slate-200">
              👋 Hi! I'm <strong>Tura AI</strong>.
              <br />
              Ask me anything about reports, assignments, users, or your dashboard.
            </div>

            <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-green-500 p-4 text-sm text-white">
              Show me all pending reports.
            </div>
          </div>

          {/* Input */}
          <div className="border-t border-slate-800 p-4">
            <div className="flex items-center gap-2 rounded-2xl bg-slate-900 p-2">
              <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white">
                <Paperclip size={20} />
              </button>

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask Tura AI..."
                className="flex-1 bg-transparent px-2 text-white placeholder:text-slate-500 outline-none"
              />

              <button
                onClick={handleSend}
                className="rounded-xl bg-green-500 p-3 text-white transition hover:bg-green-600"
              >
                <SendHorizontal size={18} />
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}