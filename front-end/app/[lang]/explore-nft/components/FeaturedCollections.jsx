"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SectionTitle from "./SectionTitle";

const FeaturedCollections = ({ items = [] }) => {
  const pathname = usePathname();
  const lang = (pathname.split('/')[1]) || 'en';
  const fmt = (v)=> (v || v===0) ? `${v} ETH` : '-';
  // Rolling horizontal strip similar to All NFT: window of 6, step by 1
  const windowSize = 6;
  const [startIndex, setStartIndex] = React.useState(0);
  
  React.useEffect(() => {
    if (!items.length) return;
    const id = setInterval(() => setStartIndex((i) => (i + 1) % items.length), 4500);
    return () => clearInterval(id);
  }, [items.length]);
  
  const visible = items.length <= windowSize
    ? items
    : Array.from({ length: windowSize }, (_, i) => items[(startIndex + i) % items.length]);

  return (
    <div className="mb-12">
      <SectionTitle>Featured Collections</SectionTitle>
      <div className="relative">
        <div className="grid grid-cols-6 gap-4">
          {visible.map((c, i) => {
            // Ensure we have a valid, unique key that never results in NaN
            const safeIndex = (startIndex + i) % Math.max(items.length, 1);
            const uniqueKey = `${c.slug || 'collection'}-${safeIndex}-${i}`;
            
            return (
              <a 
                key={uniqueKey}
                href={c.link || `https://opensea.io/collection/${c.slug || ''}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group"
              >
                <div className="bg-[#1f1f1f] rounded-2xl overflow-hidden hover:bg-[#2a2a2a] transition-all duration-300 hover:scale-105">
                  {/* Collection Image - Full card height */}
                  <div className="relative aspect-square w-full">
                    <Image
                      src={c.image || "https://i.seadn.io/gae/placeholder"}
                      alt={c.name || "Collection"}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 16vw, 12vw"
                    />
                    
                    {/* Overlay for text at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3">
                      <h4 className="text-sm font-medium text-white mb-2 line-clamp-1">
                        {c.name || "Unnamed Collection"}
                      </h4>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-white/60">Floor</span>
                        <span className="text-white font-medium">
                          {Number(c.floor) > 0 ? `${c.floor} ETH` : '—'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
        {items.length > windowSize && (
          <>
            <button
              type="button"
              aria-label="Previous"
              onClick={() => setStartIndex((i) => (i - 1 + items.length) % items.length)}
              className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 bg-[#262626] text-white/90 hover:text-white rounded-full w-8 h-8 flex items-center justify-center"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => setStartIndex((i) => (i + 1) % items.length)}
              className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 bg-[#262626] text-white/90 hover:text-white rounded-full w-8 h-8 flex items-center justify-center"
            >
              ›
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default FeaturedCollections;


