"use client";

import { useState } from "react";
import { Search, Sparkles, Loader2, X, Bot, RefreshCw } from "lucide-react";
import axios from "axios";

interface AISearchBarProps {
  onSearchComplete: (matchedItems: { id: string }[] | null) => void;
}

export default function AISearchBar({ onSearchComplete }: AISearchBarProps) {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAISearch = async (e: React.SubmitEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setAnswer("");

    try {
      const response = await axios.post("/api/chat", { query });
      setAnswer(response.data.answer);
      if (
        response.data.matchedItems &&
        typeof onSearchComplete === "function"
      ) {
        onSearchComplete(response.data.matchedItems);
      }
    } catch (error) {
      console.error("AI Search Error:", error);
      setAnswer(
        "I encountered an issue searching your database vectors. Please check your system logs.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const clearSearch = () => {
    setQuery("");
    setAnswer("");
    if (typeof onSearchComplete === "function") {
      onSearchComplete(null);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-10 space-y-4">
      <form
        onSubmit={handleAISearch}
        className="relative shadow-sm rounded-2xl group"
      >
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors duration-200">
          <Search size={18} />
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your brain... (e.g., 'What metrics did I save about indexing databases?')"
          className="w-full pl-12 pr-32 py-4 bg-white border border-slate-200/90 rounded-2xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all text-slate-800 placeholder:text-slate-400 font-medium"
        />

        <div className="absolute right-2 top-2.5 flex items-center gap-2">
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
            >
              <X size={16} />
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 disabled:text-slate-400 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all duration-150 active:scale-[0.98]"
          >
            {isLoading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Sparkles size={14} />
            )}
            {isLoading ? "Searching..." : "Ask Brain"}
          </button>
        </div>
      </form>

      {isLoading && !answer && (
        <div className="p-6 bg-slate-50/50 border border-slate-100 rounded-2xl flex items-center gap-3 text-slate-500 text-sm animate-pulse">
          <RefreshCw size={16} className="animate-spin text-indigo-500" />
          <span>
            Scanning PostgreSQL vector indexes and synthesizing memory
            contexts...
          </span>
        </div>
      )}

      {answer && (
        <div className="p-6 bg-gradient-to-br from-indigo-50/40 via-purple-50/20 to-white border border-indigo-100/70 rounded-2xl shadow-sm relative transition-all duration-300 group/box">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-indigo-600 text-white rounded-lg shadow-sm">
                <Bot size={14} />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 font-sans">
                Synthesized Brain Response
              </span>
            </div>
            <span className="text-[10px] bg-indigo-100/60 text-indigo-700 font-semibold px-2 py-0.5 rounded-full">
              Gemini 1.5 Flash
            </span>
          </div>

          <div className="text-sm text-slate-700 leading-relaxed font-normal whitespace-pre-wrap pl-1">
            {answer}
          </div>
        </div>
      )}
    </div>
  );
}
