"use client";
import React from "react";
import Container from "./Container";
import { ArrowIconButton, ProfileApproveIcon } from "./Icons";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import Button from "./Button";

const NFTSection = ({ dict, lang }) => {
  const settings = {
    className: "slider variable-width",
    dots: false,
    infinite: true,
    arrows: false,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2000,
    centerMode: lang == "ar" ? false : true,
    slidesToShow: 1,
    slidesToScroll: 1,
    variableWidth: true,
    rtl: lang == "ar" ? true : false,
  };
  const settings2 = {
    className: "slider variable-width",
    dots: false,
    infinite: true,
    arrows: false,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2000,
    centerMode: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    variableWidth: true,
    rtl: lang == "ar" ? true : false,
  };
  console.log(dict);
  return (
    <div className=" bg-black/95 md:py-20 py-12 ">
      <Container>
        <div className=" space-y-2 text-center">
          <div className=" bg-white/12 py-1 px-4 uppercase text-[#B27AFF] rounded-full w-max mx-auto">
            {dict.title}
          </div>
          <h1 className="text-white xl:text-[72px] md:text-[55px] text-[40px] font-semibold tracking-tight text-center ">
            {dict.mainTitle}
          </h1>
          <div
            className="text-lg md:text-xl text-[#A3A3A3] text-center "
            dangerouslySetInnerHTML={{ __html: dict.content }}
          />
          <div className="flex items-center flex-wrap gap-2 mt-5 justify-center">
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
      <div className="slider-container py-5">
        <Slider {...settings}>
          {dict.NFTList1.map((item) => (
            <a
              href={`https://opensea.io/assets/ethereum/${item.contract}/${item.identifier}`}
              target="_blank" 
              rel="noopener noreferrer"
              key={item.id}
              className="group"
            >
              <div className=" bg-[#262626] md:mx-3 mx-1 p-4 rounded-2xl space-y-3 md:!w-[312px] !w-[66vw]   ">
                <div className="flex gap-2 items-center">
                  <div className=" size-[32px] rounded-full overflow-hidden">
                    {item.icon && item.icon.trim() !== "" && (
                      <Image
                        fill
                        src={item.icon}
                        alt={item.title}
                        sizes="100%"
                        className="custom-img"
                      />
                    )}
                  </div>
                  <h1 className="text-sm font-medium text-white">
                    {item.title}
                  </h1>
                  <ProfileApproveIcon className="shrink-0" />
                  <p className="text-sm text-[#B27AFF] font-medium ml-auto w-max shrink-0">
                    {item.price}
                  </p>
                </div>
                <div className=" rounded-2xl overflow-hidden md:h-[280px]">
                  {item.image && item.image.trim() !== "" && (
                    <Image
                      fill
                      src={item.image}
                      alt={item.title}
                      sizes="100%"
                      className="custom-img"
                    />
                  )}
                </div>
              </div>
            </a>
          ))}
        </Slider>
      </div>
      <div className="slider-container py-5">
        <Slider {...settings2}>
          {dict.NFTList2.map((item) => (
            <a
              href={`https://opensea.io/assets/ethereum/${item.contract}/${item.identifier}`}
              target="_blank" 
              rel="noopener noreferrer"
              key={item.id}
              className="group"
            >
              <div className=" bg-[#262626] md:mx-3 mx-1 p-4 rounded-2xl space-y-3 md:!w-[312px] !w-[66vw]   ">
                <div className="flex gap-2 items-center">
                  <div className=" size-[32px] rounded-full overflow-hidden">
                    {item.icon && item.icon.trim() !== "" && (
                      <Image
                        fill
                        src={item.icon}
                        alt={item.title}
                        sizes="100%"
                        className="custom-img"
                      />
                    )}
                  </div>
                  <h1 className="text-sm font-medium text-white">
                    {item.title}
                  </h1>
                  <ProfileApproveIcon className="shrink-0" />
                  <p className="text-sm text-[#B27AFF] font-medium ml-auto w-max shrink-0">
                    {item.price}
                  </p>
                </div>
                <div className=" rounded-2xl overflow-hidden md:h-[280px]">
                  {item.image && item.image.trim() !== "" && (
                    <Image
                      fill
                      src={item.image}
                      alt={item.title}
                      sizes="100%"
                      className="custom-img"
                    />
                  )}
                </div>
              </div>
            </a>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default NFTSection;
