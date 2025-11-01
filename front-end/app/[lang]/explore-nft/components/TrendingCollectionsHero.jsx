"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

export default function TrendingCollectionsHero({ items = [], onColorChange }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dominantColor, setDominantColor] = useState(null);
  const [isClient, setIsClient] = useState(false);

  // Early return if no items
  if (items.length === 0) return null;

  const currentItem = items[currentIndex];

  // Set client flag on mount
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Safe color extraction function
  const extractDominantColor = useCallback((imageUrl) => {
    // Only run on client side
    if (typeof window === 'undefined') return null;
    if (!imageUrl) return null;
    
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          
          if (!ctx) return;
          
          canvas.width = img.width;
          canvas.height = img.height;
          ctx.drawImage(img, 0, 0);
          
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imageData.data;
          
          let r = 0, g = 0, b = 0, count = 0;
          
          // Sample pixels for performance (every 10th pixel)
          for (let i = 0; i < data.length; i += 40) {
            r += data[i];
            g += data[i + 1];
            b += data[i + 2];
            count++;
          }
          
          if (count > 0) {
            r = Math.floor(r / count);
            g = Math.floor(g / count);
            b = Math.floor(b / count);
            
            // Make it darker and more muted
            const darkR = Math.floor(r * 0.3);
            const darkG = Math.floor(g * 0.3);
            const darkB = Math.floor(b * 0.3);
            
            const color = `rgb(${darkR}, ${darkG}, ${darkB})`;
            setDominantColor(color);
            
            // Notify parent component
            if (onColorChange && typeof onColorChange === 'function') {
              onColorChange(color);
            }
          }
        } catch (error) {
          console.warn('Color extraction failed:', error);
        }
      };
      
      img.onerror = () => {
        console.warn('Image failed to load for color extraction');
      };
      
      img.src = imageUrl;
    } catch (error) {
      console.warn('Color extraction setup failed:', error);
    }
  }, [onColorChange]);

  useEffect(() => {
    if (items.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [items.length]);

  // Extract color when current item changes - only on client side
  useEffect(() => {
    if (!isClient) return;
    if (currentItem?.image) {
      extractDominantColor(currentItem.image);
    }
  }, [currentItem?.image, extractDominantColor, isClient]);

  // Construct the correct OpenSea URL
  const getOpenSeaUrl = (item) => {
    // Priority 1: Use collection slug if available
    if (item.collection?.slug) {
      return `https://opensea.io/collection/${item.collection.slug}`;
    }
    
    // Priority 2: Use collection name converted to slug format
    if (item.collection?.name) {
      const slug = item.collection.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      return `https://opensea.io/collection/${slug}`;
    }
    
    // Priority 3: Use contract address if available
    if (item.contract) {
      return `https://opensea.io/collection/${item.contract}`;
    }
    
    // Priority 4: Use collection contract if available
    if (item.collection?.contract) {
      return `https://opensea.io/collection/${item.collection.contract}`;
    }
    
    // Fallback: Use item name as slug
    if (item.name) {
      const slug = item.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      return `https://opensea.io/collection/${slug}`;
    }
    
    // Final fallback
    return 'https://opensea.io/collections';
  };

  const openSeaUrl = getOpenSeaUrl(currentItem);

  return (
    <div className="mb-6">
      <a 
        href={openSeaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block hover:scale-[1.02] transition-transform duration-300"
      >
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border border-white/20">
          <div className="relative aspect-[4/1] w-full">
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={currentItem.image}
                alt={currentItem.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
              />
              {/* Dark overlay for better text readability */}
              <div className="absolute inset-0 bg-black/50" />
            </div>
            
            {/* Collection Details - Bottom of Card */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/70 to-transparent">
              <div className="flex items-end justify-between">
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                    {currentItem.name}
                  </h3>
                  <div className="flex items-center gap-8 text-white/90">
                    <div>
                      <span className="text-xs text-white/60 uppercase tracking-wider">Floor</span>
                      <div className="text-base font-semibold">
                        {currentItem.floor ? `${currentItem.floor} ETH` : '-'}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs text-white/60 uppercase tracking-wider">7d Volume</span>
                      <div className="text-base font-semibold">
                        {currentItem.sevenDayVolume ? `${currentItem.sevenDayVolume} ETH` : '-'}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs text-white/60 uppercase tracking-wider">Items</span>
                      <div className="text-base font-semibold">
                        {currentItem.totalSupply || '10K+'}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs text-white/60 uppercase tracking-wider">Listed</span>
                      <div className="text-base font-semibold">
                        {currentItem.listedCount || '2.5K'}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs text-white/60 uppercase tracking-wider">7d Change</span>
                      <div className={`text-base font-semibold ${(currentItem.sevenDayChange || 0) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {(currentItem.sevenDayChange || 0) >= 0 ? '+' : ''}{(currentItem.sevenDayChange || 0).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Navigation Indicator */}
                <div className="flex items-center gap-2 ml-6">
                  {items.map((_, index) => (
                    <button
                      key={index}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setCurrentIndex(index);
                      }}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentIndex ? 'bg-white scale-125' : 'bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}
