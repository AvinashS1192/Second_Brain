import { SideBarMenu } from "./SideBarMenu";
import { TwitterIcon } from "../icons/TweetIcon";
import { VideoIcon } from "../icons/VideoIcon";
import { DocumentIcon } from "../icons/DocumentIcon";
import { LinkIcon } from "../icons/LinkIcon";
import { TagIcon } from "../icons/TagIcon";
import { BrainIcon } from "../icons/BrainIcon";
import { ProfileIcon } from "../icons/ProfileIcon";
import { TvMinimal } from "lucide-react";
import Link from "next/link";
import { SignOutButton } from "./SignOutButton";

export type ContentType =
  | "all"
  | "twitter"
  | "youtube"
  | "document"
  | "link"
  | "text"
  | "spotify";

interface SidebarProps {
  contentType: ContentType;
  setContentType: (type: ContentType) => void;
}

export function Sidebar({ contentType, setContentType }: SidebarProps) {
  return (
    <div className="h-screen w-72 fixed left-0 top border-r-3 border-slate-600/10 flex flex-col justify-between">
      <div>
        {/* header / LOGO*/}
        <Link href={"/"}>
          <div className="min-h-24  p-2 flex justify-start items-center">
            <BrainIcon></BrainIcon>
            <span className="text-2xl font-bold">Second Brain</span>
          </div>
        </Link>
        {/* menu icons */}

        <div className=" flex flex-col gap-2">
          <SideBarMenu
            text="All"
            icon={<TvMinimal></TvMinimal>}
            onClick={() => setContentType("all")}
            active={contentType === "all"}
          ></SideBarMenu>
        </div>
        <div className=" flex flex-col gap-2">
          <SideBarMenu
            text="Tweets"
            icon={<TwitterIcon></TwitterIcon>}
            onClick={() => {
              setContentType("twitter");
            }}
            active={contentType === "twitter"}
          ></SideBarMenu>
          <SideBarMenu
            text="Videos"
            icon={<VideoIcon></VideoIcon>}
            active={contentType === "youtube"}
            onClick={() => setContentType("youtube")}
          ></SideBarMenu>
          <SideBarMenu
            icon={<DocumentIcon></DocumentIcon>}
            text="Documents"
            active={contentType === "document"}
            onClick={() => setContentType("document")}
          ></SideBarMenu>
          <SideBarMenu
            icon={<LinkIcon></LinkIcon>}
            text="Links"
            active={contentType === "link"}
            onClick={() => setContentType("link")}
          ></SideBarMenu>
          {/* <SideBarMenu icon={<TagIcon></TagIcon>} text="Tags"></SideBarMenu> */}
        </div>
      </div>
      {/* Profile Section  */}
      <div className=" border-t  flex border-slate-600/20 text-primary font-semibold mt-2">
        <div className="flex w-[95%] items-center text-slate-500  justify-center hover:cursor-pointer hover:text-indigo-600 hover:bg-slate-50 ">
          {<ProfileIcon></ProfileIcon>}
          <span className=" text-xl  pt-0.5"> Profile</span>
        </div>
        <div>
          <SignOutButton></SignOutButton>
        </div>
      </div>
    </div>
  );
}
