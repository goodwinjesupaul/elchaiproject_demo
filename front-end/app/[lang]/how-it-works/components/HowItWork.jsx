import React from "react";
import Container from "../../components/Container";
import Image from "next/image";
import { ArrowIconButton } from "../../components/Icons";
import Button from "../../components/Button";

const HowItWork = ({ dict }) => {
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
        <div className="grid md:grid-cols-2 grid-cols-1 gap-7 mt-12">
          {dict.service.map((item) => (
            <div key={item.id} className="bg-[#262626] p-8 rounded-2xl">
              <div className={`size-[50px] rounded-full overflow-hidden mb-4`}>
                <Image
                  fill
                  sizes="100%"
                  src={`/en/hourItWork${item.id}.svg`}
                  alt={item.title}
                  className="custom-img"
                />
              </div>
              <h3 className="text-white lg:text-[32px] text-[20px] ">
                {item.title}
              </h3>

              <p
                className="text-sm text-[#A3A3A3] "
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center flex-wrap gap-2 mt-6">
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
      </Container>
    </div>
  );
};

export default HowItWork;
