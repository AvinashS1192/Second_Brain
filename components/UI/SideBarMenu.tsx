"use client";
import type { ReactNode } from "react";

interface SidebarMenu {
  text: string;
  icon: ReactNode;
  profile?: boolean;
  active?: boolean;
  onClick?: () => void;
}

export function SideBarMenu({
  text,
  icon,
  profile,
  active,
  onClick,
}: SidebarMenu) {
  return (
    <div className="flex  mx-2 ">
      <div
        className={`flex p-2 text-lg ${!profile ? " items-center" : " "} cursor-pointer hover:bg-slate-100 rounded-lg w-full ${
          active
            ? "bg-indigo-50 text-indigo-600"
            : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
        }`}
        onClick={onClick}
      >
        <span className=" mx-1  px-3">{icon}</span>
        <span>{text}</span>
      </div>
    </div>
  );
}
