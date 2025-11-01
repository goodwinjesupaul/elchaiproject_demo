"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const IconGrid = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
);
const IconSparkles = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}><path d="M12 3l1.6 3.8L17 8.4l-3.4 1.6L12 14l-1.6-3.9L7 8.4l3.4-1.6L12 3z"/><path d="M19 14l.8 1.8L21.5 17l-1.7.8L19 19.5l-.8-1.7L16.5 17l1.7-.8L19 14z"/><path d="M5 14l.8 1.8L7.5 17l-1.7.8L5 19.5l-.8-1.7L2.5 17l1.7-.8L5 14z"/></svg>
);
const IconDrop = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}><path d="M12 2s6 6.3 6 10.2A6 6 0 0 1 6 12.2C6 8.3 12 2 12 2z"/></svg>
);
const IconActivity = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}><path d="M3 12h3l2 6 4-16 3 10h6"/></svg>
);

export default function SideToggleBar({ logoSrc = "/en/LogoMain.svg" }) {
  const pathname = usePathname();
  const lang = (pathname.split('/')[1]) || 'en';
  const [topOffset, setTopOffset] = useState(0);
  const [bottomOffset, setBottomOffset] = useState(0);
  useEffect(() => {
    const compute = () => {
      const header = document.querySelector('header');
      const section = document.querySelector('#opensea-section');
      if (header && header.getBoundingClientRect) {
        const rect = header.getBoundingClientRect();
        const bottom = Math.max(0, Math.round(rect.bottom));
        setTopOffset(bottom);
      } else {
        const h = (header && header.offsetHeight) ? header.offsetHeight : 0;
        setTopOffset(h);
      }
      if (section && section.getBoundingClientRect) {
        const sRect = section.getBoundingClientRect();
        const viewportH = window.innerHeight || document.documentElement.clientHeight;
        // Distance from viewport bottom to section bottom
        const distance = Math.max(0, viewportH - Math.round(sRect.bottom));
        setBottomOffset(distance);
      } else {
        setBottomOffset(0);
      }
    };
    compute();
    window.addEventListener('resize', compute);
    window.addEventListener('scroll', compute, { passive: true });
    return () => {
      window.removeEventListener('resize', compute);
      window.removeEventListener('scroll', compute);
    };
  }, []);
  const items = [
    { key: 'home', label: 'Home', href: `/${lang}`, icon: () => (<Image src={logoSrc} alt="logo" width={20} height={20} />), external: false },
    { key: 'nfts', label: 'NFTs', href: `/${lang}/explore-nft/all`, icon: (p) => <IconSparkles {...p} />, external: false },
    { key: 'collections', label: 'Collections', href: `https://opensea.io/stats`, icon: (p) => <IconGrid {...p} />, external: true },
    { key: 'drops', label: 'Drops', href: `https://opensea.io/drops`, icon: (p) => <IconDrop {...p} />, external: true },
    { key: 'activity', label: 'Activity', href: `https://opensea.io/activity`, icon: (p) => <IconActivity {...p} />, external: true },
  ];

  return (
    <div className="fixed left-0 z-50" style={{ top: `${topOffset}px`, bottom: `${bottomOffset}px` }}>
      <div className="group h-full w-20 hover:w-56 transition-all duration-200 ease-out bg-[#0b0b0b]/80 border border-[#262626] backdrop-blur rounded-r-2xl py-3 pl-2 pr-3 flex flex-col items-start gap-2 overflow-hidden">
        {items.map((it) => {
          const Icon = it.icon;
          const isHome = it.key === 'home';
          const content = (
            <div className={`flex items-center gap-3 text-white/90 hover:text-white rounded-xl w-full ${isHome ? 'pl-0 -ml-1' : 'pl-1.5'} pr-3 py-3 text-left`}>
              {isHome ? (
                <Image src={logoSrc} alt="logo" width={72} height={72} className="shrink-0" />
              ) : (
                <Icon className="w-8 h-8 shrink-0" />
              )}
              {!isHome && (
                <span className="text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">{it.label}</span>
              )}
            </div>
          );
          const itemClass = `no-underline block ${it.key === 'home' ? 'mb-8 md:mb-10' : ''}`;
          return it.external ? (
            <a key={it.key} href={it.href} target="_blank" rel="noopener noreferrer" className={itemClass}>
              {content}
            </a>
          ) : (
            <Link key={it.key} href={it.href} className={itemClass}>
              {content}
            </Link>
          );
        })}
      </div>
    </div>
  );
}


