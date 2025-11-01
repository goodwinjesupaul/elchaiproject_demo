import React from "react";
import { ArrowIconButton } from "./Icons";
import Link from "next/link";

const Button = ({
  children,
  varients,
  icon = false,
  className = "",
  link = "https://universeeye.vercel.app",
  target = "",
  ...rest
}) => {
  return (
    <Link href={link} target={target}>
      <button
        {...rest}
        className={`${varients === "primary"
            ? "bg-white text-[#003296] flex items-center gap-2 hover:text-white group font-medium px-6 py-3 rounded-full hover:bg-transparent duration-300 ease-linear border border-transparent hover:border-white transition"
            : varients === "secondary"
              ? "border border-white text-white font-medium px-6 py-3 rounded-full hover:bg-white hover:text-[#003296]  duration-300 ease-linear  transition"
              : varients === "colorFull"
                ? "bg-gradient-to-r from-[#003296] to-[#B27AFF] text-white flex items-center gap-2 hover:text-white group font-medium px-6 py-3 rounded-full duration-300 ease-linear border border-transparent hover:border-white transition hover:bg-gradient-to-r hover:from-[#262626] hover:to-[#262626]"
                : "text-white font-medium px-6 py-3 rounded-full bg-[#262626] duration-300 ease-linear bg-gradient-to-r from-[#262626] to-[#262626] hover:from-[#003296] hover:to-[#B27AFF] transition"
          } ${className} cursor-pointer`}
      >
        {children}{" "}
        {icon && (
          <ArrowIconButton
            className={
              `size-[10px] text-sm ${varients === "colorFull" ? "" : "invert"} group-hover:invert-0 duration-300 ease-linear transition`
            }
          />
        )}
      </button>
    </Link>
  );
};

export default Button;