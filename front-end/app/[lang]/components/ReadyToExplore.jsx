import React from "react";
import Container from "./Container";
import { ArrowIconButton } from "./Icons";
import Image from "next/image";
import Button from "./Button";

const ReadyToExplore = ({ dict }) => {
  return (
    <div className="bg-[url(/en/readyToExploreBg.png)] bg-cover bg-center bg-no-repeat pt-20 ">
      <Container>
        <div className="grid lg:grid-cols-2 grid-cols-1 items-center">
          <div className=" space-y-7 pb-16">
            <h1 className="text-4xl text-white xl:text-[72px] md:text-[50px] font-semibold tracking-tight ">
              {dict.mainTitle}
            </h1>
            <div
              className="text-lg md:text-xl text-white"
              dangerouslySetInnerHTML={{ __html: dict.content }}
            />
            <div className="flex items-center flex-wrap gap-2.5">
              <Button
                varients="primary"
                icon={true}
                link={`${dict.buttonLink1}`}
                className="justify-center"
              >
                {dict.buttonText1}
              </Button>
              <Button
                varients="secondary"
                className="justify-center"
                link={`${dict.buttonLink2}`}
              >
                {dict.buttonText2}
              </Button>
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
