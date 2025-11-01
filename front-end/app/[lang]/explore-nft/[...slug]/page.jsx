

import { headers } from "next/headers";
import { getDictionaryExploreNftDetail, getNftDetailLive } from "../../dictionaries";
import ExploreNFTDetails from "./components/ExploreNFTDetails";
import NFTSection from "../../components/NFTSection";

export async function generateMetadata({ params, searchParams }) {
  const { lang, slug } = await params;
  const { live, chain } = await searchParams;
  const dict = live ? (await getNftDetailLive(lang, chain || 'ethereum', slug[0], slug[1])) : await getDictionaryExploreNftDetail(lang, slug);
  const h = await headers();
  const host = h.get('host');
  const authorization = `https://${host}/${lang}/explore-nft/${slug?.join?.('/') || ''}`;
  //console.log("url", authorization);
  return {
    title: (dict?.seo?.title) || (dict?.exploreNftDetail?.name) || 'NFT',
    description: (dict?.seo?.metadescription) || (dict?.exploreNftDetail?.name) || '',
    alternates: {
      canonical:
        (dict?.seo?.linkcanonical) === "current"
          ? authorization
          : (dict?.seo?.linkcanonical || authorization),
    },
    openGraph: {
      title: (dict?.seo?.metaogtitle) || (dict?.exploreNftDetail?.name) || 'NFT',
      type: "website",
      url: (dict?.seo?.metaogurl) === "current" ? authorization : (dict?.seo?.metaogurl || authorization),
      description: (dict?.seo?.metaogdescription) || (dict?.exploreNftDetail?.description) || '',
      images: [ (dict?.seo?.metaogimage) || (dict?.exploreNftDetail?.image_url) || '' ],
    },
  };

}
export default async function Page({ params, searchParams }) {
  const { lang, slug } = await params;
  const { live, chain } = await searchParams;
  const dict = live ? (await getNftDetailLive(lang, chain || 'ethereum', slug[0], slug[1])) : await getDictionaryExploreNftDetail(lang, slug);
  return (
    slug && (
      <>
        <ExploreNFTDetails dict={dict || { exploreNftDetail: {} }} />
        <NFTSection dict={(dict && dict.NFTSection) || {}} lang={lang}/>
      </>
    )
  );
}
