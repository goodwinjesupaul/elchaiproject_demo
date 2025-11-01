import { getDictionaryContactUs } from "../dictionaries";
import SmallPoster from "../components/SmallPoster";
import ContactForm from "./components/ContactForm";
import ContactInfo from "./components/ContactInfo";
import AssetInvestment from "../components/AssetInvestment";
import { headers } from "next/headers";
export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryContactUs(lang);
  const authorization = (await headers()).get("referer");
  return {
    title: dict.contactUs.seo.title,
    description: dict.contactUs.seo.metadescription,
    alternates: {
      canonical:
        dict.contactUs.seo.linkcanonical === "current"
          ? authorization
          : dict.contactUs.seo.linkcanonical,
    },
    openGraph: {
      title: dict.contactUs.seo.metaogtitle,
      type: "website",
      url:
        dict.contactUs.seo.metaogurl === "current" ? authorization : dict.contactUs.seo.metaogurl,
      description: dict.contactUs.seo.metaogdescription,
      images: [dict.contactUs.seo.metaogimage],
    },
  };
}

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryContactUs(lang); // en
  return (
    <>
      <SmallPoster dict={dict.contactUs.poster} />
      <ContactForm dict={dict.contactUs.form} subjectListData={dict.contactUs.subjectListData} lang={lang}/>
      <ContactInfo dict={dict.contactUs.info} />
      <AssetInvestment dict={dict.contactUs.assetInvestment} />
    </>
  );
}
