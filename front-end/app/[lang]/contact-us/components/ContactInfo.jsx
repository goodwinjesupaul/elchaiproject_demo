import Image from "next/image";
import Container from "../../components/Container";
import Link from "next/link";

const ContactInfo = ({ dict }) => {
  return (
    <div className="md:py-20 py-12 bg-black">
      <Container>
        <div className="grid md:grid-cols-3 grid-cols-1 gap-5">
          <div className="bg-[#262626] md:p-8 p-5 md:rounded-2xl rounded-xl space-y-4">
            <div className=" size-[60px] mx-auto mb-7">
              <Image
                fill
                src="/en/contactInfoIcon1.svg"
                alt="phone"
                sizes="100%"
                className="custom-img"
              />
            </div>
            <h3 className="text-white text-xl font-bold text-center ">
              {dict.phoneTitle}
            </h3>
            <Link href={`tel:${dict.phone}`}>
              <div
                dangerouslySetInnerHTML={{ __html: dict.phone }}
                className="text-white lg:text-xl text-base text-center"
              />
            </Link>
          </div>
          <div className="bg-[#262626] md:p-8 p-5 md:rounded-2xl rounded-xl space-y-4">
            <div className=" size-[60px] mx-auto mb-7">
              <Image
                fill
                src="/en/contactInfoIcon2.svg"
                alt="phone"
                sizes="100%"
                className="custom-img"
              />
            </div>
            <h3 className="text-white text-xl font-bold text-center ">
              {dict.emailTitle}
            </h3>
            
            <div
              dangerouslySetInnerHTML={{ __html: dict.email }}
              className="text-white lg:text-xl text-base text-center"
            />
          </div>
          <div className="bg-[#262626] md:p-8 p-5 md:rounded-2xl rounded-xl space-y-4">
            <div className=" size-[60px] mx-auto mb-7">
              <Image
                fill
                src="/en/contactInfoIcon3.svg"
                alt="phone"
                sizes="100%"
                className="custom-img"
              />
            </div>
            <h3 className="text-white text-xl font-bold text-center ">
              {dict.addressTitle}
            </h3>
            <div
              dangerouslySetInnerHTML={{ __html: dict.address }}
              className="text-white lg:text-xl text-base text-center"
            />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ContactInfo;
