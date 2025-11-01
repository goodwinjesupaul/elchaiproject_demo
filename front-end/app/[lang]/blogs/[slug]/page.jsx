import { getDictionaryBlogsDetail, getDictionaryBlogsPage } from "../../dictionaries";
import { headers } from "next/headers";
import BlogDetailsPage from "./components/BlogDetailsPage";
export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const dict = await getDictionaryBlogsDetail(lang, slug);
  const fullUrl = `https://${headers().get("host")}/${params.lang
    }/blog/${params.slug}`;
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

  const dict = await getDictionaryBlogsDetail(lang, slug);
  console.log(dict)
  return (
    slug && (
      <>
        <BlogDetailsPage dict={dict.blog} />
      </>
    )
  );
}
