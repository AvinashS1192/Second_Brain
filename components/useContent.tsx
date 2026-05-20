"use client";
import { useEffect, useState } from "react";
import axios from "axios";

interface ContentItem {
  id: string;
  title: string;
  link: string;
  type: "youtube" | "twitter" | "spotify" | "document" | "link" | "text";
  text?: string;
}
export function useContent() {
  const [content, setContent] = useState<ContentItem[]>([]);
  const [isLoading, setLoading] = useState(false);

  async function refresh() {
    setLoading(true);
    const response = await axios.get("/api/content");
    console.log(response);
    setContent(response.data.content);
    setLoading(false);
  }
  useEffect(() => {
    refresh();
  }, []);
  return { content, refresh, isLoading };
}
