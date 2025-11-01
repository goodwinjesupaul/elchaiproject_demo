import React from "react";
import Container from "./Container";
import { ArrowIconButton } from "./Icons";
import Button from "./Button";

const WhoWeAre = ({ dict }) => {
  return (
    <div className="  bg-[url(/en/whoWeAreBG.png)] bg-cover bg-no-repeat bg-bottom py-24 ">
      <Container>
        <div className=" space-y-5  text-center">
          <div className=" bg-white/12 py-1 px-4 uppercase text-[#B27AFF] rounded-full w-max mx-auto ">
            {dict.title}
          </div>
          <h1 className="text-4xl text-white xl:text-[64px] md:text-[40px] font-medium tracking-tight ">
            {dict.mainTitle}
          </h1>
          <div
            className="text-lg md:text-xl text-[#A3A3A3] "
            dangerouslySetInnerHTML={{ __html: dict.content }}
          />

          <Button
            varients="colorFull"
            icon={true}
            className="mt-10 justify-center mx-auto"
            link={`${dict.buttonLink}`}
          >
            {dict.buttonText}
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default WhoWeAre;
