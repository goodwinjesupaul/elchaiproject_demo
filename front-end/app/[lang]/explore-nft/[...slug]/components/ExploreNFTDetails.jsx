"use client"
import { HeartIcon, ThreeDotIcon } from "../../../components/Icons";
import Container from "../../../components/Container";
import Image from "next/image";
import { useState } from "react";
import Button from "../../../components/Button";


const ExploreNFTDetails = ({ dict }) => {
  const [activeTab, setActiveTab] = useState("details");
  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };
  return (
    <div className="bg-black/90 py-40">
      <Container>
        <div className="grid lg:grid-cols-2 grid-cols-1 xl:gap-12 gap-5 items-start">

          <div className=" rounded-3xl overflow-hidden relative">
            {dict.exploreNftDetail.image_url && dict.exploreNftDetail.image_url.trim() !== "" && (
              <Image
                fill
                src={dict.exploreNftDetail.image_url}
                alt={dict.exploreNftDetail.name}
                sizes="100%"
                className="custom-img"
              />
            )}
          </div>
          <div className="space-y-2 text-white">
            <div className="w-full flex justify-between items-center">
              <div className="flex gap-2 items-center">
                <div className=" rounded-full size-[46px] overflow-hidden relative">
                  {dict.exploreNftDetail.image_url && dict.exploreNftDetail.image_url.trim() !== "" && (
                    <Image
                      fill
                      src={dict.exploreNftDetail.image_url}
                      alt={dict.exploreNftDetail.name}
                      sizes="100%"
                      className="custom-img"
                    />
                  )}
                </div>
                <h1 className=" text-sm font-bold">{dict.exploreNftDetail.collection}</h1>
              </div>
              <div className="flex gap-2 items-center ">
                <div className="px-6 rounded-full border py-3.5 border-[#565660] flex items-center gap-2">
                  <HeartIcon className="size-[18px]" />
                  <p className="text-sm font-bold">123</p>
                </div>
                <div className="px-3.5 rounded-full border py-3.5 border-[#565660] flex items-center gap-2">
                  <ThreeDotIcon className="size-[18px]" />
                </div>
              </div>
            </div>
            <h1 className="text-[38px] font-semibold">{dict.exploreNftDetail.name}</h1>
            <p className="tetx-[25px]">{dict.exploreNftDetail.description}</p>
            <div className="pt-12">
              <div className="flex w-full border-b border-[#565660]   items-center">
                <button onClick={() => handleTabClick("details")} className={`text-sm px-5 cursor-pointer  border-b-2 ${activeTab === "details" ? "border-[#B27AFF] font-semibold" : "border-transparent font-medium"} pb-5`}>Details</button>
                <button onClick={() => handleTabClick("bids")} className={`text-sm px-5 cursor-pointer   ${activeTab === "bids" ? "border-b-2 border-[#B27AFF] font-semibold" : "border-transparent font-medium"} pb-5`}>Bids</button>
                <button onClick={() => handleTabClick("activity")} className={`text-sm px-5 cursor-pointer  border-b-2 ${activeTab === "activity" ? "border-[#B27AFF] font-semibold" : "border-transparent font-medium"} pb-5`}>Activity</button>
              </div>
            </div>
            {
              activeTab === "details" && (
                <div className="space-y-2">
                  <div className="flex  gap-10">
                    {
                      dict.exploreNftDetail.owners && dict.exploreNftDetail.owners?.length > 0 &&
                      <div className="space-y-3 py-5">
                        <p className="text-sm font-medium text-[#B9B8BB]">Current Owner</p>
                        {
                          dict.exploreNftDetail.owners.map((owner, index) => (
                            <div className="flex gap-2 items-center" key={index}>
                              <div className=" rounded-full size-[36px] overflow-hidden relative">
                                {dict.exploreNftDetail.image_url && dict.exploreNftDetail.image_url.trim() !== "" && (
                                  <Image
                                    fill
                                    src={dict.exploreNftDetail.image_url}
                                    alt={dict.exploreNftDetail.name}
                                    sizes="100%"
                                    className="custom-img"
                                  />
                                )}
                              </div>
                              <h1 className=" text-sm font-medium">{owner.address.slice(0, 4)}...{owner.address.slice(-4)}</h1>
                            </div>
                          ))
                        }
                      </div>
                    }
                    {
                      dict.exploreNftDetail.creator && dict.exploreNftDetail.creator?.length > 0 &&
                      <div className="space-y-3 py-5">
                        <p className="text-sm font-medium text-[#B9B8BB]">Creator</p>
                        {
                          dict.exploreNftDetail.creator.map((owner, index) => (
                            <div className="flex gap-2 items-center" key={index}>
                              <div className=" rounded-full size-[36px] overflow-hidden relative">
                                {dict.exploreNftDetail.image_url && dict.exploreNftDetail.image_url.trim() !== "" && (
                                  <Image
                                    fill
                                    src={dict.exploreNftDetail.image_url}
                                    alt={dict.exploreNftDetail.name}
                                    sizes="100%"
                                    className="custom-img"
                                  />
                                )}
                              </div>
                              <h1 className=" text-sm font-medium">{owner.address.slice(0, 4)}...{owner.address.slice(-4)}</h1>
                            </div>
                          ))
                        }
                      </div>
                    }
                  </div>
                  <div className="">
                    <p className="text-sm font-medium text-[#B9B8BB]">Properties:</p>
                    <div className="flex gap-x-4 gap-y-3 items-center flex-wrap py-4">
                      {
                        dict.exploreNftDetail.traits && dict.exploreNftDetail.traits?.length > 0 &&
                        dict.exploreNftDetail.traits.map((trait, index) => (
                          <div key={index} className="px-5 rounded-full border py-2.5 border-[#565660] flex items-center gap-1">
                            <p className="text-xs font-semibold capitalize">{trait.trait_type}:</p>
                            <p className="text-xs font-semibold capitalize">{trait.value}</p>
                          </div>
                        ))
                      }

                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#262626] p-6 space-y-7 ">
                    <div className="flex justify-between items-center">
                      <p className="text-base font-semibold">Top bid</p>
                      {
                        dict.exploreNftDetail?.priceData &&
                        <div className="flex gap-2 items-center">
                          <div className=" rounded-full size-[36px] overflow-hidden relative">
                            {dict.exploreNftDetail.image_url && dict.exploreNftDetail.image_url.trim() !== "" && (
                              <Image
                                fill
                                src={dict.exploreNftDetail.image_url}
                                alt={dict.exploreNftDetail.name}
                                sizes="100%"
                                className="custom-img"
                              />
                            )}
                          </div>
                          <h1 className="font-medium">{dict.exploreNftDetail.priceData.price.value / 1e18}{" "}{dict.exploreNftDetail.priceData.price.currency}</h1>
                        </div>
                      }
                    </div>
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-2.5  w-full">
                      <Button link={dict.exploreNftDetail.opensea_url} target="_blank" icon={true} varients={"colorFull"} className="!w-full justify-center">Purchase via Wallet</Button>
                      <button className="text-white font-medium cursor-pointer px-6  py-3 rounded-full bg-[#FFFFFF0D] duration-300 ease-linear bg-gradient-to-r from-[#FFFFFF0D] to-[#FFFFFF0D] hover:from-[#003296] hover:to-[#B27AFF] transition ">Enter Virtual Tour</button>
                    </div>
                  </div>
                </div>
              )
            }
            {
              activeTab === "activity" && (
                <div
                  className="overflow-y-auto max-h-[400px] scrollbar-black rounded-md border border-gray-800"
                  style={{ maxHeight: 400 }}
                >
                  <table className="min-w-full divide-y divide-gray-700">
                    <thead className="bg-[#111] text-left text-sm uppercase text-white sticky top-0 z-10">
                      <tr>
                        <th className="px-4 py-3">Event</th>
                        <th className="px-4 py-3">Price</th>
                        <th className="px-4 py-3">From</th>
                        <th className="px-4 py-3">To</th>
                        <th className="px-4 py-3 text-right">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800 text-sm">

                      {dict.activety?.asset_events ? dict.activety?.asset_events?.map((item, index) => (
                        <tr key={index} className="hover:bg-gray-900 transition">
                          <td className="px-4 py-2 flex items-center capitalize gap-2">

                            <span>{item.event_type}</span>
                          </td>
                          {
                            item?.payment ?
                              <td className="px-4 py-2 font-semibold">
                                {item?.payment?.quantity / 1e18} <span className="text-gray-400">{item?.payment?.symbol}</span>
                              </td> :
                              <td className="px-4 py-2 font-semibold">-</td>
                          }
                          <td className="px-4 py-2">{item?.selleritem?.seller?.slice(0, 4)}...{item?.seller?.slice(-4)}</td>
                          <td className="px-4 py-2">{item?.buyer?.slice(0, 4)}...{item?.buyer?.slice(-4)}</td>
                          <td className="px-4 py-2 text-right text-gray-400">{item?.closing_date ? new Date(item?.closing_date * 1000).toLocaleDateString() : "-"}</td>
                        </tr>
                      )) :
                        <tr>
                          <td colSpan={5} className="px-4 py-2 text-center text-gray-400">No activity found</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>

              )
            }
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ExploreNFTDetails;
