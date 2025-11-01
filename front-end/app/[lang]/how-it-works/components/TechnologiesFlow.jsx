"use client";
import Container from "../../components/Container";
import Image from "next/image";
import { MinusIcon, PlusIcon } from "../../components/Icons";
import { useState } from "react";

const TechnologiesFlow = ({ dict , lang}) => {
  const [active, setActive] = useState(0);
  return (
    <div className=" bg-[url(/en/howItWorkBGMain.png)] bg-cover bg-center bg-no-repeat lg:py-20 py-12 ">
      <Container>
        <div className="grid lg:grid-cols-2 grid-cols-1 lg:gap-0 gap-10 items-center">
          <div className={`w-full ${lang == "ar" ? "xl:pr-0 lg:pr-0 xl:pl-20 lg:pl-10" : "xl:pr-20 lg:pr-10 xl:pl-0 lg:pl-0"} md:rounded-3xl rounded-2xl overflow-hidden relative`}>
            {dict.image && dict.image.trim() !== "" && (
              <Image
                fill
                src={dict.image}
                alt={dict.title}
                sizes="100%"
                className="custom-img"
              />
            )}
          </div>
          <div className=" space-y-5">
            <div className=" bg-white/12 py-1 px-4 uppercase text-[#B27AFF] rounded-full w-max ">
              {dict.title}
            </div>
            <h1 className="text-4xl text-white xl:text-[60px] md:text-[50px] font-semibold tracking-tight ">
              {dict.mainTitle}
            </h1>
            <div
              className="text-lg md:text-xl text-[#A3A3A3] "
              dangerouslySetInnerHTML={{ __html: dict.content1 }}
            />
            <div className="space-y-5 mt-4">
              {dict.type.map((item, index) => (
                <div className="bg-[#262626]  gap-3 p-5  rounded-2xl cursor-pointer"
                  onClick={() => setActive(index)}
                >
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <h3 className="text-white text-[22px] ">{item.title}</h3>
                    <PlusIcon
                      className={`shrink-0 cursor-pointer ${active === index ? "hidden" : ""
                        }`}
                    />
                    <MinusIcon
                      className={`shrink-0 cursor-pointer ${active === index ? "" : "hidden"
                        }`}
                    />
                  </div>
                  {active === index && (
                    <div
                      className="text-[#A3A3A3] text-sm "
                      dangerouslySetInnerHTML={{ __html: item.description }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default TechnologiesFlow;
