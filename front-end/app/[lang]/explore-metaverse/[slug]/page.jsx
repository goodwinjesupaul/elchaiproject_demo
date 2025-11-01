import { getDictionaryMetaverseDetail } from "../../dictionaries";
import { headers } from "next/headers";
import Poster from "./components/Poster";
import Journey from "./components/Journey";
import GlipsIntoJourney from "./components/GlipsIntoJourney";
import Video from "./components/Video";
import ExperienceFuture from "./components/ExperienceFuture";
import Investors from "./components/Investors";
export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const dict = await getDictionaryMetaverseDetail(lang, slug);
  const fullUrl = `https://${headers().get("host")}/${params.lang
    }/metaverse/${params.slug}`;
  const authorization = fullUrl;
  //console.log("url", authorization);
  return {
    title: dict.seo.title,
    description: dict.seo.metadescription,
    alternates: {
      canonical:
        dict.seo.linkcanonical === "current"
          ? authorization
          : dict.seo.linkcanonical,
    },
    openGraph: {
      title: dict.seo.metaogtitle,
      type: "website",
      url:
        dict.seo.metaogurl === "current" ? authorization : dict.seo.metaogurl,
      description: dict.seo.metaogdescription,
      images: [dict.seo.metaogimage],
    },
  };
}
export default async function Page({ params }) {
  const { lang, slug } = await params;

  const dict = await getDictionaryMetaverseDetail(lang, slug);
  return (
    slug && (
      <div className="w-full h-full bg-[#020510]">
        <div className="bg-[url(/en/metaverseBG.svg)] bg-cover bg-top bg-no-repeat h-full w-full">
          <Poster dict={dict.exploreMetaverseDetail.posters} />
          <Journey dict={dict.exploreMetaverseDetail.journey} />
          <GlipsIntoJourney dict={dict.exploreMetaverseDetail.glimpseIntoJourney} />
          <Video dict={dict.exploreMetaverseDetail.video} />
          <Investors dict={dict.exploreMetaverseDetail.investors} />
          <ExperienceFuture dict={dict.exploreMetaverseDetail.experienceFuture} lang={lang} />
        </div>
      </div>
    )
  );
}
