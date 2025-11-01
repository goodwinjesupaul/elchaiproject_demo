"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function NotFound() {
  const pathname = usePathname();

  const getLocaleFromPath = () => {
    const parts = pathname.split("/");
    const supportedLocales = ["en", "it", "zh", "ru", "ar"];
    if (supportedLocales.includes(parts[1])) {
      return parts[1];
    }
    return "en"; // Default locale
  };

  const currentLocale = getLocaleFromPath();
  return (
    <div className=" mx-auto max-w-[588px] space-y-5 ">
      <div className=" ">
        <Image
          src={"/en/images/notFound.svg"}
          alt="logo"
          fill
          sizes="100%"
          className="custom-img "
        />
      </div>
      <p className="text-center text-[72px] font-bold tracking-[-2%]  relative mx-auto leading-[77px]">
        Ooops Page Not Found{" "}
      </p>
      <p className="text-center text-2xl w-[676px] mx-auto font-normal leading-[35px] ">
        It looks like nothing was found at this location. Maybe try one of the
        links below or a search?
      </p>
      <Link href={`/${currentLocale}`} className="flex justify-center">
        <button className="bg-primary text-white px-[19px] py-[9px] rounded-xl">
          Back to Home
        </button>
      </Link>
    </div>
  );
}
