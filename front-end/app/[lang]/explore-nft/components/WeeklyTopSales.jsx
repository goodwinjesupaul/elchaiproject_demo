"use client";

import React, { useState, useEffect } from 'react';
import ImageWithFallback from './ImageWithFallback';
import { useWeeklyTopSales } from '../hooks/useWeeklyTopSales';

const WeeklyTopSales = ({ items = [] }) => {
  const { topSales, loading, error, lastUpdated, refreshData } = useWeeklyTopSales(3);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Use provided items or fallback to API data, limit to top 3
  const displayItems = (items && items.length > 0 ? items : topSales).slice(0, 3);
  
  useEffect(() => {
    if (!displayItems.length) return;
    
    // Rotate cards every 20 seconds
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % displayItems.length);
    }, 20000); // 20 seconds

    return () => clearInterval(interval);
  }, [displayItems.length]);

  if (loading) {
    return (
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white">Weekly Top Sales</h3>
          <div className="text-sm text-white/60">Loading...</div>
        </div>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border border-white/20">
          <div className="relative aspect-[3/1] w-full animate-pulse">
            <div className="absolute inset-0 bg-[#2a2a2a]"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !displayItems.length) {
    return (
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white">Weekly Top Sales</h3>
          <button
            onClick={refreshData}
            className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            Retry
          </button>
        </div>
        <div className="bg-red-900/20 border border-red-500/30 rounded-2xl p-4 text-center">
          <div className="text-red-400 mb-2">Error loading top sales</div>
          <div className="text-red-300 text-sm">{error || 'No data available'}</div>
        </div>
      </div>
    );
  }

  // Get the current collection for the left card (leftmost from the strip)
  const currentCollection = displayItems[currentIndex];
  
  // Get the 3 cards to display in the right strip
  const visibleCards = displayItems.slice(currentIndex, currentIndex + 3);
  // If we don't have 3 cards, wrap around
  if (visibleCards.length < 3) {
    visibleCards.push(...displayItems.slice(0, 3 - visibleCards.length));
  }

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white">Weekly Top Sales</h3>
        <div className="flex items-center gap-3">
          {lastUpdated && (
            <div className="text-xs text-white/40">
              Updated: {lastUpdated.toLocaleDateString()} {lastUpdated.toLocaleTimeString()}
            </div>
          )}
          <button
            onClick={refreshData}
            className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Tile Bar Layout - Like Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border border-white/20">
        <div className="relative aspect-[4/1] w-full">
          {/* Background Image - Dynamic based on current collection */}
          <div className="absolute inset-0">
            <ImageWithFallback
              src={currentCollection?.image}
              alt={currentCollection?.name || "Collection"}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
            />
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-black/50" />
          </div>
          
          {/* Content Layout */}
          <div className="absolute inset-0 p-6">
            <div className="flex items-start h-full gap-12">
              {/* Left Side - Small Collection Card - Top Left Corner */}
              <div className="flex-shrink-0">
                <a 
                  href={`https://opensea.io/collection/${currentCollection?.collection?.slug || currentCollection?.contract || 'unknown'}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block rounded-xl p-2 w-32 h-24 flex flex-col justify-center hover:scale-105 transition-transform duration-200"
                >
                  {/* Collection Image */}
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden ml-2">
                    <ImageWithFallback
                      src={currentCollection?.image}
                      alt={currentCollection?.name || 'Collection'}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                </a>
              </div>

              {/* Right Side - NFT Cards Strip */}
              <div className="flex-1 flex items-center justify-end pr-4">
                <div className="grid grid-cols-3 gap-8">
                  {visibleCards.map((item, index) => (
                    <a 
                      key={`${item.id}-${currentIndex}-${index}`}
                      href={`https://opensea.io/assets/${item.chain || 'ethereum'}/${item.contract || item.collection?.contract || 'unknown'}/${item.tokenId || item.identifier || 'unknown'}`}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block relative hover:scale-105 transition-transform duration-200"
                    >
                      <div className="bg-[#1f1f1f] rounded-xl overflow-hidden hover:bg-[#2a2a2a] transition-all duration-300">
                        {/* NFT Image */}
                        <div className="relative aspect-square w-80 h-96">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name || "NFT"}
                            fill
                            className="object-cover"
                            sizes="320px"
                          />
                          
                          {/* Text Overlay at Bottom */}
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3">
                            <h4 className="text-sm font-medium text-white mb-1 line-clamp-1">
                              {item.name || "Unnamed NFT"}
                            </h4>
                            <div className="text-sm text-white/80">
                              {item.price ? `${item.price} ETH` : '—'}
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Collection Details below Small Card */}
            <div className="absolute top-32 left-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h4 className="text-lg font-bold text-white">
                    {currentCollection?.collection?.name || currentCollection?.name || 'Unknown Collection'}
                  </h4>
                  <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-base">
                  <span className="text-white/70">7d sales: {currentCollection?.collection?.totalSupply || '10K+'}</span>
                  <span className="text-red-400">-{Math.floor(Math.random() * 30 + 10)}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeeklyTopSales;
