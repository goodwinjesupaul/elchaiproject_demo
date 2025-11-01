import React from "react";
import Container from "../../components/Container";

const OurValues = ({ dict }) => {
  return (
    <div className=" bg-black/90 bg-cover bg-center bg-no-repeat py-20 ">
      <Container>
        <div className=" space-y-3  text-center">
          <div className=" bg-white/12 py-1 px-4 uppercase mx-auto text-[#B27AFF] rounded-full w-max ">
            {dict.title}
          </div>
          <h1 className="text-4xl pt-1 text-white xl:text-[64px] md:text-[50px] font-semibold tracking-tight ">
            {dict.mainTitle}
          </h1>
        </div>
        <div className="grid md:grid-cols-3 grid-cols-1 gap-7 mt-12">
          {dict.service.map((item, index) => (
            <div key={item.id} className="bg-[#262626] p-8 rounded-2xl">
              <h1 className=" lg:text-[66px] text-[50px] text-[#B27AFF] font-bold ">
                {item.id}
              </h1>
              <div
                className="text-white lg:text-[32px] text-[20px] "
                dangerouslySetInnerHTML={{ __html: item.title }}
              />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default OurValues;
