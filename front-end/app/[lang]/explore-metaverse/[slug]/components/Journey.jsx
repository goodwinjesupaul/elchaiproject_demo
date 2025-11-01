import Button from "../../../components/Button";
import Container from "../../../components/Container";
import Image from "next/image";
import React from "react";
import Link from "next/link";
const Journey = ({ dict }) => {
  return (
    <div className=" lg:py-20 py-12 ">
      <Container>
        <div className="flex justify-between items-center lg:gap-0 gap-10 md:flex-row flex-col md:text-left text-center">
          <div className="lg:w-[530px] w-full lg:shrink-0">
            <span className="text-white lg:text-[64px] text-[50px] font-light">
              {dict.title1}
            </span>{" "}
            <span className="text-[#00CEE3] lg:text-[64px] text-[50px] font-light">
              {dict.title2}
            </span>{" "}
            <span className="text-white lg:text-[64px] text-[50px] font-light">
              {dict.title3}
            </span>
          </div>
          <div
            className="text-[#CACACA] text-[15px] lg:w-[434px] w-full"
            dangerouslySetInnerHTML={{ __html: dict.description }}
          />
        </div>
        <div className=" relative w-full mt-7 ">
          <div className="lg:rounded-4xl md:rounded-2xl rounded-xl overflow-hidden relative h-[469px]">
            <Link href={dict.buttonUrl}>
              <Button
                varients={"primary"}
                className="absolute bottom-5 left-5 w-max z-10 !text-sm text-[#181818]  "
              >
                {dict.buttonText}
              </Button>
            </Link>
            {dict.img && dict.img.trim() !== "" && (
              <Image
                fill
                src={dict.img}
                alt={dict.title}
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

export default Journey;
