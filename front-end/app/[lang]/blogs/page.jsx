import AssetInvestment from "../components/AssetInvestment";
import { getDictionaryBlogs, getDictionaryBlogsPage } from "../dictionaries";
import BlogPage from "./components/BlogPage";
import { headers } from "next/headers";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionaryBlogsPage(lang);
  const authorization = (await headers()).get("referer");
  return {
    title: dict.blogPage.seo.title,
    description: dict.blogPage.seo.metadescription,
    alternates: {
      canonical:
        dict.blogPage.seo.linkcanonical === "current"
          ? authorization
          : dict.blogPage.seo.linkcanonical,
    },
    openGraph: {
      title: dict.blogPage.seo.metaogtitle,
      type: "website",
      url:
        dict.blogPage.seo.metaogurl === "current" ? authorization : dict.blogPage.seo.metaogurl,
      description: dict.blogPage.seo.metaogdescription,
      images: [dict.blogPage.seo.metaogimage],
    },
  };
}

export default async function Page({ params, searchParams }) {
  const { lang } = await params;
  const dict = await getDictionaryBlogsPage(lang); // en
  const { category, tags } = await searchParams;
  let searchData = "";
  const paramsGet = new URLSearchParams();

  if (category?.length) {
    paramsGet.append('category', category);
  }
  if (tags?.length) {
    paramsGet.append('tags', tags);
  }

  if (paramsGet.toString()) {
    searchData = `?${paramsGet.toString()}`;
  }
  const dictBlogs = await getDictionaryBlogs(lang, searchData); // en
  return (
    <>
      <BlogPage dict={dict.blogPage} dictBlogs={dictBlogs} pagination={dictBlogs.pagination} />
      <AssetInvestment dict={dict.blogPage.assetInvestment} />
    </>
  );
}
