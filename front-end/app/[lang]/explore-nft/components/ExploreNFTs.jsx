"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import Container from "../../components/Container";
import Button from "../../components/Button";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ProfileApproveIcon, ArrowIconButton } from "../../components/Icons";
import ResultsHeader from "./ResultsHeader";
import NFTCard from "./NFTCard";
const ExploreNFTs = ({ dict, nftList, pagination }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState([]);
  const [selectedChains, setSelectedChains] = useState([]);
  const [expandedCategories, setExpandedCategories] = useState([]);
  const [showCategoriesPanel, setShowCategoriesPanel] = useState(false);
  const [showChainsPanel, setShowChainsPanel] = useState(false);

  // Initialize state from URL params on component mount
  useEffect(() => {
    const search = searchParams.get("search") || "";
    const categoriesParam = searchParams.get("categories");
    const subCategoriesParam = searchParams.get("subcategories");
    const statusParam = searchParams.get("status");
    const chainsParam = searchParams.get("chains");

    setSearchQuery(search);

    if (categoriesParam) {
      const categoriesArray = categoriesParam
        .split(",")
        .filter((cat) => cat.trim() !== "");
      setSelectedCategories(categoriesArray);
    } else {
      setSelectedCategories([]);
    }

    if (subCategoriesParam) {

      const subCategoriesArray = subCategoriesParam
        .split(",")
        .filter((sub) => sub.trim() !== "");
      setSelectedSubCategories(subCategoriesArray);
    } else {
      setSelectedSubCategories([]);
    }

      if (statusParam) {
      const statusArray = statusParam
        .split(",")
        .filter((status) => status.trim() !== "");
      setSelectedStatus(statusArray);
    } else {
      setSelectedStatus([]);
    }
    if (chainsParam) {
      const chainsArray = chainsParam
        .split(",")
        .filter((chain) => chain.trim() !== "");
      setSelectedChains(chainsArray);
    } else {
      setSelectedChains([]);
    }
  }, [searchParams]);

  // Update URL with current search and filter state
  const updateURLParams = (newSearch, newCategories, newStatus, newChains, newSubCategories) => {
    const currentParams = new URLSearchParams(searchParams.toString());

    if (newSearch && newSearch.trim() !== "") {
      currentParams.set("search", newSearch);
    } else {
      currentParams.delete("search");
    }

    if (newCategories.length > 0) {
      currentParams.set("categories", newCategories.join(","));
    } else {
      currentParams.delete("categories");
    }

    if (newSubCategories.length > 0) {
      currentParams.set("subcategories", newSubCategories.join(","));
    } else {
      currentParams.delete("subcategories");
    }

    if (newStatus.length > 0) {
      currentParams.set("status", newStatus.join(","));
    } else {
      currentParams.delete("status");
    }

    if (newChains.length > 0) {
      currentParams.set("chains", newChains.join(","));
    } else {
      currentParams.delete("chains");
    }

    const newUrl = `/explore-nft${currentParams.toString() ? `?${currentParams.toString()}` : ""
      }`;
    router.push(newUrl);
  };

  // Handle search input
  const handleSearchChange = (e) => {
    const newSearch = e.target.value;
    setSearchQuery(newSearch);
    updateURLParams(
      newSearch,
      selectedCategories,
      selectedStatus,
      selectedChains,
      selectedSubCategories
    );
  };

  // Handle category selection/deselection
    const handleCategoryToggle = (categoryId) => {
      const categoryIdStr = String(categoryId); // Convert to string
      let updatedCategories;

      if (selectedCategories.includes(categoryIdStr)) {
        updatedCategories = selectedCategories.filter(
          (cat) => cat !== categoryIdStr
        );
      } else {
        updatedCategories = [...selectedCategories, categoryIdStr];
      }

      setSelectedCategories(updatedCategories);
      updateURLParams(
        searchQuery,
        updatedCategories,
        selectedStatus,
        selectedChains,
        selectedSubCategories
      );
    };

  const handleSubCategoryToggle = (subCategoryId) => {
    const subCategoryIdStr = String(subCategoryId); // Convert to string
    let updatedSubCategories;

    if (selectedSubCategories.includes(subCategoryIdStr)) {
      updatedSubCategories = selectedSubCategories.filter(
        (sub) => sub !== subCategoryIdStr
      );
    } else {
      updatedSubCategories = [...selectedSubCategories, subCategoryIdStr];
    }

    setSelectedSubCategories(updatedSubCategories);
  };

  const handleStatusToggle = (statusId) => {
    const statusIdStr = String(statusId); // Convert to string
    let updatedStatus;

    if (selectedStatus.includes(statusIdStr)) {
      updatedStatus = selectedStatus.filter((status) => status !== statusIdStr);
    } else {
      updatedStatus = [...selectedStatus, statusIdStr];
    }

    setSelectedStatus(updatedStatus);
  };

  // Handle chain selection/deselection
  const handleChainToggle = (chainId) => {
    const chainIdStr = String(chainId); // Convert to string
    let updatedChains;

    if (selectedChains.includes(chainIdStr)) {
      updatedChains = selectedChains.filter((chain) => chain !== chainIdStr);
    } else {
      updatedChains = [...selectedChains, chainIdStr];
    }

    setSelectedChains(updatedChains);
  };

  function handleCategoryExpandToggle(categoryId) {
    setExpandedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  }

  // Handle "Load More" button click
  const handleLoadMore = () => {
    const currentParams = new URLSearchParams(searchParams.toString());

    // Set or update the page param to the next page
    currentParams.set("page", pagination.nextPage);

    const newUrl = `/explore-nft${currentParams.toString() ? `?${currentParams.toString()}` : ""}`;
    router.push(newUrl);
  };

  const applyFilters = () => {
    updateURLParams(
      searchQuery,
      selectedCategories,
      selectedStatus,
      selectedChains,
      selectedSubCategories
    );
    setShowCategoriesPanel(false);
    setShowChainsPanel(false);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSubCategories([]);
    setSelectedChains([]);
    setExpandedCategories([]);
    updateURLParams('', [], [], [], []);
  };

  return (
    <div className="bg-black/90 pt-32 pb-12">
      <Container>
        {/* Top toolbar moved to TopFilters (rendered in page.jsx) */}

        {false && showCategoriesPanel && (
          <div className="mb-6 rounded-xl border border-[#333] bg-[#1f1f1f] p-5">
            <h2 className="text-white font-medium mb-3">{dict.nftCategories.title}</h2>
            <div className="max-h-[400px] overflow-y-auto scrollbar-black pr-1">
              {dict.nftCategories?.categories?.map((category, key) => {
                const categoryId = String(category.category);
                const isSelected = selectedCategories.includes(categoryId);
                const hasSubcategories = Array.isArray(category.subcategories) && category.subcategories.length > 0;
                const isExpanded = expandedCategories.includes(categoryId);
                return (
                  <div key={key} className="flex flex-col gap-1 py-1">
                    <div className="flex items-center gap-2">
                      <label className="relative flex items-center cursor-pointer">
                        <input type="checkbox" checked={isSelected} onChange={() => handleCategoryToggle(category.category)} className="peer appearance-none w-4 h-4 bg-black border border-gray-500 rounded-sm checked:bg-[#B27AFF] checked:border-[#B27AFF] cursor-pointer" />
                        <svg className="absolute left-[2px] top-[2px] w-2.5 h-2.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 20 20"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      </label>
                      <span onClick={() => handleCategoryToggle(category.category)} className="text-white capitalize cursor-pointer">{category.category}</span>
                      {hasSubcategories && (
                        <span onClick={() => handleCategoryExpandToggle(categoryId)} className="ml-auto cursor-pointer text-white flex items-center">
                          {isExpanded ? (
                            <svg width="16" height="16" fill="none" viewBox="0 0 16 16"><path d="M4 10l4-4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          ) : (
                            <svg width="16" height="16" fill="none" viewBox="0 0 16 16"><path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          )}
                        </span>
                      )}
                    </div>
                    {hasSubcategories && isExpanded && (
                      <div className="ml-6 flex flex-col gap-1">
                        {category.subcategories.map((sub, subKey) => {
                          const subId = String(sub.name);
                          const isSubSelected = selectedSubCategories.includes(subId);
                          return (
                            <div key={subKey} className="flex items-center gap-2">
                              <label className="relative flex items-center cursor-pointer">
                                <input type="checkbox" checked={isSubSelected} onChange={() => handleSubCategoryToggle(sub.name)} className="peer appearance-none w-4 h-4 bg-black border border-gray-500 rounded-sm checked:bg-[#B27AFF] checked:border-[#B27AFF] cursor-pointer" />
                                <svg className="absolute left-[2px] top-[2px] w-2.5 h-2.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 20 20"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                              </label>
                              <span onClick={() => handleSubCategoryToggle(sub.name)} className="text-white capitalize cursor-pointer">{sub.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={applyFilters} className="bg-[#B27AFF] text-white text-sm px-4 py-2 rounded-lg">Apply filters</button>
              <button onClick={clearFilters} className="text-sm text-white/80 bg-[#2b2b2b] border border-[#3a3a3a] px-4 py-2 rounded-lg">Clear</button>
            </div>
          </div>
        )}

        {false && showChainsPanel && (
          <div className="mb-6 rounded-xl border border-[#333] bg-[#1f1f1f] p-5">
            <h2 className="text-white font-medium mb-3">{dict.nftChains.title}</h2>
            <div className="grid md:grid-cols-2 grid-cols-1 gap-2">
              {dict.nftChains?.chains?.map((chain, chainIndex) => {
                const isSelected = selectedChains.includes(String(chain.slug));
                return (
                  <div key={`${chain.slug || chain.id || chainIndex}`} className="flex items-center gap-2 py-1">
                    <label className="relative flex items-center cursor-pointer">
                      <input type="checkbox" checked={isSelected} onChange={() => handleChainToggle(chain.slug)} className="peer appearance-none w-4 h-4 bg-black border border-gray-500 rounded-sm checked:bg-[#B27AFF] checked:border-[#B27AFF] cursor-pointer" />
                      <svg className="absolute left-[2px] top-[2px] w-2.5 h-2.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 20 20"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </label>
                    <span onClick={() => handleChainToggle(chain.slug)} className="text-white cursor-pointer">{chain.title}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={applyFilters} className="bg-[#B27AFF] text-white text-sm px-4 py-2 rounded-lg">Apply filters</button>
              <button onClick={clearFilters} className="text-sm text-white/80 bg-[#2b2b2b] border border-[#3a3a3a] px-4 py-2 rounded-lg">Clear</button>
            </div>
          </div>
        )}
            {/* <div className="space-y-2">
              <h1 className=" text-xl text-white  font-medium">
                {dict.status.title}
              </h1>
              {dict.status.status.map((category) => {
                const isSelected = selectedStatus.includes(
                  String(category.slug)
                );
                return (
                  <div key={category.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleStatusToggle(category.slug)}
                      className="accent-[#B27AFF] forced-colors:appearance-auto border cursor-pointer"
                    />
                    <label
                      onClick={() => handleStatusToggle(category.slug)}
                      className="text-white cursor-pointer"
                    >
                      {category.title}
                    </label>
                  </div>
                );
              })}
            </div> */}
            <div className="space-y-2 ">
              <h1 className=" text-xl text-white  font-medium">
                {dict.nftCategories.title}
              </h1>
              <div className="max-h-[400px] overflow-y-auto scrollbar-black ">

                {dict.nftCategories?.categories?.map((category, key) => {
                  const categoryId = String(category.category);
                  const isSelected = selectedCategories.includes(categoryId);
                  const hasSubcategories = Array.isArray(category.subcategories) && category.subcategories.length > 0;
                  const isExpanded = expandedCategories.includes(categoryId);

                  return (
                    <div key={key} className="flex flex-col gap-1 py-1">
                      <div className="flex items-center gap-2">
                        <label className="relative flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleCategoryToggle(category.category)}
                            className="peer appearance-none w-4 h-4 bg-black border border-gray-500 rounded-sm 
                                   checked:bg-[#B27AFF] checked:border-[#B27AFF] cursor-pointer"
                          />
                          {/* White check icon shown only when checked */}
                          <svg
                            className="absolute left-[2px] top-[2px] w-2.5 h-2.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            viewBox="0 0 20 20"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </label>
                        <span
                          onClick={() => handleCategoryToggle(category.category)}
                          className="text-white capitalize cursor-pointer"
                        >
                          {category.category}
                        </span>
                        {hasSubcategories && (
                          <span
                            onClick={() => handleCategoryExpandToggle(categoryId)}
                            className="ml-auto cursor-pointer text-white flex items-center"
                          >
                            {isExpanded ? (
                              <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                                <path d="M4 10l4-4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            ) : (
                              <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                                <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            )}
                          </span>
                        )}
                      </div>
                      {hasSubcategories && isExpanded && (
                        <div className="ml-6 flex flex-col gap-1">
                          {category.subcategories.map((sub, subKey) => {
                            const subId = String(sub.name);
                            const isSubSelected = selectedSubCategories.includes(subId);
                            return (
                              <div key={subKey} className="flex items-center gap-2">
                                <label className="relative flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={isSubSelected}
                                    onChange={() => handleSubCategoryToggle(sub.name)}
                                    className="peer appearance-none w-4 h-4 bg-black border border-gray-500 rounded-sm 
                                 checked:bg-[#B27AFF] checked:border-[#B27AFF] cursor-pointer"
                                  />
                                  <svg
                                    className="absolute left-[2px] top-[2px] w-2.5 h-2.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    viewBox="0 0 20 20"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                  </svg>
                                </label>
                                <span
                                  onClick={() => handleSubCategoryToggle(sub.name)}
                                  className="text-white capitalize cursor-pointer"
                                >
                                  {sub.name}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="space-y-2">
              <h1 className=" text-xl text-white  font-medium">
                {dict.nftChains.title}
              </h1>
              {dict.nftChains?.chains?.map((chain, chainIndex) => {
                const isSelected = selectedChains.includes(String(chain.slug));
                return (
                  <div key={`${chain.slug || chain.id || chainIndex}`} className="flex items-center gap-2 py-1">
                    <label className="relative flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleChainToggle(chain.slug)}
                        className="peer appearance-none w-4 h-4 bg-black border border-gray-500 rounded-sm 
                                 checked:bg-[#B27AFF] checked:border-[#B27AFF] cursor-pointer"
                      />
                      {/* White check icon shown only when checked */}
                      <svg
                        className="absolute left-[2px] top-[2px] w-2.5 h-2.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 20 20"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </label>
                    <span
                      onClick={() => handleChainToggle(chain.slug)}
                      className="text-white cursor-pointer"
                    >
                      {chain.title}
                    </span>
                  </div>

                );
              })}
            </div>
          <div className="w-full">
            <ResultsHeader
              total={pagination?.totalItems}
              sort={searchParams.get("sort") || "recent"}
              onSortChange={(val) => {
                const current = new URLSearchParams(searchParams.toString());
                if (val) current.set("sort", val); else current.delete("sort");
                router.push(`/explore-nft${current.toString() ? `?${current.toString()}` : ""}`);
              }}
              activeChips={[...selectedCategories, ...selectedSubCategories, ...selectedChains]}
              onClearChip={(chip) => {
                const remove = (arr) => arr.filter((c) => c !== chip);
                const updatedCats = remove(selectedCategories);
                const updatedSubs = remove(selectedSubCategories);
                const updatedChains = remove(selectedChains);
                setSelectedCategories(updatedCats);
                setSelectedSubCategories(updatedSubs);
                setSelectedChains(updatedChains);
                updateURLParams(searchQuery, updatedCats, selectedStatus, updatedChains, updatedSubs);
              }}
              onClearAll={() => {
                setSelectedCategories([]);
                setSelectedSubCategories([]);
                setSelectedChains([]);
                updateURLParams(searchQuery, [], selectedStatus, [], []);
              }}
            />

            <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5">
              {nftList && nftList.length > 0 ? (
                nftList.map((item, idx) => (
                  <NFTCard key={`${item?.id || 'noid'}-${item?.contract || 'noc'}-${item?.identifier || 'noidn'}-${idx}`} item={item} />
                ))
              ) : (
                <div className="text-white text-center text-2xl font-bold">No NFTs found</div>
              )}
            </div>
          </div>
        {
          pagination.hasNextPage && (
            <button
              className="mx-auto w-max justify-center bg-gradient-to-r from-[#003296] to-[#B27AFF] text-white flex items-center gap-2 hover:text-white cursor-pointer group font-medium px-6 py-3 rounded-full duration-300 ease-linear border-transparent hover:border hover:border-white transition hover:bg-gradient-to-r hover:from-[#262626] hover:to-[#262626]"
              onClick={handleLoadMore}
            >
              {dict.loadMoreButton}
            </button>
          )
        }
      </Container>
    </div>
  );
};

export default ExploreNFTs;
