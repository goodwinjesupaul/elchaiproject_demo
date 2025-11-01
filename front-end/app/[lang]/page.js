import CompanyLogo from "./components/CompanyLogo"
import Poster from "./components/Poster"
import WhatYouTrade from "./components/WhatYouTrade"
import WhoWeAre from "./components/WhoWeAre"
import { getDictionaryMainPage, getDictionaryMainPage2 } from "./dictionaries"
import HowItWork from "./components/HowItWork"
import DataCenterAsset from "./components/DataCenterAsset"
import AssetInvestment from "./components/AssetInvestment"
import NFTSection from "./components/NFTSection"
import MetaVerseIntegration from "./components/MetaVerseIntegration"
import ReadyToExplore from "./components/ReadyToExplore"

// Function to fetch home data from API
async function getHomeData(lang) {
  try {
    // Ensure baseUrl already points to the API root
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8180/api';
    const response = await fetch(`${baseUrl}/home/${lang}`, { 
      cache: 'no-store' // Disable caching to get fresh data
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch home data: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching home data:', error);
    // Fallback to static dictionary if API fails
    return await getDictionaryMainPage2(lang);
  }
}

export async function generateMetadata({ params }) {
  const { lang } = await params
  const dict = await getDictionaryMainPage2(lang)

  return {
    title: dict.mainWebsite.seo.title,
    metadescription: dict.mainWebsite.seo.metadescription,
    linkcanonical: dict.mainWebsite.seo.linkcanonical,
    metaogtitle: dict.mainWebsite.seo.metaogtitle,
    metaogurl: dict.mainWebsite.seo.metaogurl,
    metaogdescription: dict.mainWebsite.seo.metaogdescription,
    metaogimage: dict.mainWebsite.seo.metaogimage,
    // sitelogoimage: dict.mainWebsite.seo.sitelogoimage
  }
}

export default async function Page({ params }) {
  const { lang } = await params
  const dict = await getHomeData(lang) // Use API data instead of static dictionary
  
  return <>
    <Poster dict={dict.mainWebsite.poster} />
    <CompanyLogo dict={dict.mainWebsite.companyLogo} lang={lang}/>
    <WhoWeAre dict={dict.mainWebsite.whoWeAre} />
    <WhatYouTrade dict={dict.mainWebsite.whatYouTrade} />
    <HowItWork dict={dict.mainWebsite.howItWork} />
    <DataCenterAsset dict={dict.mainWebsite.dataCenterAsset} lang={lang} />
    <AssetInvestment dict={dict.mainWebsite.assetInvestment} />
    <NFTSection dict={dict.mainWebsite.NFTSection} lang={lang} />
    <MetaVerseIntegration dict={dict.mainWebsite.metaVerseIntegration} lang={lang} />
    <ReadyToExplore dict={dict.mainWebsite.readyToExplore} />
  </>
}