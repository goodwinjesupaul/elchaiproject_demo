"use client";
import React from "react";
import Container from "./Container";
import { ArrowIconButton, ProfileApproveIcon } from "./Icons";
import Image from "next/image";
import Button from "./Button";

const AssetInvestment = ({ dict }) => {
  return (
    <div className=" bg-[url(/en/howItWorkBg.png)] bg-cover bg-center bg-no-repeat lg:py-24 py-14 ">
      <Container>
        <div className="flex items-center lg:flex-row flex-col justify-between gap-5 w-full ">
          <div className=" bg-white p-4 rounded-2xl space-y-3 w-full   ">
            {dict.investors1?.contract && dict.investors1?.identifier ? (
              <a
                href={`https://opensea.io/assets/ethereum/${dict.investors1.contract}/${dict.investors1.identifier}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="group"
              >
              <div className="flex gap-2 items-center">
                <div className=" size-[32px] rounded-full overflow-hidden">
                  {dict.investors1.icon &&
                    dict.investors1.icon.trim() !== "" && (
                      <Image
                        fill
                        src={dict.investors1.icon}
                        alt={dict.investors1.title}
                        sizes="100%"
                        className="custom-img"
                      />
                    )}
                </div>
                <h1 className="text-sm font-medium ">
                  {dict.investors1.title}
                </h1>
                <ProfileApproveIcon className="shrink-0" />
              </div>
              <div className=" rounded-2xl overflow-hidden h-[260px]">
                {dict.investors1.image &&
                  dict.investors1.image.trim() !== "" && (
                    <Image
                      fill
                      src={dict.investors1.image}
                      alt={dict.investors1.title}
                      sizes="100%"
                      className="custom-img"
                    />
                  )}
              </div>
            </a>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <p>Investment data not available</p>
              </div>
            )}
          </div>

          <div className="space-y-6 xl:w-[600px] lg:w-[45%] w-full shrink-0">
            <h1 className="text-4xl text-white text-center xl:text-[64px] md:text-[50px] font-semibold tracking-tight ">
              {dict.mainTitle}
            </h1>
            <div
              className="text-lg md:text-xl text-white text-center"
              dangerouslySetInnerHTML={{ __html: dict.content }}
            />
            <div className="flex items-center flex-wrap gap-2.5 justify-center">
              <Button
                varients="primary"
                icon={true}
                className="justify-center"
                link={`${dict.buttonLink1}`}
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

          <div className=" bg-white p-4 rounded-2xl space-y-3  w-full ">
            {dict.investors2?.contract && dict.investors2?.identifier ? (
              <a
                href={`https://opensea.io/assets/ethereum/${dict.investors2.contract}/${dict.investors2.identifier}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="group"
              >
              <div className="flex gap-2 items-center">
                <div className=" size-[32px] rounded-full overflow-hidden">
                  {dict.investors2.icon &&
                    dict.investors2.icon.trim() !== "" && (
                      <Image
                        fill
                        src={dict.investors2.icon}
                        alt={dict.investors2.title}
                        sizes="100%"
                        className="custom-img"
                      />
                    )}
                </div>
                <h1 className="text-sm font-medium  ">
                  {dict.investors2.title}
                </h1>
                <ProfileApproveIcon className="shrink-0" />
              </div>
              <div className=" rounded-2xl overflow-hidden h-[260px]">
                {dict.investors2.image &&
                  dict.investors2.image.trim() !== "" && (
                    <Image
                      fill
                      src={dict.investors2.image}
                      alt={dict.investors2.title}
                      sizes="100%"
                      className="custom-img"
                    />
                  )}
              </div>
            </a>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <p>Investment data not available</p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AssetInvestment;
