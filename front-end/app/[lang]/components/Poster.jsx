import React from "react";
import Container from "./Container";
import Image from "next/image";
import { ArrowIconButton } from "./Icons";
import Button from "./Button";
import Link from "next/link";

const Poster = ({ dict }) => {
  // Add safety checks to prevent runtime errors
  if (!dict) {
    return (
      <div className="bg-gray-100 py-20">
        <Container>
          <div className="text-center">
            <p>Loading...</p>
          </div>
        </Container>
      </div>
    );
  }

  // Check if required properties exist
  const hasProperties = dict.properties && Array.isArray(dict.properties);
  
  const isVideoBg = typeof dict.backgroundImage === 'string' && /\.(mp4|webm|ogg)$/i.test(dict.backgroundImage);
  const isGifBg = typeof dict.backgroundImage === 'string' && /\.(gif)$/i.test(dict.backgroundImage);
  const bgStyle = {
    backgroundImage: dict.backgroundImage && !isVideoBg
      ? `url(${dict.backgroundImage})`
      : 'url(/en/imagePoster.png)',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  };
  return (
    <div className="relative py-20 bg-center bg-no-repeat bg-cover min-h-[560px]" style={bgStyle}>
      {isVideoBg && (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={isGifBg ? dict.backgroundImage : undefined}
          src={dict.backgroundImage}
          className="absolute inset-0 w-full h-full object-cover object-center z-0"
        />
      )}
      <div className="relative z-10">
      <Container>
        <section className=" text-white flex flex-col items-center justify-center text-center xl:pt-24 pt-10 md:space-y-8 space-y-5">
          <div className=" bg-white/12 py-1 px-4 rounded-full w-max mx-auto ">
            {dict.contentPoster || "Welcome"}
          </div>
          <h1 className="xl:text-[72px] md:text-[55px] text-[40px] font-semibold tracking-tight ">
            {dict.contentPoster2 || "The Universe Eye"}
          </h1>
          <div
            className="text-lg md:text-xl text-gray-300 max-w-[962px]"
            dangerouslySetInnerHTML={{ __html: dict.contentPoster3 || "Your gateway to digital assets" }}
          />
          <div className="flex flex-col md:flex-row gap-4 mt-5">
            <Button
              varients="primary"
              link={dict.buttonPosterLink1 || "#"}
              icon={true}
            >
              {dict.buttonPoster1 || "Get Started"}
            </Button>
            {/* <Button varients="secondary" link={`${dict.buttonPosterLink2}`}>
              {dict.buttonPoster2}
            </Button> */}
          </div>
        </section>
        {hasProperties && (
          <div className="xl:mt-20 mt-10">
            <div className="grid lg:grid-cols-3 gap-5">
              {dict.properties.map((card, index) => (
              <Link key={card.id} href={`/explore-metaverse/${card.slug}`}>
                <div className="relative overflow-hidden rounded-2xl p-4 bg-[#fff] shadow-lg group cursor-pointer">
                  <div className="w-full h-[285px] rounded-2xl overflow-hidden relative flex">
                    {card.image && card.image.trim() !== "" && (
                      <Image
                        fill
                        src={card.image}
                        alt={card.title}
                        sizes="100%"
                        className="custom-img"
                      />
                    )}
                    <div
                      className={` absolute w-full bottom-0 top-auto bg-[#000]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-end text-white`}
                    >
                      <div className="flex items-center gap-2.5 justify-between w-full">
                        <div className="">
                          <p className="text-sm">
                            {card.typeTitle + " "}
                            <span className="font-medium">{card.type}</span>
                          </p>
                          <h3 className="text-[22px] font-medium line-clamp-1">
                            {card.title}
                          </h3>
                          <div
                            className="text-sm line-clamp-3 "
                            dangerouslySetInnerHTML={{ __html: card.description }}
                          />
                        </div>
                        <ArrowIconButton className={"size-5 shrink-0"} />
                      </div>
                    </div>
                  </div>
                  {/* Overlay */}
                </div>
              </Link>
            ))}
          </div>
        </div>
        )}
      </Container>
      </div>
    </div>
  );
};

export default Poster;
