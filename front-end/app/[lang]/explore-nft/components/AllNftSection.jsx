"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const AllNftSection = ({ items = [] }) => {
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerView = 6;
  
  // Ensure items is an array and handle different data structures
  let processedItems = [];
  if (Array.isArray(items)) {
    processedItems = items;
  } else if (items && typeof items === 'object' && items.nftList && Array.isArray(items.nftList)) {
    processedItems = items.nftList;
  } else if (items && typeof items === 'object' && items.items && Array.isArray(items.items)) {
    processedItems = items.items;
  }
  
  // Get the top 18 items from the Reservoir API data
  const topItems = processedItems && processedItems.length > 0 ? processedItems.slice(0, 18) : [];
  const totalItems = topItems.length;

  useEffect(() => {
    if (totalItems === 0) return;
    
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % Math.max(totalItems - itemsPerView + 1, 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [totalItems]);

  const goToPrevious = () => {
    setStartIndex((prev) => 
      prev === 0 ? Math.max(totalItems - itemsPerView, 0) : prev - 1
    );
  };

  const goToNext = () => {
    setStartIndex((prev) => 
      prev >= totalItems - itemsPerView ? 0 : prev + 1
    );
  };

  if (totalItems === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-white/60 text-lg mb-4">No NFTs available</div>
        <div className="text-white/40 text-sm">Loading from Reservoir API...</div>
      </div>
    );
  }

  const visible = topItems.slice(startIndex, startIndex + itemsPerView);

  return (
    <div className="relative">
      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
        aria-label="Previous NFTs"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={goToNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
        aria-label="Next NFTs"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* NFT Cards Grid */}
      <div className="grid grid-cols-6 gap-4">
        {visible.map((item, index) => {
          const safeIndex = (startIndex + index) % Math.max(topItems.length, 1);
          const uniqueKey = `${item.id || item.contract || 'nft'}-${safeIndex}-${index}`;
          
          return (
            <a 
              key={uniqueKey} 
              href={`https://opensea.io/assets/${item.chain || 'ethereum'}/${item.contract}/${item.identifier}`}
              target="_blank" 
              rel="noopener noreferrer" 
              className="group"
            >
              <div className="bg-[#1f1f1f] rounded-2xl overflow-hidden hover:bg-[#2a2a2a] transition-all duration-300 hover:scale-105">
                {/* NFT Image - Full card height */}
                <div className="relative aspect-square w-full">
                  <Image
                    src={item.image || item.image_url || item.imageUrl || "https://i.seadn.io/gae/placeholder"}
                    alt={item.name || "NFT"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 16vw, 12vw"
                  />
                  
                  {/* Overlay for text at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3">
                    <h4 className="text-sm font-medium text-white mb-2 line-clamp-1">
                      {item.name || "Unnamed NFT"}
                    </h4>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-white/60">Floor</span>
                      <span className="text-white font-medium">
                        {item.floor ? `${item.floor} ETH` : '—'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default AllNftSection;


