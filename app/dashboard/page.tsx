"use client";
import {
  Button,
  Card,
  Sidebar,
  ControlledComp,
  ContentType,
} from "@/components/UI/UI";
import { PlusIcon, ShareIcon } from "@/components/icons/icon";
import { useState } from "react";
import { useContent } from "@/components/useContent";
import AISearchBar from "@/components/UI/AiSearchBar";

export default function Dashboard() {
  const [open, setOpen] = useState(false);
  const { content, refresh, isLoading } = useContent();
  const [contentType, setContentType] = useState<ContentType>("all");
  const [aiFilteredIds, setAiFilteredIds] = useState<string[] | null>(null);

  const filterContent = content.filter((items) => {
    let matchesSidebar = true;
    if (contentType !== "all") {
      if (contentType === "link") {
        matchesSidebar = items.type !== "document";
      } else {
        matchesSidebar = contentType === items.type;
      }
    }
    let matchesAI = true;
    if (aiFilteredIds !== null) {
      matchesAI = aiFilteredIds.includes(items.id);
    }

    if (aiFilteredIds !== null) {
      console.log("--- AI FILTERING ACTIVE ---");
      console.log("Looking for Card ID:", items.id);
      console.log("Allowed AI IDs list:", aiFilteredIds);
      console.log(`Does it match? ${matchesAI}`);
    }
    

    return matchesSidebar && matchesAI;
  });

  const handleAISearchComplete = (matchedItems: { id: string }[] | null) => {
    if (!matchedItems) {
      setAiFilteredIds(null);
    } else {
      setAiFilteredIds(matchedItems.map((item) => item.id));
    }
  };

  return (
    <div>
      <Sidebar
        contentType={contentType}
        setContentType={setContentType}
      ></Sidebar>
      {open && (
        <ControlledComp
          setOpen={() => {
            setOpen(false);
          }}
          refresh={refresh}
        ></ControlledComp>
      )}
      <div className="min-h-screen ml-72 bg-back">
        <div className="flex  items-center justify-end px-4 py-2 mx-2">
          <Button
            title={" Share "}
            variant="secondry"
            startIcon={<ShareIcon></ShareIcon>}
          ></Button>
          <Button
            title={"Add Content"}
            variant="primary"
            startIcon={<PlusIcon></PlusIcon>}
            onClick={() => {
              setOpen(true);
            }}
          ></Button>
        </div>
        <AISearchBar onSearchComplete={handleAISearchComplete}></AISearchBar>
        {isLoading ? (
          <p className="text-slate-500 animate-pulse">Loading content...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-start mx-4">
            {filterContent.map(({ type, link, title, text, id }) => (
              <Card
                key={id}
                title={title}
                link={link}
                text={text}
                type={type}
                id={id}
                refresh={refresh}
              ></Card>
            ))}
          </div>
        )}
        {content?.length === 0 && (
          <p className="text-slate-500 col-span-full text-center py-12">
            No brain items found. Try adding some!
          </p>
        )}
      </div>
    </div>
  );
}
