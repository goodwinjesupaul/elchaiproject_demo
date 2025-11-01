import React from "react";
import Container from "../../components/Container";
import Image from "next/image";
import { ArrowIconButton } from "../../components/Icons";

const ProcessOfBuying = ({ dict }) => {
  return (
    <div className=" bg-black/90 bg-cover bg-center bg-no-repeat lg:py-20 py-12 ">
      <Container>
        <div className=" space-y-3  text-center">
          <div className="py-1 px-4 uppercase text-[#B27AFF] rounded-full w-max mx-auto border border-white  text-sm ">
            {dict.title}
          </div>
          <h1 className="text-4xl pt-1 text-white xl:text-[64px] md:text-[50px] font-semibold tracking-tight ">
            {dict.mainTitle}
          </h1>
          <div
            className="text-lg md:text-xl text-white"
            dangerouslySetInnerHTML={{ __html: dict.content }}
          />
        </div>
        <div className="grid md:grid-cols-3 grid-cols-1 gap-7   lg:mt-12 mt-8">
          {dict.service.map((item) => (
            <div key={item.id} className="bg-[#262626] p-8 rounded-2xl">
               <h1 className=" lg:text-[66px] text-[50px] text-[#B27AFF] font-semibold ">
                0{item.id}.
              </h1>
              <h3 className="text-white lg:text-[32px] text-[20px] ">{item.title}</h3>
              <div
                className="text-sm lg:text-[#A3A3A3] text-[#A3A3A3]  "
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default ProcessOfBuying;
