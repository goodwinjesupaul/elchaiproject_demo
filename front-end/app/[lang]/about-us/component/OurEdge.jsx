import React from "react";
import Container from "../../components/Container";
import Image from "next/image";

const OurEdge = ({ dict }) => {
  return (
    <div className=" bg-[url(/en/howItWorkBg.png)] bg-cover bg-center bg-no-repeat py-20 ">
      <Container>
        <div className=" space-y-3  text-center">
          <div className="py-1 px-4 uppercase text-white rounded-full w-max mx-auto border border-white  text-sm ">
            {dict.title}
          </div>
          <h1 className="text-4xl pt-1 text-white xl:text-[64px] md:text-[50px] font-semibold tracking-tight ">
            {dict.mainTitle}
          </h1>
        </div>
        <div className="grid md:grid-cols-3 grid-cols-1 gap-7 mt-12">
          {dict.service.map((item, index) => (
            <div key={item.id} className="bg-white p-8 rounded-2xl">
              <h1 className=" lg:text-[66px] text-[50px] text-[#003296] font-bold ">
                {item.id}
              </h1>
              <div
                className="text-[#1C1917] lg:text-[32px] text-[20px] "
                dangerouslySetInnerHTML={{ __html: item.title }}
              />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default OurEdge;
