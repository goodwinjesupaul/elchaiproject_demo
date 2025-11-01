"use client";
import React from "react";
import NFTCard from "./NFTCard";

export default function LoadMoreAllNFT({ lang, chains, search, categories, subcategories, continuation, initialItems }) {
  const [items, setItems] = React.useState(initialItems || []);
  const [token, setToken] = React.useState(continuation || "");
  const [loading, setLoading] = React.useState(false);
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8180/api";

  async function handleLoadMore() {
    if (!token || loading) return;
    setLoading(true);
    const params = new URLSearchParams({ chains, limit: "20" });
    if (search) params.set("search", search);
    if (categories) params.set("categories", categories);
    if (subcategories) params.set("subcategories", subcategories);
    if (token) params.set("continuation", token);
    const res = await fetch(`${baseUrl}/reservoir/tokens/${lang}?${params.toString()}`, { cache: "no-store" });
    const data = await res.json();
    setItems((prev) => [...prev, ...(data?.nftList || [])]);
    setToken(data?.pagination?.continuation || "");
    setLoading(false);
  }

  return (
    <div className="mt-8">
      <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-5">
        {items.map((n, i) => (
          <NFTCard key={`${n.id || i}`} item={{ ...n, live: true, chain: chains }} />
        ))}
      </div>
      {token ? (
        <div className="flex justify-center mt-6">
          <button
            onClick={handleLoadMore}
            className="bg-gradient-to-r from-[#003296] to-[#B27AFF] text-white px-6 py-3 rounded-full"
            disabled={loading}
          >
            {loading ? "Loading…" : "View more"}
          </button>
        </div>
      ) : null}
    </div>
  );
}


