"use client"
import Container from "./Container";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const CompanyLogo = ({ dict,lang }) => {
  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2000,
    rtl: lang == "ar" ? true : false,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  return (
    <div className=" md:py-16 py-10 bg-[url(/en/companyBG.png)] bg-cover bg-no-repeat bg-top ">
      <Container>
        <div className="w-full ">
          <Slider {...settings} className="">
            {dict.logos.map((data, id) => (
              <div className="px-10 " key={id}>
                {data && data.trim() !== "" && (
                  <Image
                    src={data}
                    alt={data}
                    fill
                    sizes="100%"
                    className="custom-img"
                  />
                )}
              </div>
            ))}
          </Slider>
        </div>
      </Container>
    </div>
  );
};

export default CompanyLogo;
