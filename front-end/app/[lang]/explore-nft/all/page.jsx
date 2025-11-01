import NFTCard from "../components/NFTCard";
import { getReservoirTokens } from "../../dictionaries";
import TopFilters from "../components/TopFilters";
import LoadMoreAllNFT from "../components/LoadMoreAllNFT";

export const dynamic = 'force-dynamic';

export default async function Page({ params, searchParams }){
  const { lang } = await params;
  const { chains = 'ethereum', search = '', categories = '', subcategories = '', page = '1' } = await searchParams;
  const qs = new URLSearchParams({ chains, search, categories, subcategories, page, limit: '20' }).toString();
  const data = await getReservoirTokens(lang, qs) || { nftList: [], pagination: { currentPage: 1 } };
  const list = data.nftList || [];
  const p = data.pagination || { currentPage: 1, nextPage: 2, continuation: '' };
  return (
    <div className="bg-black/90 pt-32 pb-12 max-w-7xl mx-auto px-4">
      <h1 className="text-white text-2xl font-semibold mb-6">All NFT</h1>
      {/* Filters specific to All NFT */}
      {/* @ts-expect-error Async Server Component children */}
      <TopFilters dict={{ searchPlaceholder: 'Search NFT', nftCategories: { title: 'Categories' }, nftChains: { title: 'Chains' } }} basePath={`/${lang}/explore-nft/all`} />
      <LoadMoreAllNFT lang={lang} chains={chains} search={search} categories={categories} subcategories={subcategories} continuation={p.continuation || ''} initialItems={list} />
    </div>
  );
}


