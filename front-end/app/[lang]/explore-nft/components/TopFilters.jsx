"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const TopFilters = ({ dict, basePath = '/explore-nft' }) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);
  const [selectedChains, setSelectedChains] = useState([]);
  const [expandedCategories, setExpandedCategories] = useState([]);
  const [showCategoriesPanel, setShowCategoriesPanel] = useState(false);
  const [showChainsPanel, setShowChainsPanel] = useState(false);

  useEffect(() => {
    const search = searchParams.get("search") || "";
    const categoriesParam = searchParams.get("categories");
    const subCategoriesParam = searchParams.get("subcategories");
    const chainsParam = searchParams.get("chains");

    setSearchQuery(search);

    setSelectedCategories(categoriesParam ? categoriesParam.split(",").filter(Boolean) : []);
    setSelectedSubCategories(subCategoriesParam ? subCategoriesParam.split(",").filter(Boolean) : []);
    setSelectedChains(chainsParam ? chainsParam.split(",").filter(Boolean) : []);
  }, [searchParams]);

  const updateURLParams = (newSearch, newCategories, newChains, newSubCategories) => {
    const currentParams = new URLSearchParams(searchParams.toString());

    if (newSearch && newSearch.trim() !== "") currentParams.set("search", newSearch); else currentParams.delete("search");
    if (newCategories.length > 0) currentParams.set("categories", newCategories.join(",")); else currentParams.delete("categories");
    if (newSubCategories.length > 0) currentParams.set("subcategories", newSubCategories.join(",")); else currentParams.delete("subcategories");
    if (newChains.length > 0) currentParams.set("chains", newChains.join(",")); else currentParams.delete("chains");

    router.push(`${basePath}${currentParams.toString() ? `?${currentParams.toString()}` : ""}`);
  };

  const handleSearchChange = (e) => {
    const newSearch = e.target.value;
    setSearchQuery(newSearch);
    updateURLParams(newSearch, selectedCategories, selectedChains, selectedSubCategories);
  };

  const handleCategoryToggle = (categoryId) => {
    const id = String(categoryId);
    const updated = selectedCategories.includes(id)
      ? selectedCategories.filter((c) => c !== id)
      : [...selectedCategories, id];
    setSelectedCategories(updated);
  };

  const handleSubCategoryToggle = (subIdRaw) => {
    const subId = String(subIdRaw);
    const updated = selectedSubCategories.includes(subId)
      ? selectedSubCategories.filter((s) => s !== subId)
      : [...selectedSubCategories, subId];
    setSelectedSubCategories(updated);
  };

  const handleChainToggle = (chainId) => {
    const id = String(chainId);
    const updated = selectedChains.includes(id)
      ? selectedChains.filter((c) => c !== id)
      : [...selectedChains, id];
    setSelectedChains(updated);
  };

  const applyFilters = () => {
    updateURLParams(searchQuery, selectedCategories, selectedChains, selectedSubCategories);
    setShowCategoriesPanel(false);
    setShowChainsPanel(false);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSubCategories([]);
    setSelectedChains([]);
    setExpandedCategories([]);
    updateURLParams("", [], [], []);
  };

  const handleCategoryExpandToggle = (categoryId) => {
    setExpandedCategories((prev) => prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId]);
  };

  return (
    <div className="relative">
      {/* Search Bar Section - Integrated with OpenSea Section */}
      <div className="relative py-3 pl-4 pr-4 mb-4">
        {/* Complete Border Container - Aligned with header bottom and toggle bar right */}
        <div className="absolute inset-0 border border-white/20 rounded-2xl" style={{ 
          borderTop: 'none', 
          borderLeft: 'none',
          borderTopLeftRadius: '0',
          borderBottomLeftRadius: '0'
        }} />
        
        {/* Content - Search Bar and Filters */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          {/* Large Search Bar */}
          <div className="flex-1 max-w-[14.74%]">
            <div className="relative">
              <input
                type="text"
                placeholder={dict?.searchPlaceholder || "Search by collection or NFT name"}
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full bg-[#1a1a1a] border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-white/40 transition-colors"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Filter Buttons - Moved Left with Balanced Spacing */}
          <div className="flex items-center gap-2 mr-4">
            {/* Categories Filter */}
            <button
              onClick={() => setShowCategoriesPanel(!showCategoriesPanel)}
              className={`px-3 py-2 text-sm rounded-lg border transition-all duration-200 ${
                selectedCategories.length > 0
                  ? "bg-white/10 border-white/40 text-white"
                  : "bg-transparent border-white/20 text-white/80 hover:border-white/40 hover:text-white"
              }`}
            >
              {dict?.nftCategories?.title || "NFT Categories"}
              {selectedCategories.length > 0 && (
                <span className="ml-1 bg-white/20 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {selectedCategories.length}
                </span>
              )}
            </button>

            {/* Chains Filter */}
            <button
              onClick={() => setShowChainsPanel(!showChainsPanel)}
              className={`px-3 py-2 text-sm rounded-lg border transition-all duration-200 ${
                selectedChains.length > 0
                  ? "bg-white/10 border-white/40 text-white"
                  : "bg-transparent border-white/20 text-white/80 hover:border-white/40 hover:text-white"
              }`}
            >
              {dict?.nftChains?.title || "Blockchain Networks"}
              {selectedChains.length > 0 && (
                <span className="ml-1 bg-white/20 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {selectedChains.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Filter Panels */}
      {showCategoriesPanel && (
        <div className="mb-6 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm p-6">
          <h2 className="text-white font-semibold mb-4 text-lg">{dict.nftCategories?.title || 'NFT Categories'}</h2>
          <div className="max-h-[400px] overflow-y-auto scrollbar-black pr-1">
            {dict.nftCategories?.categories?.map((category, key) => {
              const categoryId = String(category.category);
              const isSelected = selectedCategories.includes(categoryId);
              const hasSubcategories = Array.isArray(category.subcategories) && category.subcategories.length > 0;
              const isExpanded = expandedCategories.includes(categoryId);
              return (
                <div key={key} className="flex flex-col gap-1 py-1">
                  <div className="flex items-center gap-3">
                    <label className="relative flex items-center cursor-pointer">
                      <input type="checkbox" checked={isSelected} onChange={() => handleCategoryToggle(category.category)} className="peer appearance-none w-5 h-5 bg-white/10 border border-white/30 rounded-md checked:bg-[#B27AFF] checked:border-[#B27AFF] cursor-pointer transition-all duration-200" />
                      <svg className="absolute left-[3px] top-[3px] w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity duration-200" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 20 20"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </label>
                    <span onClick={() => handleCategoryToggle(category.category)} className="text-white capitalize cursor-pointer hover:text-[#B27AFF] transition-colors duration-200">{category.category}</span>
                    {hasSubcategories && (
                      <span onClick={() => handleCategoryExpandToggle(categoryId)} className="ml-auto cursor-pointer text-white/70 hover:text-white transition-colors duration-200 flex items-center">
                        {isExpanded ? (
                          <svg width="16" height="16" fill="none" viewBox="0 0 16 16"><path d="M4 10l4-4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        ) : (
                          <svg width="16" height="16" fill="none" viewBox="0 0 16 16"><path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        )}
                      </span>
                    )}
                  </div>
                  {hasSubcategories && isExpanded && (
                    <div className="ml-8 flex flex-col gap-1">
                      {category.subcategories.map((sub, subKey) => {
                        const subId = String(sub.name);
                        const isSubSelected = selectedSubCategories.includes(subId);
                        return (
                          <div key={subKey} className="flex items-center gap-3">
                            <label className="relative flex items-center cursor-pointer">
                              <input type="checkbox" checked={isSubSelected} onChange={() => handleSubCategoryToggle(sub.name)} className="peer appearance-none w-4 h-4 bg-white/10 border border-white/30 rounded-sm checked:bg-[#B27AFF] checked:border-[#B27AFF] cursor-pointer transition-all duration-200" />
                              <svg className="absolute left-[2px] top-[2px] w-2.5 h-2.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity duration-200" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 20 20"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                            </label>
                            <span onClick={() => handleSubCategoryToggle(sub.name)} className="text-white/80 capitalize cursor-pointer hover:text-white transition-colors duration-200">{sub.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex gap-3 mt-6">
            <button onClick={applyFilters} className="bg-[#B27AFF] hover:bg-[#C084FC] text-white text-sm font-medium px-6 py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#B27AFF]/25">Apply filters</button>
            <button onClick={clearFilters} className="text-sm font-medium text-white/80 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30 px-6 py-3 rounded-xl transition-all duration-200">Clear</button>
          </div>
        </div>
      )}

      {showChainsPanel && (
        <div className="mb-6 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm p-6">
          <h2 className="text-white font-semibold mb-4 text-lg">{dict.nftChains?.title || 'Blockchain Networks'}</h2>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-3">
            {dict.nftChains?.chains?.map((chain, chainIndex) => {
              const isSelected = selectedChains.includes(String(chain.slug));
              return (
                <div key={`${chain.slug || chain.id || chainIndex}`} className="flex items-center gap-3 py-2">
                  <label className="relative flex items-center cursor-pointer">
                    <input type="checkbox" checked={isSelected} onChange={() => handleChainToggle(chain.slug)} className="peer appearance-none w-5 h-5 bg-white/10 border border-white/30 rounded-md checked:bg-[#B27AFF] checked:border-[#B27AFF] cursor-pointer transition-all duration-200" />
                    <svg className="absolute left-[3px] top-[3px] w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity duration-200" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 20 20"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  </label>
                  <span onClick={() => handleChainToggle(chain.slug)} className="text-white cursor-pointer hover:text-[#B27AFF] transition-colors duration-200">{chain.title}</span>
                </div>
              );
            })}
          </div>
          <div className="flex gap-3 mt-6">
            <button onClick={applyFilters} className="bg-[#B27AFF] hover:bg-[#C084FC] text-white text-sm font-medium px-6 py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#B27AFF]/25">Apply filters</button>
            <button onClick={clearFilters} className="text-sm font-medium text-white/80 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30 px-6 py-3 rounded-xl transition-all duration-200">Clear</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TopFilters;


