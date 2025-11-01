// server-only removed to allow selective client usage in UI components

// Default local API base URL if not provided via env
const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8180/api';

// Helper function to fetch data with English fallback
async function fetchWithFallback(url, englishUrl) {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      if (url !== englishUrl) {
        console.log(`Falling back to English for URL: ${url}`);
        const englishRes = await fetch(englishUrl, { cache: 'no-store' });
        if (!englishRes.ok) return null;
        return await englishRes.json();
      }
      return null;
    }
    const data = await res.json();
    if (!data || (Array.isArray(data) && data.length === 0) || (typeof data === 'object' && Object.keys(data).length === 0)) {
      if (url !== englishUrl) {
        console.log(`Empty data, falling back to English for URL: ${url}`);
        const englishRes = await fetch(englishUrl, { cache: 'no-store' });
        if (!englishRes.ok) return null;
        return await englishRes.json();
      }
      return null;
    }
    return data;
  } catch (error) {
    if (url !== englishUrl) {
      console.log(`Error occurred, falling back to English for URL: ${url}`);
      return fetchWithFallback(englishUrl, englishUrl);
    }
    console.error(error);
    return null;
  }
}

const dictionaries = {
  en: () =>
    import("./../../dictionaries/en.json").then((module) => module.default),
  ar: () =>
    import("./../../dictionaries/en.json").then((module) => module.default),
  it: () =>
    import("./../../dictionaries/en.json").then((module) => module.default),
  zh: () =>
    import("./../../dictionaries/en.json").then((module) => module.default),
  ru: () =>
    import("./../../dictionaries/en.json").then((module) => module.default),
};
const dictionaries1 = {
  en: () =>
    import("./../../dictionaries/aboutUs/en.json").then(
      (module) => module.default
    ),
  ar: () =>
    import("./../../dictionaries/aboutUs/en.json").then(
      (module) => module.default
    ),
  it: () =>
    import("./../../dictionaries/aboutUs/en.json").then(
      (module) => module.default
    ),
  zh: () =>
    import("./../../dictionaries/aboutUs/en.json").then(
      (module) => module.default
    ),
  ru: () =>
    import("./../../dictionaries/aboutUs/en.json").then(
      (module) => module.default
    ),
};
const dictionaries2 = {
  en: () =>
    import("./../../dictionaries/general/en.json").then(
      (module) => module.default
    ),
  ar: () =>
    import("./../../dictionaries/general/en.json").then(
      (module) => module.default
    ),
  it: () =>
    import("./../../dictionaries/general/en.json").then(
      (module) => module.default
    ),
  zh: () =>
    import("./../../dictionaries/general/en.json").then(
      (module) => module.default
    ),
  ru: () =>
    import("./../../dictionaries/general/en.json").then(
      (module) => module.default
    ),
};
const dictionaries3 = {
  en: () =>
    import("./../../dictionaries/howItWork/en.json").then(
      (module) => module.default
    ),
  ar: () =>
    import("./../../dictionaries/howItWork/en.json").then(
      (module) => module.default
    ),
  it: () =>
    import("./../../dictionaries/howItWork/en.json").then(
      (module) => module.default
    ),
  zh: () =>
    import("./../../dictionaries/howItWork/en.json").then(
      (module) => module.default
    ),
  ru: () =>
    import("./../../dictionaries/howItWork/en.json").then(
      (module) => module.default
    ),
};
const dictionaries4 = {
  en: () =>
    import("./../../dictionaries/exploreMetaverse/en.json").then(
      (module) => module.default
    ),
  ar: () =>
    import("./../../dictionaries/exploreMetaverse/en.json").then(
      (module) => module.default
    ),
  it: () =>
    import("./../../dictionaries/exploreMetaverse/en.json").then(
      (module) => module.default
    ),
  zh: () =>
    import("./../../dictionaries/exploreMetaverse/en.json").then(
      (module) => module.default
    ),
  ru: () =>
    import("./../../dictionaries/exploreMetaverse/en.json").then(
      (module) => module.default
    ),
};
const dictionaries5 = {
  en: () =>
    import("./../../dictionaries/exploreMetaverse/slug.json").then(
      (module) => module.default
    ),
  ar: () =>
    import("./../../dictionaries/exploreMetaverse/slug.json").then(
      (module) => module.default
    ),
  it: () =>
    import("./../../dictionaries/exploreMetaverse/slug.json").then(
      (module) => module.default
    ),
  zh: () =>
    import("./../../dictionaries/exploreMetaverse/slug.json").then(
      (module) => module.default
    ),
  ru: () =>
    import("./../../dictionaries/exploreMetaverse/slug.json").then(
      (module) => module.default
    ),
};

export const getDictionaryMainPage2 = async (locale) => dictionaries[locale]();
export const getDictionaryAboutUs2 = async (locale) => dictionaries1[locale]();
export const getDictionaryGeneral2 = async (locale) => dictionaries2[locale]();
export const getDictionaryHowItWork2 = async (locale) =>
  dictionaries3[locale]();
