"use client";
import Container from "./Container";
import Image from "next/image";
import {
  ArrowIconButton,
  SmallLeftIcon,
  SmallRightIcon,
  TickSVG,
} from "./Icons";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useRef, useState, useEffect } from "react";
import Button from "./Button";

const MetaVerseIntegration = ({ dict, lang }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  let sliderRef = useRef(null);
  const next = () => {
    sliderRef.slickNext();
  };

  const previous = () => {
    console.log("previous");
    sliderRef.slickPrev();
  };

  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2000,
    rtl: lang == "ar" ? true : false,
    slidesToShow: 1,
    slidesToScroll: 1,
    afterChange: (current) => setActiveSlide(current),
  };
  useEffect(() => {
    console.log("change", activeSlide);
  }, [activeSlide]);
  return (
    <>
      <div className=" bg-[url(/en/metaverseIntegration.png)] bg-cover bg-center bg-no-repeat py-20 overflow-visible">
        <Container>
          <div className="grid lg:grid-cols-2 grid-cols-1 xl:gap-10 gap-5  items-center slider-container overflow-visible">
            <div className="bg-[#262626] md:mr-28 mr-[10%] h-[583px] p-5 md:rounded-3xl rounded-xl relative overflow-visible">
              {dict.imagesDetails[activeSlide] && (
                <div className="absolute top-1/2  left-full z-50 -translate-y-1/2 md:-translate-x-1/2 -translate-x-3/4 md:w-[242px] w-[40vw] md:h-[144px]">
                  <div className="absolute bottom-0 translate-y-1/2 left-1/2 -translate-x-1/2 md:w-[200px] w-[35vw] bg-[#262626] z-40 md:rounded-2xl rounded-xl flex gap-3 items-center sm:p-3 p-2">
                    <div className="sm:size-[48px] size-[28px] shrink-0 rounded-full flex overflow-hidden  relative">
                      {dict.imagesDetails[activeSlide].icon &&
                        dict.imagesDetails[activeSlide].icon.trim() !== "" && (
                          <Image
                            fill
                            src={dict.imagesDetails[activeSlide].icon}
                            alt={dict.imagesDetails[activeSlide].title}
                            sizes="100%"
                            className="custom-img"
                          />
                        )}
                    </div>
                    <div className="">
                      <h1 className="text-white md:text-[12px] text-[10px] font-medium">
                        {dict.imagesDetails[activeSlide].title}
                      </h1>
                      <div className="text-white md:text-[8px] text-[6px] font-medium">
                        <span>{dict.imagesDetails[activeSlide].type}</span>
                        <span className="font-semibold">
                          {dict.imagesDetails[activeSlide].typeContent}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="md:rounded-2xl rounded-xl overflow-hidden relative w-full h-full">
                    {dict.imagesDetails[activeSlide].image1 &&
                      dict.imagesDetails[activeSlide].image1.trim() !== "" && (
                        <Image
                          fill
                          src={dict.imagesDetails[activeSlide].image1}
                          alt={dict.imagesDetails[activeSlide].title}
                          sizes="100%"
                          className="custom-img"
                        />
                      )}
                  </div>
                </div>
              )}
              <Slider
                {...settings}
                ref={(slider) => {
                  sliderRef = slider;
                }}
                className="overflow-visible"
              >
                {dict.imagesDetails.map((item, index) => (
                  <div
                    key={index}
                    className="h-[436px] w-full z-10 rounded-2xl relative overflow-visible"
                  >
                    <div className="absolute z-20 w-full p-5 top-0 flex gap-3 items-center">
                      <div className="size-[64px] rounded-full overflow-hidden  relative">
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
                      <div className="">
                        <h1 className="text-white text-[20px] font-medium">
                          {item.title}
                        </h1>
                        <div className="text-white text-xs font-medium">
                          <span>{item.type}</span>
                          <span className="font-semibold">
                            {item.typeContent}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="w-full h-full relative flex md:rounded-3xl rounded-xl overflow-hidden">
                      {item.image1 && item.image1.trim() !== "" && (
                        <Image
                          fill
                          src={item.image1}
                          alt={item.title}
                          sizes="100%"
                          className="custom-img"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </Slider>
              <div
                className={`mt-2 flex gap-2 w-full ${
                  lang == "ar" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {dict.imagesDetails.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => setActiveSlide(index)}
                    className={` h-[4px] cursor-pointer w-full ${
                      activeSlide === index ? "bg-white" : "bg-[#A3A3A3]"
                    }`}
                  ></div>
                ))}
              </div>
              <div className="flex justify-between mt-10 items-center">
                <div className="bg-[#FFFFFF1A] text-white text-xl medium px-3 py-2 ">
                  <span className="text-[24px]">{activeSlide + 1}</span> /
                  {dict.imagesDetails.length}
                </div>
                <div
                  className={`flex items-center gap-2 ${
                    lang == "ar" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <SmallLeftIcon
                    className={`rounded-full shrink-0 z-50 relative size-[40px] p-1.5 cursor-pointer ${
                      activeSlide === 0
                        ? "bg-[#FFFFFF1A]"
                        : "bg-gradient-to-l from-[#003296] to-[#B27AFF]"
                    }`}
                    disabled={activeSlide === 0}
                    onClick={() => previous()}
                  />
                  <SmallRightIcon
                    className={`rounded-full shrink-0 size-[40px] p-1.5 cursor-pointer ${
                      activeSlide === dict.imagesDetails.length - 1
                        ? "bg-[#FFFFFF1A]"
                        : "bg-gradient-to-l from-[#003296] to-[#B27AFF]"
                    }`}
                    disabled={activeSlide === dict.imagesDetails.length - 1}
                    onClick={next}
                  />
                </div>
              </div>
            </div>

            <div className=" space-y-2">
              <div className=" bg-white/12 py-1 px-4 uppercase text-[#B27AFF] rounded-full overflow-hidden w-max ">
                {dict.title}
              </div>
              <h1 className="text-4xl text-white xl:text-[64px] md:text-[50px] font-semibold tracking-tight ">
                {dict.mainTitle}
              </h1>
              <div
                className="text-lg md:text-xl text-[#A3A3A3] "
                dangerouslySetInnerHTML={{ __html: dict.content1 }}
              />
              <div
                className="xl:text-[30px] text-[20px] capitalize text-white font-medium tracking-tight "
                dangerouslySetInnerHTML={{ __html: dict.mainDisc }}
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
              <div className="flex items-center gap-2.5 mt-8">
                <Button
                  varients="colorFull"
                  icon={true}
                  className="justify-center"
                  link={`${dict.buttonLink1}`}
                >
                  {dict.buttonText1}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default MetaVerseIntegration;
