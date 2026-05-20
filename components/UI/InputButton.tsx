import type { RefObject } from "react";

interface input {
  placeholder: string;
  type: string;
  refer?: RefObject<HTMLInputElement | null>;
}

export function InputButton({ type, placeholder, refer }: input) {
  return (
    <input
      ref={refer}
      type={type}
      placeholder={placeholder}
      className=" bg-back rounded-lg px-4 py-2 m-2 border border-slate-400 shadow-md w-72"
    ></input>
  );
}
