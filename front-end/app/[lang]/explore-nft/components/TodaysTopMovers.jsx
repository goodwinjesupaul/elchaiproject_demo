"use client";
import React from "react";
import ImageWithFallback from "./ImageWithFallback";
import { usePathname } from "next/navigation";
import SectionTitle from "./SectionTitle";

const TodaysTopMovers = ({ items = [] }) => {
  const pathname = usePathname();
  const lang = (pathname.split('/')[1]) || 'en';
  
  // Use local NFT data if API data is empty
  const localNftData = [
    {
      id: 'local-mover-1',
      name: 'Bored Ape #5678',
      contract: '0xbc4ca0eda7647a8ab7c2061c2e118a18a936f13d',
      identifier: '5678',
      image: 'https://i.seadn.io/gae/Ju9CkWtV-1Okvf45wo8UctR-M9He2PjILP0oOvxE89AyiPPGtrR3gysu1Zgy0hjd2xKIgjJJtWIc0ybj4Vd7wv8t3pxDGHoJBzDB=s0',
      floor: '28.5',
      chain: 'ethereum',
      change: '+15.2%'
    },
    {
      id: 'local-mover-2',
      name: 'CryptoPunk #1234',
      contract: '0xb47e3cd837ddf8e4c57f05d70ab865de6e193bbb',
      identifier: '1234',
      image: 'https://i.seadn.io/gae/BdxvLseXcfl57BiuQcQYdJ64vFnLL8rfnq8mhQbxuyW-y-bDroVWuF-rF7fw7KFAh2aMnoh5g2n2YRg7qMU7qz3NBydXl3Y5lqQ=s0',
      floor: '52.8',
      chain: 'ethereum',
      change: '+8.7%'
    },
    {
      id: 'local-mover-3',
      name: 'Doodle #3456',
      contract: '0x8a90cab2b38dba80c64b7734e58ee1db38b8992e',
      identifier: '3456',
      image: 'https://i.seadn.io/gae/7B0qai02OdHA8P_EOVK672qUliyjQd_qNRYy4qEsCws-yCPmimg4mlswkH3lLEpngTQU9cAlBJqMPOLle9i9mXLLc5F0uJIU4s-4=s0',
      floor: '14.2',
      chain: 'ethereum',
      change: '+22.1%'
    },
    {
      id: 'local-mover-4',
      name: 'Azuki #7890',
      contract: '0xed5af388653567af7f388a4c4c1b6d55a3ec3b1e',
      identifier: '7890',
      image: 'https://i.seadn.io/gae/H8j-GoXknXzR4k-vwT5yBvtqVx1xxevI7nxwN5WPMOwzGdf0wx5Z8yctJf-7DPGg3nWJILpfn6WObOfGw9DRGmGkqC6-yS3H94s=s0',
      floor: '21.5',
      chain: 'ethereum',
      change: '+12.8%'
    },
    {
      id: 'local-mover-5',
      name: 'Moonbird #2345',
      contract: '0x23581767a106ae21c074b2276d25e5c3e136a68b',
      identifier: '2345',
      image: 'https://i.seadn.io/gae/H-eyNE1MwL5woLUXfIOub4uXmK9GL3WR3e9_eKLqrz7ZkHH76ty_LWWrvf8g7AP9L42xsHHd0O_s6I2I_2ulm8c3tEcs3O5k6Bl=s0',
      floor: '25.8',
      chain: 'ethereum',
      change: '+18.3%'
    },
    {
      id: 'local-mover-6',
      name: 'CloneX #9012',
      contract: '0x49cf6f5d44e70224e2e23fdcdd2c053f30ada28b',
      identifier: '9012',
      image: 'https://i.seadn.io/gae/RNiZP6i_qFQoRzn0ioBuDahF_aSHM6q3fDOjjxqjipG6jWf5uLGOdbzM1X7w3RQbScyfVsHq7H3QFWpC_8iDzjd4K4qG_Oj7=s0',
      floor: '18.9',
      chain: 'ethereum',
      change: '+9.6%'
    }
  ];

  // Use API data if available, otherwise fall back to local data
  const displayItems = items && items.length > 0 ? items : localNftData;
  
  // Rolling horizontal strip: window of 6, step by 1
  const windowSize = 6;
  const [startIndex, setStartIndex] = React.useState(0);
  
  React.useEffect(() => {
    if (!displayItems.length) return;
    const id = setInterval(() => setStartIndex((i) => (i + 1) % displayItems.length), 4500);
    return () => clearInterval(id);
  }, [displayItems.length]);
  
  const visible = displayItems.length <= windowSize
    ? displayItems
    : Array.from({ length: windowSize }, (_, i) => displayItems[(startIndex + i) % displayItems.length]);

  return (
    <div className="mb-12">
      <SectionTitle>Today's Top Movers</SectionTitle>
      <div className="relative">
        <div className="grid grid-cols-6 gap-4">
          {visible.map((item, i) => {
            // Ensure we have a valid, unique key that never results in NaN
            const safeIndex = (startIndex + i) % Math.max(displayItems.length, 1);
            const uniqueKey = `${item.id || item.contract || 'mover'}-${safeIndex}-${i}`;
            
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
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name || "NFT"}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1200px) 16vw, 12vw"
                    />
                    
                    {/* Overlay for text at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3">
                      <h4 className="text-sm font-medium text-white mb-2 line-clamp-1">
                        {item.name || "Unnamed NFT"}
                      </h4>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-white/60">Floor</span>
                        <span className="text-white font-medium">
                          {item.floor ? `${item.floor} ETH` : '—'}
                        </span>
                      </div>
                      {/* Price change indicator */}
                      <div className="flex items-center justify-end">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                          item.change?.startsWith('+') 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {item.change || '+0.0%'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
        {displayItems.length > windowSize && (
          <>
            <button
              type="button"
              aria-label="Previous"
              onClick={() => setStartIndex((i) => (i - 1 + displayItems.length) % displayItems.length)}
              className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 bg-[#262626] text-white/90 hover:text-white rounded-full w-8 h-8 flex items-center justify-center"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => setStartIndex((i) => (i + 1) % displayItems.length)}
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

export default TodaysTopMovers;
