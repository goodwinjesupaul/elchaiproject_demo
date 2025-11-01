import React from "react";
import Container from "./Container";
import Image from "next/image";
import { ArrowIconButton, TickSVG } from "./Icons";
import Button from "./Button";

const DataCenterAsset = ({ dict, lang }) => {
  return (
    <div className=" bg-black/95 md:py-20 py-12 ">
      <Container>
        <div className="grid lg:grid-cols-2 grid-cols-1 lg:gap-0 gap-10 items-center">
          <div className={`w-full ${lang == "ar" ? "xl:pr-0 lg:pr-0 xl:pl-20 lg:pl-10" : "xl:pr-20 lg:pr-10 xl:pl-0 lg:pl-0"} md:rounded-3xl rounded-xl overflow-hidden relative`}>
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
          <div className=" space-y-2">
            <div className=" bg-white/12 py-1 px-4 uppercase text-[#B27AFF] rounded-full w-max ">
              {dict.title}
            </div>
            <h1 className="text-4xl text-white xl:text-[64px] md:text-[50px] font-semibold tracking-tight ">
              {dict.mainTitle}
            </h1>
            <div
              className="xl:text-[30px] text-[20px] capitalize text-white font-medium tracking-tight "
              dangerouslySetInnerHTML={{ __html: dict.mainDisc }}
            />
            <div
              className="text-lg md:text-xl text-[#A3A3A3] "
              dangerouslySetInnerHTML={{ __html: dict.content1 }}
            />
            <div
              className="text-lg md:text-xl text-[#A3A3A3] "
              dangerouslySetInnerHTML={{ __html: dict.content2 }}
            />
            <div className="space-y-5 mt-4">
              {dict.type.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#262626] flex items-center gap-3 p-5 rounded-2xl"
                >
                  <TickSVG className="shrink-0" />
                  <h3 className="text-white text-[22px] ">{item}</h3>
                </div>
              ))}
            </div>
            <div className="flex items-center flex-wrap gap-2.5 mt-8">
              <Button
                varients="colorFull"
                icon={true}
                className="justify-center"
                link={`${dict.buttonLink1}`}
              >
                {dict.buttonText1}
              </Button>
              {/* <Button className="justify-center" link={`${dict.buttonLink2}`}>
                {dict.buttonText2}
              </Button> */}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default DataCenterAsset;
