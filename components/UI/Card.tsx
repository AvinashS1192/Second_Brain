import { DocumentIcon, ShareIcon, CrossIcon } from "@/components/icons/icon";
import { Classifier } from "@/utils/urlClassifier";
import {
  YoutubeEmbedding,
  XEmbedding,
  SpotifyEmbedding,
} from "@/utils/embedding";
import axios from "axios";
import { useState } from "react";

interface CardProps {
  id: string;
  title: string;
  link?: string;
  text?: string;
  type?: string;
  refresh: () => void;
}

export function Card({ link, title, text, type, id, refresh }: CardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const url = Classifier(link ? link : "");

  async function deleteContent(id: string) {
    if (isDeleting) return;
    setIsDeleting(true);
    // console.log(id);
    try {
      await axios.delete(`/api/content/${id}`);
      refresh();
    } catch (error) {
      console.error("Failed to delete item:", error);
      setIsDeleting(false);
    }
  }

  return (
    <div
      className={`bg-white rounded-xl w-full px-4 pb-4 h-auto min-h-[160px] border border-slate-200/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-200
        ${isDeleting ? "opacity-40 pointer-events-none" : "hover:shadow-md hover:border-slate-300"}`}
    >
      {/* Upper part of card for title n all */}
      <div className="flex justify-between items-center px-4 h-14 border-b border-slate-100 flex-shrink-0 bg-slate-50/50">
        <div className="flex items-center gap-2 min-w-0 flex-1 mr-2">
          <div className="text-slate-500 flex-shrink-0">
            <DocumentIcon />
          </div>

          <h3
            className="font-semibold text-sm text-slate-800 truncate"
            title={title}
          >
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors">
            <ShareIcon />
          </button>
          <button
            onClick={() => deleteContent(id)}
            disabled={isDeleting}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <CrossIcon />
          </button>
        </div>
      </div>

      {/* Embedded Media Content Area */}
      <div className="flex-1 text-sm text-slate-600 leading-relaxed whitespace-pre-wrap break-words py-1">
        {url?.type === "youtube" && (
          <div className="rounded-lg overflow-hidden border border-slate-100">
            <YoutubeEmbedding url={url.url} />
          </div>
        )}
        {url?.type === "spotify" && (
          <div className="rounded-lg overflow-hidden">
            <SpotifyEmbedding url={url.url} />
          </div>
        )}
        {url?.type === "twitter" && (
          <div className="max-h-full">
            <XEmbedding url={url.url} />
          </div>
        )}

        {link && type === "link" && (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-mono text-indigo-500 hover:underline break-all block"
          >
            {link}
          </a>
        )}

        {text && (
          <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
            {text}
          </p>
        )}
      </div>
    </div>
  );
}
