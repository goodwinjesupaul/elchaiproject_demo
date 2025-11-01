"use client";
import Container from "./Container";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect } from "react";
import LanguageDropdown from "./LanguageDropDown";
import { WalletHeaderIcon } from "./Icons";
import Button from "./Button";
const Header = ({ dict }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [showMenu, setShowMenu] = useState(false);
  const path = pathname.split("/")[2];

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (showMenu) {
      // Prevent scrolling
      document.body.style.overflow = "hidden";
    } else {
      // Restore scrolling
      document.body.style.overflow = "unset";
    }

    // Cleanup function to restore scrolling when component unmounts
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showMenu]);

  // Get current locale from URL
  const getLocaleFromPath = () => {
    const parts = pathname.split("/");
    const supportedLocales = ["en", "it", "zh", "ru", "ar"];
    if (supportedLocales.includes(parts[1])) {
      return parts[1];
    }
    return "en"; // Default locale
  };

  const currentLocale = getLocaleFromPath();
  console.log("check", currentLocale);
  return (
    <header className={` ${path == "explore-metaverse" ? "bg-black/95" : path == "blogs" ? " bg-black/90 " : path === "about-us" ? "bg-black/95" : "bg-[url(/en/aboutSmallBG.svg)]"} left-0 border-b border-[#D4D4D44D] fixed w-full top-0 z-[999] bg-cover bg-no-repeat bg-top`}>
      <Container>
        <div className="justify-between flex items-center py-5 ">
          <Link href={`/${currentLocale}`}>
            <div className="relative flex items-center">
              <Image
                src={dict?.logo?.logoPath || dict?.logoPath || "https://theuniverseye.s3.me-central-1.amazonaws.com/uploads/sitelogoimage-1754460509959-259688268.png"}
                alt={dict?.logo?.logoAlt || dict?.logoAlt || "Universe Eye"}
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </div>
          </Link>
          <div className="hidden lg:flex items-center xl:gap-10 gap-7 text-white/60  capitalize">
            {/* if currenlocale is ru then reduce font size to 10px */}
            <Link
              href={`/${currentLocale}`}
              className={`${path == "home" && "!text-white font-medium "} ${currentLocale == "ru" ? "text-[12px]" : "text-[16px]"
                } break-keep shrink-0 whitespace-nowrap    `}
            >
              {dict?.home || "Home"}
            </Link>
            <Link
              href={`/${currentLocale}/about-us`}
              className={`${path == "about-us" && "!text-white font-medium "} ${currentLocale == "ru" ? "text-[12px]" : "text-[16px]"
                } break-keep shrink-0 whitespace-nowrap   `}
            >
              {dict?.aboutUs || "About Us"}{" "}
            </Link>
            <Link
              href={`/${currentLocale}/how-it-works`}
              className={`${path == "how-it-works" && "!text-white font-medium "
                } ${currentLocale == "ru" ? "text-[12px]" : "text-[16px]"
                } break-keep shrink-0 whitespace-nowrap    `}
            >
              {dict?.howitworks || "How It Works"}{" "}
            </Link>
            <Link
              href={`/${currentLocale}/explore-metaverse`}
              className={`${path == "explore-metaverse" && "!text-white font-medium "
                } ${currentLocale == "ru" ? "text-[12px]" : "text-[16px]"
                } break-keep shrink-0 whitespace-nowrap    `}
            >
              {dict?.exploremetaverse || "Explore Metaverse"}{" "}
            </Link>
            <Link
              href={`/${currentLocale}/explore-nft`}
              className={`${path == "explore-nft" && "!text-white font-medium "
                } ${currentLocale == "ru" ? "text-[12px]" : "text-[16px]"
                } break-keep shrink-0 whitespace-nowrap   `}
            >
              {dict?.explorenft || "Explore NFT"}{" "}
            </Link>
            <Link
              href={`/${currentLocale}/blogs`}
              className={`${path == "blogs" && "!text-white font-medium "} ${currentLocale == "ru" ? "text-[12px]" : "text-[16px]"
                } break-keep shrink-0 whitespace-nowrap   `}
            >
              {dict?.blog || "Blog"}
            </Link>
            <Link
              href={`/${currentLocale}/contact-us`}
              className={`${path == "contact-us" && "!text-white font-medium "
                } ${currentLocale == "ru" ? "text-[12px]" : "text-[16px]"
                } break-keep shrink-0 whitespace-nowrap   `}
            >
              {dict?.contactus || "Contact Us"}{" "}
            </Link>
          </div>
          <div className="hidden lg:block">
            <LanguageDropdown />
          </div>

          <div className="lg:hidden flex gap-2.5 items-center">
            <div className="">
              <LanguageDropdown />
            </div>
            {showMenu ? (
              <FontAwesomeIcon
                icon={faXmark}
                className="text-white size-6 z-50 relative"
                onClick={() => setShowMenu(false)}
              />
            ) : (
              <FontAwesomeIcon
                icon={faBars}
                className="text-white size-6 z-50 relative"
                onClick={() => setShowMenu(true)}
              />
            )}
          </div>
          {showMenu && (
            <div className="lg:hidden fixed z-40 top-0 left-0 w-full h-full bg-black">
              <div className="flex flex-col items-center justify-center h-full gap-10 text-white">
                <Link
                  onClick={() => setShowMenu(false)}
                  href={`/${currentLocale}`}
                  className={`text-xl uppercase fone-medium ${path == "home" && "!text-white font-semibold"
                    }`}
                >
                  {dict?.home || "Home"}
                </Link>
                <Link
                  onClick={() => setShowMenu(false)}
                  href={`/${currentLocale}/about-us`}
                  className={`text-xl uppercase fone-medium ${path == "about-us" && "!text-white font-semibold"
                    }`}
                >
                  {dict?.aboutUs || "About Us"}{" "}
                </Link>
                <Link
                  onClick={() => setShowMenu(false)}
                  href={`/${currentLocale}/how-it-works`}
                  className={`text-xl uppercase fone-medium ${path == "how-it-works" && "!text-white font-semibold"
                    }`}
                >
                  {dict?.howitworks || "How It Works"}{" "}
                </Link>
                <Link
                  onClick={() => setShowMenu(false)}
                  href={`/${currentLocale}/explore-metaverse`}
                  className={`text-xl uppercase fone-medium ${path == "explore-metaverse" && "!text-white font-semibold"
                    }`}
                >
                  {dict?.exploremetaverse || "Explore Metaverse"}
                </Link>
                <Link
                  onClick={() => setShowMenu(false)}
                  href={`/${currentLocale}/explore-nft`}
                  className={`text-xl uppercase fone-medium ${path == "explore-nft" && "!text-white font-semibold"
                    }`}
                >
                  {dict?.explorenft || "Explore NFT"}
                </Link>
                <Link
                  onClick={() => setShowMenu(false)}
                  href={`/${currentLocale}/blogs`}
                  className={`text-xl uppercase fone-medium ${path == "blogs" && "!text-white font-semibold"
                    }`}
                >
                  {dict?.blog || "Blog"}
                </Link>
                <Link
                  onClick={() => setShowMenu(false)}
                  href={`/${currentLocale}/contact-us`}
                  className={`text-xl uppercase fone-medium ${path == "contact-us" && "!text-white font-semibold"
                    }`}
                >
                  {dict?.contactus || "Contact Us"}
                </Link>
              </div>
              <div className="">
                <LanguageDropdown />
              </div>
            </div>
          )}
          {/* <Button varients="primary">
            <WalletHeaderIcon className={"size-4"} />
            Login
          </Button> */}
        </div>
      </Container>
    </header>
  );
};

export default Header;
