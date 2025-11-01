"use client";
import React, { useState } from "react";
import Container from "./Container";
import { ArrowIconButton } from "./Icons";
import Image from "next/image";
import Button from "./Button";
import Link from "next/link";

const WhatYouTrade = ({ dict }) => {
  const [activeService, setActiveService] = useState(0);
  return (
    <div className=" bg-black/95 py-20 ">
      <Container>
        <div className=" space-y-2">
          <div className=" bg-white/12 sm:text-base text-[10px] py-1 px-4 uppercase text-[#B27AFF] rounded-full sm:w-max ">
            {dict.title}
          </div>
          <h1 className="text-white xl:text-[72px] md:text-[55px] text-[40px] font-semibold tracking-tight ">
            {dict.mainTitle}
          </h1>
          <div
            className="text-lg md:text-xl text-[#A3A3A3] "
            dangerouslySetInnerHTML={{ __html: dict.content1 }}
          />
          <div
            className="text-lg md:text-xl text-[#A3A3A3] "
            dangerouslySetInnerHTML={{ __html: dict.content2 }}
          />
          <div className="space-y-5">
            <div className="flex gap-2 py-5 items-center flex-wrap">
              {dict.services.map((service, index) => (
                <div
                  key={service.title}
                  className={` py-1.5 px-4 text-white cursor-pointer  rounded-full w-max ${
                    activeService === index
                      ? "bg-gradient-to-l from-[#B27AFF] to-[#003296]"
                      : "bg-[#262626]"
                  }`}
                  onClick={() => setActiveService(index)}
                >
                  {service.title}
                </div>
              ))}
            </div>
            {dict.services.map((service, index) => (
              <div key={service.title} className="">
                <div
                  className={`grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5 ${
                    activeService === index ? "block" : "hidden"
                  }`}
                >
                  {service.service.map((card) => (
                    <Link
                      key={card.id}
                      href={`/explore-metaverse/${card.slug}`}
                    >
                      <div
                        key={card.id}
                        className="relative overflow-hidden rounded-2xl p-4 bg-[#262626] shadow-lg group cursor-pointer"
                      >
                        <div className="w-full h-[191px] flex  rounded-2xl overflow-hidden relative">
                          {card.image && card.image.trim() !== "" && (
                            <Image
                              fill
                              src={card.image}
                              alt={card.title}
                              sizes="100%"
                              className="custom-img"
                            />
                          )}
                        </div>
                        <div className=" w-full top-auto transition-opacity duration-300 flex flex-col justify-end text-white">
                          <div className="flex items-center gap-2.5 justify-between">
                            <div className="">
                              <p className="text-sm">
                                {card.typeTitle + " "}
                                <span className="font-medium">{card.type}</span>
                              </p>
                              <h3 className="text-[22px] font-medium">
                                {card.title}
                              </h3>
                              <div
                                className="text-sm line-clamp-3"
                                dangerouslySetInnerHTML={{
                                  __html: card.description,
                                }}
                              />
                            </div>
                            <ArrowIconButton className={"size-3 shrink-0"} />
                          </div>
                        </div>
                        {/* Overlay */}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center flex-wrap gap-2 mt-12">
            <Button
              varients="colorFull"
              icon={true}
              className="justify-center"
              link={`${dict.buttonLink1}`}
            >
              {dict.buttonText1}
            </Button>
            <Button className="justify-center" link={`${dict.buttonLink2}`}>
              {dict.buttonText2}
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default WhatYouTrade;
