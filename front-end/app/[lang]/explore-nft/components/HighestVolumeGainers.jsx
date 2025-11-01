"use client";
import React from "react";
import SectionTitle from "./SectionTitle";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

const HighestVolumeGainers = ({ items = [] }) => {
  const router = useRouter();
  const pathname = usePathname();
  const lang = (pathname.split('/')[1]) || 'en';
  const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8180/api';
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const selected = items[selectedIndex] || null;
  
  React.useEffect(() => {
    if (!items.length) return;
    const id = setInterval(() => {
      setSelectedIndex((i) => (i + 1) % items.length);
    }, 4500);
    return () => clearInterval(id);
  }, [items.length]);
  
  return (
    <div className="mb-12">
      <SectionTitle>Highest Volume Gainers</SectionTitle>
      <div className="grid lg:grid-cols-4 grid-cols-1 gap-5">
        <div className="lg:col-span-2 bg-[#1f1f1f] rounded-2xl p-6 text-white">
          <h3 className="text-lg font-semibold mb-4">Spotlight Collection</h3>
          <div className="rounded-xl bg-[#111] relative overflow-hidden h-48">
            {selected?.image && (
              <Image
                src={selected.image}
                alt={selected?.name || ''}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
              />
            )}
          </div>
        </div>
        <div className="lg:col-span-2 grid md:grid-cols-2 grid-cols-1 gap-5">
          {items.map((it, i) => (
            <button
              key={i}
              onClick={() => setSelectedIndex(i)}
              className={`cursor-pointer bg-[#1f1f1f] rounded-2xl p-3 text-white text-sm flex items-center gap-3 hover:bg-[#2a2a2a] transition ${
                selectedIndex === i ? 'bg-[#2a2a2a]' : ''
              }`}
            >
              <div className="relative size-10 rounded-full overflow-hidden bg-[#2b2b2b] shrink-0">
                {it.image && (
                  <Image
                    src={it.image}
                    alt={it.name || ''}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 40px, 40px"
                  />
                )}
              </div>
              <div className="flex-1 line-clamp-1">{it.name}</div>
              <div className="ml-auto flex items-center gap-2">
                {it.floor && <div className="text-xs text-white/70">{it.floor}</div>}
                {typeof it.change === 'number' && it.change !== 0 && (
                  <div className={`${(it.change ?? 0) >= 0 ? 'text-emerald-400' : 'text-rose-400'} text-xs`}>{it.change ?? 0}%</div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HighestVolumeGainers;


