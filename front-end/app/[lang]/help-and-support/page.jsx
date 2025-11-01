import { getDictionaryHelpAndSupport } from "../dictionaries";
import HelpSupportSection from "./components/HelpSupportSection";
import { headers } from "next/headers";
export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryHelpAndSupport(lang);
  const authorization = (await headers()).get("referer");
  return {
    title: dict.helpSupport.seo.title,
    description: dict.helpSupport.seo.metadescription,
    alternates: {
      canonical:
        dict.helpSupport.seo.linkcanonical === "current"
          ? authorization
          : dict.helpSupport.seo.linkcanonical,
    },
    openGraph: {
      title: dict.helpSupport.seo.metaogtitle,
      type: "website",
      url:
        dict.helpSupport.seo.metaogurl === "current" ? authorization : dict.helpSupport.seo.metaogurl,
      description: dict.helpSupport.seo.metaogdescription,
      images: [dict.helpSupport.seo.metaogimage],
    },
  };
}

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryHelpAndSupport(lang); // en
  return (
    <>
      <HelpSupportSection dict={dict.helpSupport} />
    </>
  );
}
