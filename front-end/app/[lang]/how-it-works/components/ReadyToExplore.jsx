import React from "react";
import Container from "../../components/Container";
import { ArrowIconButton } from "../../components/Icons";
import Image from "next/image";

const ReadyToExplore = ({ dict }) => {
  return (
    <div className="bg-[url(/en/readyToExploreBg.png)] bg-cover bg-center bg-no-repeat pt-20">
      <Container>
        <div className="grid grid-cols-2 items-center">
          <div className=" space-y-7 pb-16">
            <h1 className="text-4xl text-white md:text-[72px] font-semibold tracking-tight ">
              {dict.mainTitle}
            </h1>
            <p className="text-lg md:text-xl text-white">{dict.content}</p>
            <div className="flex items-center gap-2.5">
              <button className="bg-white text-[#003296] group hover:bg-transparent border border-white w-max flex items-center gap-2 cursor-pointer group font-medium px-6 py-3 rounded-full">
                {dict.buttonText1}{" "}
                <ArrowIconButton
                  className={"size-[10px] invert goup-hover:invert-0"}
                />
              </button>
              <button className="bg-transparent border border-[#A3A3A3] text-white w-max flex items-center gap-2 cursor-pointer group font-medium px-6 py-3 rounded-full">
                {dict.buttonText2}
              </button>
            </div>
          </div>
          <div className=" w-full h-full justify-self-end">
            {dict.img && dict.img.trim() !== "" && (
              <Image
                fill
                src={dict.img}
                alt={dict.img}
                sizes="100%"
                className="custom-img"
              />
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ReadyToExplore;
