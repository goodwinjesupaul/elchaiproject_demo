'use client'
import Image from "next/image";
import React, { useState, useEffect } from "react";
import Container from "../../components/Container";
import { ArrowIconButton } from "../../components/Icons";
import Button from "../../components/Button";
import { useRouter, useSearchParams } from 'next/navigation';
import Link from "next/link";

const ExploreMetaverse = ({ dict, metaverseList, pagination }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedChains, setSelectedChains] = useState([]);

  // Initialize state from URL params on component mount
  useEffect(() => {
    const search = searchParams.get('search') || '';
    const categoriesParam = searchParams.get('categories');
    const chainsParam = searchParams.get('chains');

    setSearchQuery(search);

    if (categoriesParam) {
      const categoriesArray = categoriesParam.split(',').filter(cat => cat.trim() !== '');
      setSelectedCategories(categoriesArray);
    } else {
      setSelectedCategories([]);
    }

    if (chainsParam) {
      const chainsArray = chainsParam.split(',').filter(chain => chain.trim() !== '');
      setSelectedChains(chainsArray);
    } else {
      setSelectedChains([]);
    }
  }, [searchParams]);

  // Update URL with current search and filter state
  const updateURLParams = (newSearch, newCategories, newChains) => {
    const currentParams = new URLSearchParams(searchParams.toString());

    if (newSearch && newSearch.trim() !== '') {
      currentParams.set('search', newSearch);
    } else {
      currentParams.delete('search');
    }

    if (newCategories.length > 0) {
      currentParams.set('categories', newCategories.join(','));
    } else {
      currentParams.delete('categories');
    }

    if (newChains.length > 0) {
      currentParams.set('chains', newChains.join(','));
    } else {
      currentParams.delete('chains');
    }

    const newUrl = `/explore-metaverse${currentParams.toString() ? `?${currentParams.toString()}` : ''}`;
    router.push(newUrl);
  };

  // Handle search input
  const handleSearchChange = (e) => {
    const newSearch = e.target.value;
    setSearchQuery(newSearch);
    updateURLParams(newSearch, selectedCategories, selectedChains);
  };

  // Handle category selection/deselection
  const handleCategoryToggle = (categoryId) => {
    const categoryIdStr = String(categoryId); // Convert to string
    let updatedCategories;

    if (selectedCategories.includes(categoryIdStr)) {
      updatedCategories = selectedCategories.filter(cat => cat !== categoryIdStr);
    } else {
      updatedCategories = [...selectedCategories, categoryIdStr];
    }

    setSelectedCategories(updatedCategories);
    updateURLParams(searchQuery, updatedCategories, selectedChains);
  };

  // Handle chain selection/deselection
  const handleChainToggle = (chainId) => {
    const chainIdStr = String(chainId); // Convert to string
    let updatedChains;

    if (selectedChains.includes(chainIdStr)) {
      updatedChains = selectedChains.filter(chain => chain !== chainIdStr);
    } else {
      updatedChains = [...selectedChains, chainIdStr];
    }

    setSelectedChains(updatedChains);
    updateURLParams(searchQuery, selectedCategories, updatedChains);
  };

  const handleLoadMore = () => {
    // Check if nextPage exists and is not empty
    if (pagination?.hasNextPage) {
      const currentParams = new URLSearchParams(searchParams.toString());
      currentParams.set('page', pagination.nextPage);
      const newUrl = `/explore-metaverse${currentParams.toString() ? `?${currentParams.toString()}` : ''}`;
      router.push(newUrl);
    }
  };

  console.log(dict);
  return (
    <div className="bg-black/90 pt-32 pb-12">
      <Container>
        <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 md:gap-10 gap-5 pb-12 ">
          <div className="col-span-1 space-y-5">
            <h1 className=" text-xl text-white  font-medium">
              {dict.searchTitle}
            </h1>
            <div className="flex gap-2.5 items-center px-5 py-3.5 rounded-lg bg-[#262626]">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder={dict.searchPlaceholder}
                className="w-full  placeholder:text-[#A3A3A3] text-sm text-white outline-none bg-[#262626] "
              />
              <div className=" size-[14px] shrink-0">
                <Image
                  fill
                  src="/en/Search.png"
                  alt="search"
                  sizes="100%"
                  className="custom-img"
                />
              </div>
            </div>
            <div className="space-y-2">
              <h1 className=" text-xl text-white  font-medium">
                {dict.metaverseCategories.title}
              </h1>
              <div className="max-h-[400px] overflow-y-auto scrollbar-black ">

                {dict.metaverseCategories.categories.map((category) => {
                  const isSelected = selectedCategories.includes(String(category.slug
                  ));
                  return (
                    <div key={category.id} className="flex items-center gap-2 py-1">
                      <label className="relative flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleCategoryToggle(category.slug)}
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
                        onClick={() => handleCategoryToggle(category.slug)}
                        className="text-white cursor-pointer"
                      >
                        {category.title}
                      </span>
                    </div>

                  );
                })}
              </div>
            </div>
            <div className="space-y-2">
              <h1 className=" text-xl text-white  font-medium">
                {dict.metaverseChains.title}
              </h1>
              {dict.metaverseChains.chains.map((chain) => {
                const isSelected = selectedChains.includes(String(chain.slug));
                return (
                  <div key={chain.id} className="flex items-center gap-2 py-1">
                    <label className="relative flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleChainToggle(chain.slug)}
                        className="peer appearance-none w-4 h-4 bg-black border border-gray-500 rounded-sm 
                 checked:bg-[#B27AFF] checked:border-[#B27AFF] cursor-pointer"
                      />
                      {/* White tick icon when checked */}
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
          </div>
          <div className="md:col-span-3 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5">
            {metaverseList && metaverseList.length > 0 ? metaverseList.map((card) => (
              <Link
                key={card.id}
                href={`/explore-metaverse/${card.slug}`}
                className="relative overflow-hidden rounded-2xl p-4 bg-[#262626] shadow-lg group cursor-pointer h-max"
              >
                <div className="w-full h-[191px] md:rounded-2xl rounded-xl overflow-hidden relative">
                  {card.image && card.image.trim() !== "" && (
                    <Image
                      fill
                      src={card.image}
                      alt={card.title}
                      sizes="100%"
                      className="custom-img"
                    />
                  )}
                </div>
                <div className="mt-2 w-full top-auto transition-opacity duration-300 flex flex-col justify-end text-white">
                  <div className="flex items-center gap-2.5 justify-between">
                    <div className="">
                      <p className="text-sm">
                        {card.typeTitle + " "}
                        <span className="font-medium">{card.type}</span>
                      </p>
                      <h3 className="text-[22px] font-medium line-clamp-1">{card.title}</h3>
                      <div
                        className="text-sm text-[#A3A3A3] line-clamp-2 "
                        dangerouslySetInnerHTML={{
                          __html: card.description,
                        }}
                      />
                    </div>
                    <ArrowIconButton className={"size-5 shrink-0"} />
                  </div>
                </div>
              </Link>
            )) : <div className="text-white text-center text-2xl font-bold">No metaverse found</div>}
          </div>
        </div>
        {
          pagination.hasNextPage && (
            <button
              className="mx-auto w-max justify-center  bg-gradient-to-r from-[#003296] to-[#B27AFF] text-white flex items-center gap-2 hover:text-white cursor-pointer group font-medium px-6 py-3 rounded-full duration-300 ease-linear border-transparent hover:border hover:border-white transition hover:bg-gradient-to-r hover:from-[#262626] hover:to-[#262626]"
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

export default ExploreMetaverse;
