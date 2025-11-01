import { ArrowIconButton } from "../../../components/Icons";
import React from "react";
import Link from "next/link";

const ExperienceFuture = ({ dict,lang }) => {
  return (
    <div className="lg:py-20 py-12">
      <div className="max-w-[1400px] w-full mx-auto rounded-xl  bg-[#051528] relative overflow-hidden py-7 md:px-10 px-5">
        <div className={`absolute lg:size-[480px] sm:size-[50vw] size-[70vw] h-[110%] bg-[#123188] rounded-full top-1/2 -translate-y-1/2 ${lang !== "ar" ? "-right-20" : "-left-20"} flex sm:justify-center justify-start sm:pl-0 pl-2 items-center`}>
          <Link target="_blank" href={dict.buttonUrl}>
            <button className="text-white cursor-pointer group md:text-xl text-sm font-medium md:gap-5 gap-2 items-center flex ">
              {dict.buttonText}
              <ArrowIconButton
                className={
                  "size-[15px] group-hover:translate-x-2.5 transition-all ease-linear duration-300 text-white"
                }
              />
            </button>
          </Link>
        </div>
        <div className="lg:w-[490px] sm:w-[50vw] w-[40vw] space-y-2">
          <h1 className="text-white md:text-[28px] text-[20px] font-medium">
            {dict.title}
          </h1>
          <div
            className="text-[#CACACA] md:text-[15px] text-[12px]"
            dangerouslySetInnerHTML={{ __html: dict.description }}
          />
        </div>
      </div>
    </div>
  );
};

export default ExperienceFuture;
