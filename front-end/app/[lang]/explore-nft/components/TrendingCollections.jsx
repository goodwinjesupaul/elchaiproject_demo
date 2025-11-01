"use client";
import SectionTitle from "./SectionTitle";
import Link from "next/link";
import Image from "next/image";

const TrendingCollections = ({ items = [] }) => {
  return (
    <div className="mb-12">
      <SectionTitle>Trending Collections (24h)</SectionTitle>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-2 gap-5">
        {items.map((t, i) => (
          <a 
            key={i}
            href={`https://opensea.io/collection/${t.slug || ''}`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-left cursor-pointer bg-[#1f1f1f] rounded-2xl p-3 text-white text-sm flex items-center gap-3 hover:bg-[#2a2a2a] transition"
          >
            <div className="relative size-10 rounded-full overflow-hidden bg-[#2b2b2b] shrink-0">
              {t.image && (
                <Image
                  src={t.image || "https://i.seadn.io/gae/placeholder"}
                  alt={t.name || "Collection"}
                  fill
                  className="object-cover rounded-xl"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 16vw, 12vw"
                />
              )}
            </div>
            <div className="flex-1 line-clamp-1">{t.name}</div>
            <div className="ml-auto flex items-center gap-2">
              {Number(t.floor) > 0 && (
                <div className="text-xs text-white/70">{t.floor}</div>
              )}
              {typeof t.change === 'number' && t.change !== 0 && (
                <div className={`${t.change >= 0 ? 'text-emerald-400' : 'text-rose-400'} text-xs`}>{t.change}%</div>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default TrendingCollections;