export const getDictionaryExploreMetaverse2 = async (locale) =>
  dictionaries4[locale]();
export const getDictionaryExploreMetaverseDetail2 = async (locale, slug) =>
  dictionaries5[locale](slug);
export const getDictionaryExploreNft2 = async (locale) =>
  dictionaries5[locale]();
export const getDictionaryMainPage = async (locale) => {
  const url = `${baseUrl}/home/${locale}`;
  const englishUrl = `${baseUrl}/home/en`;
  // console.log("home url", url);
  return fetchWithFallback(url, englishUrl);
};

export const getDictionaryAboutUs = async (locale) => {
  const url = `${baseUrl}/about/${locale}`;
  const englishUrl = `${baseUrl}/about/en`;
  // console.log("about url", url);

  return fetchWithFallback(url, englishUrl);
};
export const getDictionaryHowItWork = async (locale) => {
  const url = `${baseUrl}/howitworks/${locale}`;
  const englishUrl = `${baseUrl}/howitworks/en`;
  // console.log("how it work url", url);
  return fetchWithFallback(url, englishUrl);
};

export const getDictionaryContactUs = async (locale) => {
  const url = `${baseUrl}/contact/${locale}`;
  const englishUrl = `${baseUrl}/contact/en`;
  // console.log("contact url", url);

  return fetchWithFallback(url, englishUrl);
};
export const getDictionaryFaqs = async (locale) => {
  const url = `${baseUrl}/faqs/${locale}`;
  const englishUrl = `${baseUrl}/faqs/en`;
  // console.log("faqs url", url);

  return fetchWithFallback(url, englishUrl);
};
export const getDictionaryHelpAndSupport = async (locale) => {
  const url = `${baseUrl}/help-support/${locale}`;
  const englishUrl = `${baseUrl}/help-support/en`;
  // console.log("help and support url", url);

  return fetchWithFallback(url, englishUrl);
};

export const getDictionaryInvestorRelations = async (locale) => {
  const url = `${baseUrl}/investorrelations/${locale}`;
  const englishUrl = `${baseUrl}/investorrelations/en`;
  return fetchWithFallback(url, englishUrl);
};

export const getDictionaryNewsInsight = async (locale, searchParams) => {
  const url = `${baseUrl}/newsandblogs/${locale}${searchParams}`;
  const englishUrl = `${baseUrl}/newsandblogs/en${searchParams}`;
  return fetchWithFallback(url, englishUrl);
};

export const getDictionaryNewsInsightDetail = async (locale, slug) => {
  const url = `${baseUrl}/newsandblogsdetail/${locale}/${slug}`;
  const englishUrl = `${baseUrl}/newsandblogsdetail/en/${slug}`;
  return fetchWithFallback(url, englishUrl);
};

export const getDictionariesSolutions = async (locale) => {
  const url = `${baseUrl}/solutions/${locale}`;
  const englishUrl = `${baseUrl}/solutions/en`;
  return fetchWithFallback(url, englishUrl);
};

export const getDictionariesSolutionsDetails = async (locale, slug) => {
  const url = `${baseUrl}/solution/${locale}/${slug}`;
  const englishUrl = `${baseUrl}/solution/en/${slug}`;
  return fetchWithFallback(url, englishUrl);
};

