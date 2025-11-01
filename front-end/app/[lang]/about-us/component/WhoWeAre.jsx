import Container from "../../components/Container";
import Image from "next/image";

const WhoWeAre = ({ dict }) => {
  return (
    <div className=" bg-black py-20 ">
      <Container>
        <div className="grid md:grid-cols-2 grid-cols-1 items-center xl:gap-20 gap-10">
          <div className="rounded-2xl overflow-hidden relative">
            {dict.image && dict.image.trim() !== "" && (
              <Image
                fill
                src={dict.image}
                alt={dict.title}
                sizes="100%"
                className="custom-img"
              />
            )}
          </div>
          <div className=" space-y-5 ">
            <div className=" bg-white/12 py-1 px-4 uppercase text-[#B27AFF] rounded-full w-max ">
              {dict.title}
            </div>
            <h1 className="text-white xl:text-[64px] md:text-[50px] text-[40px] font-semibold tracking-tight ">
              {dict.mainTitle}
            </h1>
            <div
              className="text-lg md:text-xl text-[#A3A3A3] "
              dangerouslySetInnerHTML={{ __html: dict.content }}
            />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default WhoWeAre;
