"use client";
import React from "react";
import Image from "next/image";

const NFTCard = ({ item }) => {
  // Safely handle missing properties with fallbacks
  const isLive = Boolean(item?.live);
  const chain = item?.chain || 'ethereum';
  const contract = item?.contract || 'unknown';
  const identifier = item?.identifier || '0';
  
  // Only create link if we have valid contract and identifier
  const hasValidLink = contract && contract !== 'unknown' && identifier && identifier !== '0';
  
  const href = hasValidLink 
    ? (isLive
        ? `/explore-nft/${contract}/${identifier}?live=1&chain=${encodeURIComponent(chain)}`
        : `/explore-nft/${contract}/${identifier}`)
    : '#';
    
  const priceText = item?.price || "";
  const itemName = item?.name || 'Unnamed NFT';
  const itemImage = item?.image || '';
  
  // Always create OpenSea link regardless of contract/identifier validity
  const openseaLink = `https://opensea.io/assets/${item.chain || 'ethereum'}/${item.contract || '0x0000000000000000000000000000000000000000'}/${item.identifier || '0'}`;

  return (
    <a 
      href={openseaLink}
      target="_blank" 
      rel="noopener noreferrer" 
      className="group"
    >
      <div className="bg-[#1f1f1f] p-3 rounded-2xl space-y-3 w-full h-max hover:bg-[#2a2a2a] transition">
        <div className="rounded-xl overflow-hidden relative aspect-square bg-[#111]">
          {itemImage && itemImage.trim() !== "" && (
            <Image fill src={itemImage} alt={itemName} sizes="(max-width: 768px) 50vw, 20vw" className="custom-img" unoptimized />
          )}
        </div>
        <div className="flex items-center gap-2">
          <div className="text-sm font-medium text-white line-clamp-1">{itemName}</div>
          {priceText && (
            <div className="text-sm text-[#B27AFF] font-medium ml-auto shrink-0">{priceText}</div>
          )}
        </div>
      </div>
    </a>
  );
};

export default NFTCard;


