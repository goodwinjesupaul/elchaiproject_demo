import { getDictionaryTermsAndPolicy } from "../dictionaries";
import TermAndConditions from "./components/TermAndConditions";
import { headers } from "next/headers";
export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryTermsAndPolicy(lang);
  const authorization = (await headers()).get("referer");
    return {
    title: dict.termsOfUse.seo.title,
    description: dict.termsOfUse.seo.metadescription,
    alternates: {
      canonical:
        dict.termsOfUse.seo.linkcanonical === "current"
          ? authorization
          : dict.termsOfUse.seo.linkcanonical,
    },
    openGraph: {
      title: dict.termsOfUse.seo.metaogtitle,
      type: "website",
      url:
        dict.termsOfUse.seo.metaogurl === "current" ? authorization : dict.termsOfUse.seo.metaogurl,
      description: dict.termsOfUse.seo.metaogdescription,
      images: [dict.termsOfUse.seo.metaogimage],
    },
  };
}

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryTermsAndPolicy(lang); // en
  return (
    <>
      <TermAndConditions dict={dict.termsOfUse} />
    </>
  );
}
