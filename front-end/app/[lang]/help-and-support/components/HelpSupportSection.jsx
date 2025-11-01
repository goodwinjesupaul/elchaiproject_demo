import Image from "next/image";
import { ArrowIconButton, SearchIcon } from "../../components/Icons";

const HelpSupportSection = ({ dict }) => {
  return (
    <div className="bg-black/90 md:pt-32 pt-24 ">
      <div className="  max-w-[968px] w-full px-5 mx-auto space-y-4">
        <h1 className="text-4xl md:text-[64px] text-white capitalize text-center font-semibold tracking-tight ">
          {dict.poster.contentPoster2}
        </h1>
        <div
          className="text-lg md:text-sm text-[#A3A3A3] max-w-[628px] text-center mx-auto"
          dangerouslySetInnerHTML={{ __html: dict.poster.contentPoster3 }}
        />
        <div className="flex gap-2.5 items-center px-5 py-3.5 rounded-full bg-[#262626]">
          <input
            type="text"
            placeholder={dict.sectionPageHeading.mainTitle}
            className="w-full  placeholder:text-[#A3A3A3] text-sm text-white outline-none bg-[#262626] "
          />
          <div className=" size-[14px] shrink-0">
            <Image
              fill
              src="/en/Search.png"
              alt="phone"
              sizes="100%"
              className="custom-img"
            />
          </div>
        </div>
        <h1 className="text-white text-[36px] font-medium capitalize text-center pt-5">
          {dict.sectionPageHeading.content}
        </h1>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5  pb-20">
          {dict.sectionRecentQuestions.map((item, index) => (
            <div className="bg-[#262626] p-8 rounded-2xl space-y-4">
              <div className=" size-[60px] mx-auto">
                <Image
                  fill
                  src="/en/contactInfoIcon1.svg"
                  alt="phone"
                  sizes="100%"
                  className="custom-img"
                />
              </div>
              <h3 className="text-white text-xl font-bold text-center ">
                {item.title}
              </h3>
              <div
                dangerouslySetInnerHTML={{ __html: item.description }}
                className="text-white text-xl text-center"
              />
              <button className=" mx-auto flex cursor-pointer justify-center items-center gap-2 text-sm text-white font-semibold ">
                {item.buttonTitle}

                <ArrowIconButton className={"h-[10px] "} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HelpSupportSection;
