import { getDictionaryAboutUs } from "../dictionaries";
import WhoWeAre from "./component/WhoWeAre";
import OurEdge from "./component/OurEdge";
import OurVision from "./component/OurVision";
import OurValues from "./component/OurValues";
import SmallPosterAboutUs from "../components/SmallPosterAboutUs";
import ReadyToExplore from "../components/ReadyToExplore";
import CompanyLogo from "../components/CompanyLogo";
import { headers } from "next/headers";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryAboutUs(lang);
  const authorization = (await headers()).get("referer"); 
  return {
    title: dict.aboutUs.seo.title,
    description: dict.aboutUs.seo.metadescription,
    alternates: {
      canonical:
        dict.aboutUs.seo.linkcanonical === "current"
          ? authorization
          : dict.aboutUs.seo.linkcanonical,
    },
    openGraph: {
      title: dict.aboutUs.seo.metaogtitle,
      type: "website",
      url:
        dict.aboutUs.seo.metaogurl === "current" ? authorization : dict.aboutUs.seo.metaogurl,
      description: dict.aboutUs.seo.metaogdescription,
      images: [dict.aboutUs.seo.metaogimage],
    },
  };
}

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryAboutUs(lang); // en
  return (
    <>
      <SmallPosterAboutUs dict={dict.aboutUs.poster} />
      <WhoWeAre dict={dict.aboutUs.whoWeAre} />
      <OurEdge dict={dict.aboutUs.ourEdge} />
      <OurVision dict={dict.aboutUs.ourVision} />
      <CompanyLogo dict={dict.aboutUs.companyLogo} lang={lang} />
      <OurValues dict={dict.aboutUs.ourValues} />
      <ReadyToExplore dict={dict.aboutUs.readyToExplore} />
    </>
  );
}
