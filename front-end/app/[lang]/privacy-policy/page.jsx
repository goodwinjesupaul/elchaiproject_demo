import { getDictionaryPrivacyPolicy } from "../dictionaries";
import PrivacyAndPolicy from "./components/PrivacyAndPolicy";
import { headers } from "next/headers";
export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryPrivacyPolicy(lang);
  const authorization = (await headers()).get("referer");
  return {
    title: dict.privacyPolicy.seo.title,
    description: dict.privacyPolicy.seo.metadescription,
    alternates: {
      canonical:
        dict.privacyPolicy.seo.linkcanonical === "current"
          ? authorization
          : dict.privacyPolicy.seo.linkcanonical,
    },
    openGraph: {
      title: dict.privacyPolicy.seo.metaogtitle,
      type: "website",
      url:
        dict.privacyPolicy.seo.metaogurl === "current" ? authorization : dict.privacyPolicy.seo.metaogurl,
      description: dict.privacyPolicy.seo.metaogdescription,
      images: [dict.privacyPolicy.seo.metaogimage],
    },
  };
}

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryPrivacyPolicy(lang); // en
  return (
    <>
      <PrivacyAndPolicy dict={dict.privacyPolicy} />
    </>
  );
}
