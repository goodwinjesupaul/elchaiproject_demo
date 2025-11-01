import Container from "../../../components/Container";
import Image from "next/image";
import React from "react";
import Link from "next/link";

const Poster = ({ dict }) => {
  return (
    <div className=" md:pt-40 pt-28">
      <Container>
        <div className="grid xl:px-10 lg:grid-cols-2 grid-cols-1 lg:gap-0 gap-10 items-center">
          <div className="lg:text-left text-center">
            <span className="text-white lg:text-[60px] md:text-[60px] text-[50px] font-light">
              {dict.title1}
            </span>{" "}
            <span className=" lg:text-[60px] md:text-[60px] text-[50px] text-[#00CEE3] font-light">
              {dict.title2}
            </span>{" "}
            <span className="text-white lg:text-[60px] md:text-[60px] text-[50px] font-light">
              {dict.title3}
            </span>
            <div
              className="text-[#CACACA] md:text-xl text-lg"
              dangerouslySetInnerHTML={{ __html: dict.description }}
            />
            <Link target="_blank" href={dict.buttonUrl}>
              <button className=" mt-10 bg-[#123188] text-[#F2EEEE] px-4 py-2 rounded-full w-max text-xl ">
                {dict.buttonText}
              </button>
            </Link>
            <div className="border sm:w-[567px] w-[90vw] lg:mx-0 mx-auto border-white bg-[#7040AA80] flex flex-wrap justify-between md:rounded-3xl rounded-xl sm:gap-14 gap-5 mt-16 p-10">
              {dict.details.map((detail, index) => (
                <div key={index} className="">
                  <p className="text-[#F2EEEE] font-light text-[30px] text-center">
                    {detail.value}
                  </p>
                  <p className="text-[#F2EEEE] text-xs font-light text-center">
                    {detail.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[url(/en/metaversePosterBG.svg)] h-full w-full flex items-center flex-col justify-center lg:bg-contain sm:py-28 py-[10vw] bg-contain bg-center bg-no-repeat">
            <div className="sm:w-[330px] w-[320px] border sm:p-8 p-5 md:rounded-4xl rounded-3xl backdrop-blur-[3px] space-y-3 overflow-hidden border-[#00CEE3] bg-[#4774BF99] blur-[3.4%] ">
              <div className=" rounded-3xl h-[304px] overflow-hidden relative">
                {dict.image && dict.image.trim() !== "" && (
                  <Image
                    src={dict.image}
                    alt={"poster"}
                    fill
                    sizes="100%"
                    className=""
                  />
                )}
              </div>
              <div className="text-[#F2EEEE] text-center text-2xl">
                {dict.imageSubText}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Poster;
