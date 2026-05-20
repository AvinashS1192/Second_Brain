import type { ReactElement } from "react";

interface Button {
  title: String;
  startIcon?: ReactElement;
  onClick?: () => void;
  variant: "primary" | "secondry";
  loading?: boolean;
}

const variantStyle = {
  primary: " bg-primary text-white font-[475]",
  secondry: "bg-secondry1 text-primary font-[475]",
};

const defaultStyle =
  "rounded-xl flex items-center justify-center m-2 px-3 py-2 text-md  min-w-24";

export function Button(props: Button) {
  return (
    <button
      onClick={props.onClick}
      className={`${variantStyle[props.variant]}  ${defaultStyle} ${props.loading ? "disabled: bg-slate-500 " : "cursor-pointer "}`}
    >
      {props.startIcon}
      <span className=" ">{props.title}</span>
    </button>
  );
}

{
  /* <div className={"flex m-4"}>
  <Button
    title="Share"
    variant="secondry"
    size="lg"
    startIcon={<PlusIcon size="lg"></PlusIcon>}
  ></Button>
</div>; */
}
