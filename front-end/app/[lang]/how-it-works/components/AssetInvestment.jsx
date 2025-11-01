import React from "react";
import Container from "../../components/Container";
import { ArrowIconButton, ProfileApproveIcon } from "../../components/Icons";
import Image from "next/image";

const AssetInvestment = ({ dict }) => {
  return (
    <div className=" bg-[url(/en/howItWorkBg.png)] bg-cover bg-center bg-no-repeat py-24">
      <Container>
        <div className="flex items-center justify-between gap-5 w-full ">
          <div className=" bg-white p-4 rounded-2xl space-y-3 w-full   ">
            <div className="flex gap-2 items-center">
              <div className=" size-[32px] rounded-full overflow-hidden">
                {dict.investors1.icon && dict.investors1.icon.trim() !== "" && (
                  <Image
                    fill
                    src={dict.investors1.icon}
                    alt={dict.investors1.title}
                    sizes="100%"
                    className="custom-img"
                  />
                )}
              </div>
              <h1 className="text-sm font-medium ">{dict.investors1.title}</h1>
              <ProfileApproveIcon className="shrink-0" />
            </div>
            <div className=" rounded-2xl overflow-hidden h-[320px]">
              {dict.investors1.image && dict.investors1.image.trim() !== "" && (
                <Image
                  fill
                  src={dict.investors1.image}
                  alt={dict.investors1.title}
                  sizes="100%"
                  className="custom-img"
                />
              )}
            </div>
          </div>
          <div className="space-y-6 w-[600px] shrink-0">
            <h1 className="text-4xl text-white text-center md:text-[64px] font-semibold tracking-tight ">
              {dict.mainTitle}
            </h1>
            <p className="text-lg md:text-xl text-white text-center">
              {dict.content}
            </p>
            <div className="flex items-center gap-2.5 justify-center">
              <button className="bg-white text-[#003296] group hover:bg-transparent border border-white w-max flex items-center gap-2 cursor-pointer group font-medium px-6 py-3 rounded-full">
                {dict.buttonText1}{" "}
                <ArrowIconButton
                  className={"size-[10px] invert goup-hover:invert-0"}
                />
              </button>
              <button className="bg-transparent border border-white text-white w-max flex items-center gap-2 cursor-pointer group font-medium px-6 py-3 rounded-full">
                {dict.buttonText2}
              </button>
            </div>
          </div>
          <div className=" bg-white p-4 rounded-2xl space-y-3  w-full ">
            <div className="flex gap-2 items-center">
              <div className=" size-[32px] rounded-full overflow-hidden">
                {dict.investors2.icon && dict.investors2.icon.trim() !== "" && (
                  <Image
                    fill
                    src={dict.investors2.icon}
                    alt={dict.investors2.title}
                    sizes="100%"
                    className="custom-img"
                  />
                )}
              </div>
              <h1 className="text-sm font-medium  ">{dict.investors2.title}</h1>
              <ProfileApproveIcon className="shrink-0" />
            </div>
            <div className=" rounded-2xl overflow-hidden h-[320px]">
              {dict.investors2.image && dict.investors2.image.trim() !== "" && (
                <Image
                  fill
                  src={dict.investors2.image}
                  alt={dict.investors2.title}
                  sizes="100%"
                  className="custom-img"
                />
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AssetInvestment;
