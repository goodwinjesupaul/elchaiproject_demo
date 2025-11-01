"use client";
import { useEffect, useState } from "react";

export default function HeaderSpacer() {
  const [heightPx, setHeightPx] = useState(0);
  useEffect(() => {
    const compute = () => {
      const header = document.querySelector('header');
      if (header && header.getBoundingClientRect) {
        const rect = header.getBoundingClientRect();
        setHeightPx(Math.max(0, Math.round(rect.bottom)));
      } else {
        setHeightPx((header && header.offsetHeight) ? header.offsetHeight : 0);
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
  return <div style={{ height: `${heightPx}px` }} />;
}


