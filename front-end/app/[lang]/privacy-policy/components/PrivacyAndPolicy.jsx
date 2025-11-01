import Image from "next/image";
import { ArrowIconButton, SearchIcon } from "../../components/Icons";

const PrivacyAndPolicy = ({ dict }) => {
  return (
    <div className="bg-black/90 md:pt-32 pt-24 pb-20">
      <div className="  max-w-[968px] w-full px-5 mx-auto space-y-4">
        <h1 className="xl:text-[64px] md:text-[50px] text-[40px] text-white capitalize text-center font-semibold tracking-tight ">
          {dict.poster.contentPoster2}
        </h1>
        <div
          className="text-lg md:text-sm text-[#A3A3A3] max-w-[628px] text-center mx-auto"
          dangerouslySetInnerHTML={{ __html: dict.poster.contentPoster3 }}
        />

        <div
          className="text-white"
          dangerouslySetInnerHTML={{ __html: dict.sectionPage.content }}
        />
      </div>
    </div>
  );
};

export default PrivacyAndPolicy;
