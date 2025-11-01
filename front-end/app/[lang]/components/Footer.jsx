"use client";
import Image from "next/image";
import Container from "./Container";
import { ArrowIconButton, EmailIcon } from "./Icons";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer({ dict }) {
  const safe = dict || {};
  const logo = safe.logo || { text: "", logo: "", description: "" };
  const newsletter = safe.newsletter || { title: "", description: "", placeholder: "", button: "" };
  const quickLinks = safe.quickLinks || { title: "", items: { aboutUs: "", faqs: "", howitworks: "", contactus: "", blog: "" } };
  const followUs = safe.followUs || { title: "", items: [] };
  const bottomBar = safe.bottomBar || { copyright: "", links: [] };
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
  console.log("footer", safe);
  return (
    <footer className="text-white xl:px-20 md:py-16 py-8 text-sm bg-[url(/en/footerBG.png)] bg-cover bg-no-repeat bg-center ">
      <Container>
        <div className="grid xl:grid-cols-3 sm:grid-cols-2 grid-cols-1 xl:gap-20 gap-10 border-b border-[#475569] pb-5">
          {/* Logo Section */}
          <div className="space-y-5">
            <div className="relative w-[140px]">
              {logo.logo && logo.logo.trim() !== "" && (
                <Image
                  src={logo.logo}
                  alt={logo.text}
                  fill
                  sizes="100%"
                  className="custom-img"
                />
              )}
            </div>
            <div
              className="text-gray-300 leading-relaxed w-[268px]"
              dangerouslySetInnerHTML={{ __html: logo.description || "" }}
            />
          </div>
          <div className="grid grid-cols-3 gap-8 ">
            <div className=" col-span-2">
              <h3 className="text-white text-lg font-semibold mb-4">
                {quickLinks.title}
              </h3>
              <ul className="space-y-2 w-max text-sm flex flex-col font-medium text-gray-300">
                <Link href={`/${currentLocale}/about-us`}>{quickLinks.items?.aboutUs || "About Us"}</Link>
                <Link href={`/${currentLocale}/faqs`}>{quickLinks.items?.faqs || "FAQs"}</Link>
                <Link href={`/${currentLocale}/how-it-works`}>
                  {quickLinks.items?.howitworks || "How It Works"}
                </Link>
                  <Link href={`/${currentLocale}/contact-us`}>
                  {quickLinks.items?.contactus || "Contact Us"}
                </Link>
                <Link href={`/${currentLocale}/blogs`}>{quickLinks.items?.blog || "Blog"}</Link>
              </ul>
            </div>

            {/* Follow Us */}
            <div className=" col-span-1 justify-self-center">
              <h3 className="text-white text-lg w-max font-semibold mb-4">
                {followUs.title}
              </h3>
              <ul className="space-y-2 text-gray-300 text-sm font-medium">
                {(followUs.items || []).map((item, idx) => (
                  <li key={idx}>
                    <Link href={item.link || '#'}>{item.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="xl:col-span-1 sm:col-span-2">
            <h3 className="text-white font-semibold text-[22px] mb-2">
              Let's get the latest NFT updates
            </h3>
            <div
              className="text-[#525252] mb-4"
              dangerouslySetInnerHTML={{ __html: newsletter.description || "" }}
            />
            <form className="flex gap-1 justify-between flex-row bg-[#B27AFF1A] items-center rounded-full overflow-hidden">
              <div className="flex gap-1 px-3 items-center">
                <EmailIcon className="size-[16px] shrink-0" />
                <input
                  type="email"
                  placeholder={newsletter.placeholder || 'input email address'}
                  className="py-2 w-full text-sm  placeholder:text-[#FFFFFF66] outline-none text-white"
                />
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-[#003296]  text-[#FAF5FF] to-[#B27AFF]  px-5 py-2.5 whitespace-nowrap flex items-center justify-center gap-2 cursor-pointer"
              >
                {newsletter.button || 'get in touch'}{" "}
                <ArrowIconButton className={"size-[10px] "} />
              </button>
            </form>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center text-white font-medium text-xs pt-4">
          <div
            className="text-[#525252] mb-4"
            dangerouslySetInnerHTML={{ __html: bottomBar.copyright || "© 2025 The Universe Eye - All rights reserved" }}
          />
          <div className="flex gap-10 mt-2 md:mt-0">
            {(bottomBar.links || []).map((link, idx) => (
              <Link
                key={idx}
                href={
                  idx === 0
                    ? `/${currentLocale}/privacy-policy`
                    : idx === 1
                      ? `/${currentLocale}/term-and-conditions`
                      : (link.link || '#')
                }
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>
      </Container>

      {/* Bottom Bar */}
    </footer>
  );
}
