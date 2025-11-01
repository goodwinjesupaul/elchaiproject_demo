import AssetInvestment from "../components/AssetInvestment";
import { getDictionaryFaqs } from "../dictionaries";
import FAQSection from "./components/FAQSection";
import { headers } from "next/headers";
export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryFaqs(lang);
  const authorization = (await headers()).get("referer");
  return {
    title: dict.faqs.seo.title,
    description: dict.faqs.seo.metadescription,
    alternates: {
      canonical:
        dict.faqs.seo.linkcanonical === "current"
          ? authorization
          : dict.faqs.seo.linkcanonical,
    },
    openGraph: {
      title: dict.faqs.seo.metaogtitle,
      type: "website",
      url:
        dict.faqs.seo.metaogurl === "current" ? authorization : dict.faqs.seo.metaogurl,
      description: dict.faqs.seo.metaogdescription,
      images: [dict.faqs.seo.metaogimage],
    },
  };
}

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryFaqs(lang); // en
  return (
    <>
      <FAQSection dict={dict.faqs} />
      <AssetInvestment dict={dict.faqs.assetInvestment} />
    </>
  );
}
