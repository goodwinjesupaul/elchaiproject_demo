import React from "react";
import Container from "./Container";
import Image from "next/image";

const HowItWork = ({ dict }) => {
  return (
    <div className=" bg-[url(/en/howItWorkBg.png)] bg-cover bg-center bg-no-repeat md:py-20 py-12 ">
      <Container>
        <div className=" space-y-3  text-center">
          <div className="py-1 px-4 uppercase text-white rounded-full w-max mx-auto border border-white  text-sm ">
            {dict.title}
          </div>
          <h1 className="pt-1 text-white xl:text-[72px] md:text-[55px] text-[40px] font-semibold tracking-tight ">
            {dict.mainTitle}
          </h1>
          <div
            className="text-lg md:text-xl text-white"
            dangerouslySetInnerHTML={{ __html: dict.content }}
          />
        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 xl:gap-8 gap-5 lg:mt-12 mt-8">
          {dict.service.map((item) => (
            <div key={item.id} className="bg-white xl:p-8 p-5 rounded-2xl">
              <div
                className={`size-[50px] rounded-full overflow-hidden mb-4`}
              >
                <Image
                  fill
                  sizes="100%"
                  src={`/en/hourItWork${item.id}.svg`}
                  alt={item.title}
                  className="custom-img"
                />
              </div>
              <h3 className="text-[#1C1917] xl:text-[32px] text-[20px] capitalize tracking-[1.1%] leading-[100%] ">
                {item.title}
              </h3>
              <div
                className="text-sm text-[#525252] leading-[100%] "
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default HowItWork;
