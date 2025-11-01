import FeaturedCollections from "./components/FeaturedCollections";
import TrendingCollections from "./components/TrendingCollections";
import FeaturedItems from "./components/FeaturedItems";
import HighestVolumeGainers from "./components/HighestVolumeGainers";
import AllNftSection from "./components/AllNftSection";
import TopFilters from "./components/TopFilters";
import SideToggleBar from "./components/SideToggleBar";
import HeaderSpacer from "../components/HeaderSpacer";
import TrendingCollectionsHero from "./components/TrendingCollectionsHero";
import { getDictionaryExploreNftPage, getNftSearchLive, getNftOverviewLive, getOpenSeaSections } from "../dictionaries";
import Link from "next/link";
import ExploreNftClient from "./components/ExploreNftClient";

// Server component for data fetching
export default async function Page({ params }) {
  const { lang } = await params;

  // Fetch data using server-side functions
  const [dict, nftList, nftOverview, sections] = await Promise.all([
    getDictionaryExploreNftPage(lang),
    getNftSearchLive(lang),
    getNftOverviewLive(lang),
    getOpenSeaSections(lang, "all")
  ]);

  // Debug: Log the data to see what's happening
  console.log("Debug - API Responses:");
  console.log("nftList:", nftList);
  console.log("sections:", sections);
  console.log("dict:", dict);

  // Extract the actual NFT list from the API response
  // The API returns {nftList: Array, pagination: {...}}
  const actualNftList = nftList?.nftList || nftList || [];

  // Fallback mock data for nftList if API fails
  const mockNftList = [
    {
      contract: "0x1234567890abcdef",
      identifier: "1234",
      name: "Mock NFT #1",
      image: "https://i.seadn.io/gae/placeholder",
      floor: "0.5",
      chain: "ethereum"
    },
    {
      contract: "0x1234567890abcdef",
      identifier: "1235",
      name: "Mock NFT #2",
      image: "https://i.seadn.io/gae/placeholder",
      floor: "1.2",
      chain: "ethereum"
    },
    {
      contract: "0x1234567890abcdef",
      identifier: "1236",
      name: "Mock NFT #3",
      image: "https://i.seadn.io/gae/placeholder",
      floor: "0.8",
      chain: "ethereum"
    },
    {
      contract: "0x1234567890abcdef",
      identifier: "1237",
      name: "Mock NFT #4",
      image: "https://i.seadn.io/gae/placeholder",
      floor: "2.1",
      chain: "ethereum"
    },
    {
      contract: "0x1234567890abcdef",
      identifier: "1238",
      name: "Mock NFT #5",
      image: "https://i.seadn.io/gae/placeholder",
      floor: "0.3",
      chain: "ethereum"
    },
    {
      contract: "0x1234567890abcdef",
      identifier: "1239",
      name: "Mock NFT #6",
      image: "https://i.seadn.io/gae/placeholder",
      floor: "1.5",
      chain: "ethereum"
    }
  ];

  // Use actual API data if available, otherwise fallback to mock data
  const finalNftList = actualNftList && actualNftList.length > 0 ? actualNftList : mockNftList;

  // Fallback dictionary structure for TopFilters
  const fallbackDict = {
    searchPlaceholder: "Search by collection or NFT name",
    nftCategories: {
      title: "NFT Categories",
      categories: []
    },
    nftChains: {
      title: "Blockchain Networks",
      chains: []
    }
  };

  // Merge API dict with fallback to ensure all required properties exist
  const mergedDict = { ...fallbackDict, ...dict };

  return (
    <ExploreNftClient 
      dict={mergedDict}
      nftList={finalNftList}
      nftOverview={nftOverview}
      sections={sections}
      lang={lang}
    />
  );
}
