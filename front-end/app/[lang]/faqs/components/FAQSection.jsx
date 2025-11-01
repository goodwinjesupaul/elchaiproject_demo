"use client";
import { MinusIcon, PlusIcon } from "../../components/Icons";
import { useState } from "react";
const FAQSection = ({ dict }) => {
  const [active, setActive] = useState(0);

  return (
    <div className="bg-black/90 lg:pt-32 pt-24 ">
      <div className=" max-w-[968px] w-full px-5 mx-auto space-y-4">
        <h1 className="xl:text-[64px] md:text-[50px] text-[40px] text-white capitalize text-center font-semibold tracking-tight ">
          {dict.poster.contentPoster2}
        </h1>
        <div
          className="text-lg md:text-sm text-[#A3A3A3] max-w-[628px] text-center mx-auto"
          dangerouslySetInnerHTML={{ __html: dict.poster.contentPoster3 }}
        />
        <div className="space-y-5 lg:pt-12 pt-8 lg:pb-20 pb-12">
          {dict.faqsSection.map((item, index) => (
            <div
              className={`  gap-3  bg-[#262626]  rounded-2xl overflow-hidden cursor-pointer`}
              onClick={() => setActive(index)}
            >
              <div
                key={index}
                className={`flex p-5 items-center justify-between ${active === index ? "bg-[#B27AFF]" : "bg-[#262626]"
                  }`}
              >
                <h3 className="text-white text-[22px]  ">{item.question}</h3>
                <PlusIcon
                  className={`shrink-0 cursor-pointer ${active === index ? "hidden" : ""
                    }`}
                />
                <MinusIcon
                  className={`shrink-0 cursor-pointer ${active === index ? "" : "hidden"
                    }`}
                />
              </div>
              {active === index && (
                <div
                  className="text-[#A3A3A3] text-sm p-5 "
                  dangerouslySetInnerHTML={{ __html: item.answer }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
