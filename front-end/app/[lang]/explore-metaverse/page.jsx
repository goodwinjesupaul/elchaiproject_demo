import AssetInvestment from "../components/AssetInvestment";
import { getDictionaryMetaversePage, getDictionaryMetaverses } from "../dictionaries";
import ExploreMetaverse from "./components/ExploreMetaverse";
import { headers } from "next/headers";
export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryMetaversePage(lang); 
  const authorization = (await headers()).get("referer");

  return {
    title: dict.exploreMetaverse.metaversePage.seo.title,
    description: dict.exploreMetaverse.metaversePage.seo.metadescription,
    alternates: {
      canonical:
        dict.exploreMetaverse.metaversePage.seo.linkcanonical === "current"
          ? authorization
          : dict.exploreMetaverse.metaversePage.seo.linkcanonical,
    },
    openGraph: {
      title: dict.exploreMetaverse.metaversePage.seo.metaogtitle,
      type: "website",
      url:
        dict.exploreMetaverse.metaversePage.seo.metaogurl === "current" ? authorization : dict.exploreMetaverse.metaversePage.seo.metaogurl,
      description: dict.exploreMetaverse.metaversePage.seo.metaogdescription,
      images: [dict.exploreMetaverse.metaversePage.seo.metaogimage],
    },
  };
}

export default async function Page({ params, searchParams }) {
  const { lang } = await params;
  const dict = await getDictionaryMetaversePage(lang);
  const { search, categories, chains, page } = await searchParams;
  let searchData = "";
  const paramsGet = new URLSearchParams();

  if (search?.length) {
    paramsGet.append('search', search);
  }
  if (categories?.length) {
    paramsGet.append('categories', categories);
  }
  if (chains?.length) {
    paramsGet.append('chains', chains);
  }
  if (page?.length) {
    paramsGet.append('page', page);
  }
  if (paramsGet.toString()) {
    searchData = `?${paramsGet.toString()}`;
  }
  const dictExploreMetaverse = await getDictionaryMetaverses(lang, searchData);
  return (
    <>
      <ExploreMetaverse dict={dict.exploreMetaverse.metaversePage} metaverseList={dictExploreMetaverse.metaverseList} pagination={dictExploreMetaverse.pagination} />
      <AssetInvestment dict={dict.exploreMetaverse.metaversePage.assetInvestment} />
    </>
  );
}
