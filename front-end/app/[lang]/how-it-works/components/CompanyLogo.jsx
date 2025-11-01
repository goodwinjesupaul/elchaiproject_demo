import React from "react";
import Container from "../../components/Container";
import Image from "next/image";

const CompanyLogo = ({ dict }) => {
  return (
    <div className="py-16 bg-[url(/en/companyBG.png)] bg-cover bg-no-repeat bg-top">
      <Container>
        <div className=" grid grid-cols-5 gap-20 items-center  w-full ">
          {dict.logos.map((data, id) => (
            <div className="flex-1" key={id}>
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
        </div>
      </Container>
    </div>
  );
};

export default CompanyLogo;
