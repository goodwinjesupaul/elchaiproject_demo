"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import AllNftSection from './AllNftSection';
import FeaturedCollections from './FeaturedCollections';
import TrendingCollections from './TrendingCollections';
import FeaturedItems from './FeaturedItems';
import WeeklyTopSales from './WeeklyTopSales';
import TodaysTopMovers from './TodaysTopMovers';
import HeaderSpacer from "../../components/HeaderSpacer";
import TrendingCollectionsHero from "./TrendingCollectionsHero";
import TopFilters from "./TopFilters";
import SideToggleBar from "./SideToggleBar";

const ExploreNftClient = ({ dict, nftList, nftOverview, sections, lang }) => {
  const [heroBackgroundColor, setHeroBackgroundColor] = useState('rgb(26, 26, 26)'); // Default dark color

  const handleHeroColorChange = (color) => {
    if (color && typeof color === 'string') {
      setHeroBackgroundColor(color);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <HeaderSpacer />
      <SideToggleBar />
      
      {/* Main Content */}
      <div className="ml-16 md:ml-20 bg-black">
        {/* OpenSea Section with Dynamic Background */}
        <div 
          id="opensea-section" 
          className="relative rounded-r-2xl pb-8"
          style={{
            backgroundColor: heroBackgroundColor,
            transition: 'background-color 1s ease-in-out'
          }}
        >
          {/* Background Overlay for Better Readability */}
          <div className="absolute inset-0 bg-black/20 pointer-events-none rounded-r-2xl" />
          
          <div className="relative z-10">
            {/* Top Filters */}
            <div className="relative">
              <TopFilters dict={dict} />
            </div>

            {/* Trending Collections Hero - Large Tiles */}
            <div className="mx-4 px-4">
              <TrendingCollectionsHero 
                items={sections?.trendingHourly?.length ? sections.trendingHourly : (sections?.highestWeeklySales || [])} 
                onColorChange={handleHeroColorChange}
              />
            </div>

            {/* NFT - ALL NFT Strip */}
            <div className="mx-4 px-4 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">EXPLORE NFT</h3>
                <Link href={`/${lang}/explore-nft/all`} className="text-sm text-white/60 hover:text-white transition-colors">
                  View All →
                </Link>
              </div>
              <AllNftSection items={nftList || []} />
            </div>

            {/* Featured Collections */}
            <div className="mx-4 px-4 mb-8">
              <FeaturedCollections 
                items={sections?.featuredCollections?.length ? sections.featuredCollections : (sections?.highestWeeklySales || [])} 
              />
            </div>

            {/* Trending Collections (24h) */}
            <div className="mx-4 px-4 mb-8">
              <TrendingCollections 
                items={sections?.trendingHourly?.length ? sections.trendingHourly : (sections?.topMoversToday || sections?.highestWeeklySales || [])} 
              />
            </div>

            {/* Featured Items */}
            <div className="mx-4 px-4 mb-8">
              <FeaturedItems items={nftList} />
            </div>

            {/* Highest Volume Gainers */}
            <div className="mx-4 px-4 mb-8">
              <WeeklyTopSales items={sections?.highestWeeklySales || []} />
            </div>

            {/* Today's Top Movers */}
            <div className="mx-4 px-4 mb-16">
              <TodaysTopMovers items={sections?.topMoversToday || sections?.highestWeeklySales || []} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExploreNftClient;
