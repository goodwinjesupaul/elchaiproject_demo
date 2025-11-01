import Container from "../../components/Container";
import Image from "next/image";
import { ArrowIconButton } from "../../components/Icons";
import Button from "../../components/Button";

const OurVision = ({ dict }) => {
  return (
    <div className=" bg-[url(/en/metaverseIntegration.png)] bg-cover bg-center bg-no-repeat py-20 ">
      <Container>
        <div className="grid md:grid-cols-2 grid-cols-1 xl:gap-20 items-center gap-10">
          <div className=" space-y-5 ">
            <div className=" bg-white/12 py-1 px-4 uppercase text-[#B27AFF] rounded-full w-max ">
              {dict.title}
            </div>
            <h1 className="text-4xl text-white xl:text-[64px] md:text-[50px] font-semibold tracking-tight ">
              {dict.mainTitle}
            </h1>
            <div
              className="text-lg md:text-xl text-[#A3A3A3] "
              dangerouslySetInnerHTML={{ __html: dict.content }}
            />
            <div className="flex items-center flex-wrap gap-2 mt-6">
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
        </div>
      </Container>
    </div>
  );
};

export default OurVision;