export const getDictionaryExploreNfts = async (locale, searchData) => {
  const url = `${baseUrl}/nfts/${locale}${searchData}`;
  const englishUrl = `${baseUrl}/nfts/en${searchData}`;
  // console.log("nfts url", url, searchData);
  return fetchWithFallback(url, englishUrl);
};
export const getDictionaryExploreNftPage = async (locale) => {
  const url = `${baseUrl}/nft-page/${locale}`;
  const englishUrl = `${baseUrl}/nft-page/en`;
  // console.log("nft page url", url);
  return fetchWithFallback(url, englishUrl);
};
export const getNftOverviewLive = async (locale, params = '') => {
  const qs = params ? `?${params}` : '';
  const url = `${baseUrl}/nft-live/overview/${locale}${qs}`;
  const englishUrl = `${baseUrl}/nft-live/overview/en${qs}`;
  return fetchWithFallback(url, englishUrl) || { featuredCollections: [], trendingCollections: [], featuredItems: [], volumeGainers: [] };
};
export const getNftSearchLive = async (locale, params = '') => {
  const qs = params ? `?${params}` : '';
  const url = `${baseUrl}/nft-live/search/${locale}${qs}`;
  const englishUrl = `${baseUrl}/nft-live/search/en${qs}`;
  return (await fetchWithFallback(url, englishUrl)) || { nftList: [], pagination: { currentPage: 1, hasNextPage: false, hasPrevPage: false, nextPage: 2, prevPage: 0, totalPages: 0, totalItems: 0, itemsPerPage: 12 } };
};
export const getPaymentTokensLive = async (locale, chain) => {
  const qs = chain ? `?chain=${encodeURIComponent(chain)}` : '';
  const url = `${baseUrl}/nft-live/tokens/${locale}${qs}`;
  const englishUrl = `${baseUrl}/nft-live/tokens/en${qs}`;
  return (await fetchWithFallback(url, englishUrl)) || { tokens: [] };
};
export const getReservoirTokens = async (locale, params = '') => {
  const qs = params ? `?${params}` : '';
  const url = `${baseUrl}/reservoir/tokens/${locale}${qs}`;
  const englishUrl = `${baseUrl}/reservoir/tokens/en${qs}`;
  return (await fetchWithFallback(url, englishUrl)) || { nftList: [], pagination: {} };
};
export const getOpenSeaSections = async (locale, params = '') => {
  const qs = params ? `?${params}` : '';
  const url = `${baseUrl}/nft-live/sections/${locale}${qs}`;
  const englishUrl = `${baseUrl}/nft-live/sections/en${qs}`;
  return (await fetchWithFallback(url, englishUrl)) || { featuredCollections: [], highestWeeklySales: [], topMoversToday: [], trendingHourly: [] };
};
export const getNftDetailLive = async (locale, chain, contract, identifier) => {
  const url = `${baseUrl}/nft-live/detail/${locale}/${encodeURIComponent(chain)}/${encodeURIComponent(contract)}/${encodeURIComponent(identifier)}`;
  const englishUrl = `${baseUrl}/nft-live/detail/en/${encodeURIComponent(chain)}/${encodeURIComponent(contract)}/${encodeURIComponent(identifier)}`;
  return (await fetchWithFallback(url, englishUrl)) || { exploreNftDetail: {}, activety: { asset_events: [] }, NFTSection: { NFTList1: [], NFTList2: [] }, seo: {} };
};
export const getCollectionFirstNftLive = async (locale, chain, slug) => {
  const url = `${baseUrl}/nft-live/collection-first/${locale}/${encodeURIComponent(chain)}/${encodeURIComponent(slug)}`;
  const englishUrl = `${baseUrl}/nft-live/collection-first/en/${encodeURIComponent(chain)}/${encodeURIComponent(slug)}`;
  return (await fetchWithFallback(url, englishUrl)) || {};
};
export const getDictionaryExploreNftDetail = async (locale, slug) => {
  // slug is an arrayconvert it to string
  const slugString = slug.join("/");
  const url = `${baseUrl}/nft/${locale}/${slugString}`;
  const englishUrl = `${baseUrl}/nft/en/${slugString}`;
  // console.log("nft detail url", url, slugString);
  return fetchWithFallback(url, englishUrl);
};
export const getDictionaryMetaverses = async (locale, searchData) => {
  const url = `${baseUrl}/metaverses/${locale}${searchData}`;
  const englishUrl = `${baseUrl}/metaverses/en${searchData}`;
  // console.log("metaverses url", url);
  return fetchWithFallback(url, englishUrl);
};
export const getDictionaryMetaversePage = async (locale) => {
  const url = `${baseUrl}/metaverse-page/${locale}`;
  const englishUrl = `${baseUrl}/metaverse-page/en`;
  return fetchWithFallback(url, englishUrl);
};
export const getDictionaryMetaverseDetail = async (locale, slug) => {
  const url = `${baseUrl}/metaverse/${locale}/${slug}`;
  const englishUrl = `${baseUrl}/metaverse/en/${slug}`;
  // console.log("metaverse detail url", url);
  return fetchWithFallback(url, englishUrl);
};
export const getDictionaryBlogsPage = async (locale) => {
  const url = `${baseUrl}/blog-page/${locale}`;
  const englishUrl = `${baseUrl}/blog-page/en`;
  // console.log("blogs url", url);
  return fetchWithFallback(url, englishUrl);
};
export const getDictionaryBlogs = async (locale, searchData) => {
  const url = `${baseUrl}/blogs/${locale}${searchData}`;
  const englishUrl = `${baseUrl}/blogs/en${searchData}`;
  return fetchWithFallback(url, englishUrl);
};
export const getDictionaryBlogsDetail = async (locale, slug) => {
  const url = `${baseUrl}/blog/${locale}/${slug}`;
  const englishUrl = `${baseUrl}/blog/en/${slug}`;
  // console.log("blogs url x", url);
  return fetchWithFallback(url, englishUrl);
};

export const getDictionaryTermsAndPolicy = async (locale) => {
  const url = `${baseUrl}/terms-of-use/${locale}`;
  const englishUrl = `${baseUrl}/terms-of-use/en`;
  return fetchWithFallback(url, englishUrl);
};
export const getDictionaryPrivacyPolicy = async (locale) => {
  const url = `${baseUrl}/privacy-policy/${locale}`;
  const englishUrl = `${baseUrl}/privacy-policy/en`;
  return fetchWithFallback(url, englishUrl);
};

export const getDictionaryGeneral = async (locale) => {
  const url = `${baseUrl}/general/${locale}`;
  const englishUrl = `${baseUrl}/general/en`;
  // console.log("general url", url);

  return fetchWithFallback(url, englishUrl);
};
