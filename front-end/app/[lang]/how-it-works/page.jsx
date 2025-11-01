import { getDictionaryHowItWork } from "../dictionaries";
import HowItWork from "./components/HowItWork";
import ProcessOfBuying from "./components/ProcessOfBuying";
import TechnologiesFlow from "./components/TechnologiesFlow";
import WhyItWorks from "./components/WhyItWorks";
import SmallPoster from "../components/SmallPoster";
import AssetInvestment from "../components/AssetInvestment";
import ReadyToExplore from "../components/ReadyToExplore";
import CompanyLogo from "../components/CompanyLogo";
import { headers } from "next/headers";
export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryHowItWork(lang);
  const authorization = (await headers()).get("referer");
  return {
    title: dict.howItWork.seo.title,
    description: dict.howItWork.seo.metadescription,
    alternates: {
      canonical:
        dict.howItWork.seo.linkcanonical === "current"
          ? authorization
          : dict.howItWork.seo.linkcanonical,
    },
    openGraph: {
      title: dict.howItWork.seo.metaogtitle,
      type: "website",
      url:
        dict.howItWork.seo.metaogurl === "current"
          ? authorization
          : dict.howItWork.seo.metaogurl,
      description: dict.howItWork.seo.metaogdescription,
      images: [dict.howItWork.seo.metaogimage],
    },
  };
}

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryHowItWork(lang); // en
  //console.log("how it work", lang);
  return (
    <>
      <SmallPoster dict={dict.howItWork.poster} />
      <HowItWork dict={dict.howItWork.howItWork} />
      <AssetInvestment dict={dict.howItWork.assetInvestment} />
      <ProcessOfBuying dict={dict.howItWork.processOfBuying} />
      <TechnologiesFlow dict={dict.howItWork.technologiesFlow} lang={lang} />
      <CompanyLogo dict={dict.howItWork.companyLogo} lang={lang}/>
      <WhyItWorks dict={dict.howItWork.whyItWorks}  lang={lang}/>
      <ReadyToExplore dict={dict.howItWork.readyToExplore} />
    </>
  );
}
