"use client";
import { useRef, useState } from "react";
import { CrossIcon } from "../icons/CrossIcon";
import { Button } from "./Button";
import { InputButton } from "./InputButton";
import axios from "axios";

export interface ContentItem {
  _id: string;
  title: string;
  link: string;
  type: "youtube" | "twitter" | "spotify" | "image";
  text?: string;
}

interface comp {
  setOpen: () => void;
  refresh: () => void;
}

export function ControlledComp(props: comp) {
  const handler = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      props.setOpen();
    }
  };
  const titleRef = useRef<HTMLInputElement>(null);
  const linkeRef = useRef<HTMLInputElement>(null);
  const texteRef = useRef<HTMLInputElement>(null);
  const typeRef = useRef<HTMLSelectElement>(null);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function addContent() {
    try {
      setLoading(true);
      const title = titleRef.current?.value;
      const link = linkeRef.current?.value;
      const text = texteRef.current?.value;
      const type = typeRef.current?.value;
      // console.log(title, link, text, type);

      const response = await axios.post("/api/content", {
        title,
        link,
        text,
        type,
      });
      // console.log(response.data.content);
      props.refresh();
      props.setOpen();
    } catch (err: any) {
      setError(
        // err.response?.data?.error ||
        "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }
  return (
    <div
      onClick={handler}
      className="fixed z-10 flex justify-center items-center bg-black/50 backdrop-blur-xs inset-0"
    >
      <div className="w-full max-w-md rounded-2xl border border-white/20 bg-back/80 px-6 py-4 pb-8 shadow-2xl">
        <div>
          <div className="flex justify-end">
            <span onClick={props.setOpen} className="cursor-pointer">
              <CrossIcon></CrossIcon>
            </span>
          </div>
          <div className=" flex flex-col justify-center items-center">
            <div className="m-2 font-semibold text-primary text-2xl">
              Add Content
            </div>
            {error && (
              <div className="mx-5 mt-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium text-center">
                {error}
              </div>
            )}
            <div className="flex flex-col">
              <InputButton
                refer={titleRef}
                type="Title"
                placeholder="Title"
              ></InputButton>
              <InputButton
                refer={linkeRef}
                type="url"
                placeholder="URL"
              ></InputButton>
              <InputButton
                refer={texteRef}
                type="text"
                placeholder="Enter Text Here"
              ></InputButton>
              <div>
                <select
                  name="Type"
                  className=" bg-back rounded-sm px-4 py-2 m-2 border border-slate-400 shadow-md w-72 transition"
                  ref={typeRef}
                >
                  <option value="twitter">Twitter</option>
                  <option value="youtube">Youtube</option>
                  <option value="spotify">Spotify</option>
                  <option value="text">Text</option>
                  <option value="link">Link</option>
                </select>
              </div>
            </div>
            <Button
              title={"Submit"}
              variant="primary"
              onClick={addContent}
              loading={isLoading}
            ></Button>
          </div>
        </div>
      </div>
    </div>
  );
}
