import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import {
  TwitterIcon,
  VideoIcon,
  BrainIcon,
  DocIcon,
  LinkIcon,
} from "@/components/icons/icon";

export default function IntroHomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-500 selection:text-white">
      {/* 1. Header / Navigation */}
      <header className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-slate-200/60">
        <div className="flex items-center gap-3">
          <BrainIcon />
          <span className="font-bold text-2xl tracking-tight">
            Second Brain
          </span>
        </div>
        <Link
          href="/dashboard"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm px-5 py-2.5 rounded-xl transition-all shadow-sm shadow-indigo-100"
        >
          Open Dashboard
        </Link>
      </header>

      {/* 2. Hero Section */}
      <main className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center flex flex-col items-center">
        {/* Small Tagline Badge */}
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-6 animate-fade-in">
          <Sparkles size={14} /> Stop forgetting what you consume
        </div>

        {/* Main Value Proposition */}
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 max-w-3xl leading-[1.15] mb-6">
          The digital container for your{" "}
          <span className="text-indigo-600">scattered mind.</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
          Your brain is for having ideas, not holding them. Effortlessly save
          tweets, videos, articles, and documents into a unified workspace you
          can search instantly.
        </p>

        {/* CTA Button Grid */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/dashboard"
            className="group flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-base px-8 py-4 rounded-xl transition-all shadow-md w-full sm:w-auto text-center justify-center"
          >
            Get Started Free
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </main>

      {/* 3. Quick Visual Feature Grid */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Tweets */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:border-indigo-200 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-sky-500 mb-4">
              <TwitterIcon />
            </div>
            <h3 className="font-semibold text-base text-slate-900 mb-1">
              Save Wisdom
            </h3>
            <p className="text-sm text-slate-500">
              Bookmark high-value X/Twitter threads instantly before they get
              lost in the feed.
            </p>
          </div>

          {/* Card 2: Videos */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:border-indigo-200 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500 mb-4">
              <VideoIcon />
            </div>
            <h3 className="font-semibold text-base text-slate-900 mb-1">
              Queue Videos
            </h3>
            <p className="text-sm text-slate-500">
              Store educational YouTube links with custom tags for structured
              learning.
            </p>
          </div>

          {/* Card 3: Documents */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:border-indigo-200 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-4">
              <DocIcon />
            </div>
            <h3 className="font-semibold text-base text-slate-900 mb-1">
              Central Documents
            </h3>
            <p className="text-sm text-slate-500">
              Upload and pin your thoughts, code snippets, markdown notes, or
              reference PDFs.
            </p>
          </div>

          {/* Card 4: Links */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:border-indigo-200 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 mb-4">
              <LinkIcon />
            </div>
            <h3 className="font-semibold text-base text-slate-900 mb-1">
              Curate Web
            </h3>
            <p className="text-sm text-slate-500">
              Keep track of web tools, articles, or resources using an organized
              tagging system.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Simple Footer */}
      <footer className="text-center py-12 text-xs text-slate-400 border-t border-slate-200/60 max-w-7xl mx-auto mt-12">
        &copy; {new Date().getFullYear()} Second Brain. Built for thinkers.
      </footer>
    </div>
  );
}
