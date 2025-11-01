require("dotenv").config();
const axios = require("axios");
const nodemailer = require("nodemailer");
const path = require("path");
const SMTP = require("../models/SMTPModel");
const languages = require("../config/languages");
const fs = require("fs");
const { S3Client, GetObjectCommand } = require("@aws-sdk/client-s3");
const streamToString = require("stream-to-string"); // helper to convert stream to string
const sgMail = require("@sendgrid/mail");
const handlebars = require("handlebars");
const Upperfooter = require("../models/upperFooterModel.js");
const Seo = require("../models/seoModel.js");
const dayjs = require("dayjs");
const Footer = require("../models/footerModel");
const Contact = require("../models/contactModel");
const Social = require("../models/socialModel");
const Script = require("../models/scriptModel");
const headerTranslations = require("../utils/translations/headerData.json");
const footerTranslations = require("../utils/translations/footerData.json");
const AboutUs = require("../models/aboutUsModel");
const HowItWork = require("../models/howItWorkModel");
const Home = require("../models/homeModel");
const GeneralLogo = require("../models/generalLogoModel");
const Faqs = require("../models/faqModel");
const HelpSupport = require("../models/helpAndSupport");
const PrivacyPolicy = require("../models/privacyPolicyModel");
const TermsOfUse = require("../models/termsOfUseModel");
const BlogPage = require("../models/blogPageModel.js");
const BlogPost = require("../models/blogPostModel");
const BlogPostCategory = require("../models/blogPostCategoryModel");
const BlogPostTag = require("../models/blogPostTagModel");
const Metaverse = require("../models/metaverseModel");
const MetaverseCategory = require("../models/metaverseCategoryModel");
const MetaverseChain = require("../models/metaverseChainModel");
const MetaverseType = require("../models/metaverseTypeModel");
const MetaversePage = require("../models/metaversePageModel");
const NFT = require("../models/nftModel");
const NftPage = require("../models/nftPageModel");
const TraitCategory = require("../models/traitCategoryModel");
const TopNFT = require("../models/topNftModel");
const mongoose = require("mongoose");
// Setup S3 client for DigitalOcean Spaces
const s3Client = new S3Client({
  region: process.env.AWS_REGION, // e.g., "eu-north-1"
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});
// Helper to stream S3 file content to string
async function getS3FileAsString(bucket, key) {
  const command = new GetObjectCommand({ Bucket: bucket, Key: key });
  const response = await s3Client.send(command);
  const bodyContents = await streamToString(response.Body);
  return bodyContents;
}
// Remove HTML Attributes
const removeAttributes = (html) => {
  return html.replace(/<(\w+)(\s[^>]*)?>/g, "<$1>");
};
// Remove Non-Breaking Spaces
const removeNonBreakingSpaces = (html) => {
  return html.replace(/&nbsp;/g, ""); // Remove &nbsp;
};

// Ensure URLs returned to the frontend are absolute when stored as local paths (e.g., /uploads/..)
const ensureAbsoluteUrl = (url) => {
  if (url && typeof url === "string" && url.startsWith("/uploads/")) {
    const backendBaseUrl =
      process.env.BACKEND_BASE_URL || `http://localhost:${process.env.PORT || 8180}`;
    return `${backendBaseUrl}${url}`;
  }
  return url;
};

const GenralData = async (req, res) => {
  const { lang } = req.params;

  const footer = await Footer.findOne();
  const social = await Social.findOne();
  const script = await Script.findOne();
  const seo = await Seo.findOne();
  const headerLangJSON = JSON.parse(JSON.stringify(headerTranslations[lang]));
  const footerLangJSON = JSON.parse(JSON.stringify(footerTranslations[lang]));

  // Header
  const headerData = headerLangJSON;

  headerData["logoPath"] = seo?.sitelogoimage;
  headerData["faviconPath"] = seo?.sitefaviconimage;
  // Footer
  const footerData = {
    logo: {
      text: `${footer.logoSection.image || ""}`,
      logo: `${footer.logoSection.image || ""}`,
      description: footer.logoSection[lang]?.description || "",
    },
    quickLinks: {
      title: footer.linkSection[lang]?.Title1 || "",
      items: footerLangJSON,
    },
    followUs: {
      title: footer.linkSection[lang]?.Title2 || "",
      items: [
        {
          title: social.facebook[lang]?.name || "",
          link: social.facebook[lang]?.link || "",
        },
        {
          title: social.xcom[lang]?.name || "",
          link: social.xcom[lang]?.link || "",
        },
        {
          title: social.instagram[lang]?.name || "",
          link: social.instagram[lang]?.link || "",
        },
        {
          title: social.behance[lang]?.name || "",
          link: social.behance[lang]?.link || "",
        },
        {
          title: social.youtube[lang]?.name || "",
          link: social.youtube[lang]?.link || "",
        },
        {
          title: social.linkden[lang]?.name || "",
          link: social.linkden[lang]?.link || "",
        },
      ],
    },
    newsletter: {
      title: footer.letsGetLatestOurNFTupdate[lang]?.smallHeading || "",
      description: footer.letsGetLatestOurNFTupdate[lang]?.description || "",
      button: footer.letsGetLatestOurNFTupdate[lang]?.buttonTitle || "",
      placeholder:
        footer.letsGetLatestOurNFTupdate[lang]?.inputplaceholder || "",
    },
    bottomBar: {
      copyright: footer.bottomSection[lang]?.copyright || "",
      links: [
        {
          title: footer.bottomSection[lang]?.termsOfUseTitle || "",
          link: footer.bottomSection[lang]?.termsOfUselink || "",
        },
        {
          title: footer.bottomSection[lang]?.privacyPolicyTitle || "",
          link: footer.bottomSection[lang]?.privacyPolicylink || "",
        },
      ],
    },
  };
  // SEO
  const seoData = {
    title: seo.generalSeo[lang]?.title || "",
    metadescription: seo.generalSeo[lang]?.metadescription || "",
    linkcanonical: seo.generalSeo[lang]?.linkcanonical || "current",
    metaogtitle: seo.generalSeo[lang]?.metaogtitle || "",
    metaogurl: "current",
    metaogdescription: seo.generalSeo[lang]?.metaogdescription || "",
    metaogimage: seo?.metaogimage || "",
    sitelogoimage: seo?.sitelogoimage || "",
    sitefaviconimage: seo?.sitefaviconimage || "",
  };
  // Final merged output for the requested language
  const data = {
    header: headerData,
    footer: footerData,
    googleanalytics: script?.googleanalytics || "",
    googletag: script?.googletag || "",
    facebooktag: script?.facebooktag || "",
    seo: seoData,
  };
  //const jsonData = JSON.parse(lang);
  return res.json(data);
};
const AboutData = async (req, res) => {
  const { lang } = req.params;
  const about = await AboutUs.findOne();
  const generalLogo = await GeneralLogo.findOne();
  // Build the aboutUs response object according to the required structure and the AboutUs model
  if (!about) {
    return res.status(404).json({ error: "AboutUs data not found" });
  }

  // Helper to safely get nested values with fallback
  const get = (obj, path, fallback = "") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? fallback
    );
  };

  // Poster Section
  const poster = {
    bgPoster: get(
      about,
      ["sectionPoster", "image"],
      "/en/images/posterBottomLine.svg"
    ),
    backgroundImage: ensureAbsoluteUrl(
      get(about, ["sectionPoster", "backgroundImage"], "")
    ),
    contentPoster: get(about, ["sectionPoster", lang, "smallHeading"], ""),
    contentPoster2: get(about, ["sectionPoster", lang, "bigHeading"], ""),
    contentPoster3: get(about, ["sectionPoster", lang, "description"], ""),
  };

  // Who We Are Section
  const whoWeAre = {
    title: get(about, ["sectionWhoWeAre", lang, "smallHeading"], ""),
    mainTitle: get(about, ["sectionWhoWeAre", lang, "bigHeading"], ""),
    content: get(about, ["sectionWhoWeAre", lang, "description"], ""),
    buttonText: get(about, ["sectionWhoWeAre", lang, "buttonTitle1"], ""),
    image: get(about, ["sectionWhoWeAre", "image"], ""),
  };

  // Our Edge Section
  const ourEdge = {
    title: get(about, ["sectionOurEdge", lang, "smallHeading"], ""),
    mainTitle: get(about, ["sectionOurEdge", lang, "bigHeading"], ""),
    service: Array.isArray(get(about, ["sectionOurEdge", lang, "steps"], []))
      ? get(about, ["sectionOurEdge", lang, "steps"], []).map((item, idx) => ({
          id: item.title || idx + 1,
          title: item.description || "",
        }))
      : [],
  };

  // Our Vision Section
  const ourVision = {
    title: get(about, ["sectionOurVision", lang, "smallHeading"], ""),
    mainTitle: get(about, ["sectionOurVision", lang, "bigHeading"], ""),
    content: get(about, ["sectionOurVision", lang, "description"], ""),
    buttonText: get(about, ["sectionOurVision", lang, "buttonTitle1"], ""),
    image: get(about, ["sectionOurVision", "image"], ""),
    buttonText1: get(about, ["sectionOurVision", lang, "buttonTitle1"], ""),
    buttonLink1: get(about, ["sectionOurVision", lang, "buttonLink1"], ""),
    buttonText2: get(about, ["sectionOurVision", lang, "buttonTitle2"], ""),
    buttonLink2: get(about, ["sectionOurVision", lang, "buttonLink2"], ""),
  };

  // Company Logo Section
  const companyLogo = {
    logos: Array.isArray(get(generalLogo, ["logos"], []))
      ? get(generalLogo, ["logos"], [])
      : [],
  };

  // Our Values Section
  const ourValues = {
    title: get(about, ["sectionOurValues", lang, "smallHeading"], ""),
    mainTitle: get(about, ["sectionOurValues", lang, "bigHeading"], ""),
    service: Array.isArray(get(about, ["sectionOurValues", lang, "steps"], []))
      ? get(about, ["sectionOurValues", lang, "steps"], []).map(
          (item, idx) => ({
            id: item.title || idx + 1,
            title: item.description || "",
          })
        )
      : [],
  };

  // Ready To Explore Section (Footer)
  const readyToExplore = {
    mainTitle: get(about, ["sectionFooter", lang, "bigHeading"], ""),
    content: get(about, ["sectionFooter", lang, "description"], ""),
    buttonText1: get(about, ["sectionFooter", lang, "buttonTitle1"], ""),
    buttonLink1: get(about, ["sectionFooter", lang, "buttonLink1"], ""),
    buttonText2: get(about, ["sectionFooter", lang, "buttonTitle2"], ""),
    buttonLink2: get(about, ["sectionFooter", lang, "buttonLink2"], ""),
    img: get(about, ["sectionFooter", "image"], ""),
  };

  // SEO Section
  const seo = {
    title: get(about, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription: get(about, ["sectionSeo", lang, "metaDescription"], ""),
    linkcanonical: get(about, ["sectionSeo", "linkCanonical"], ""),
    metaogtitle: get(about, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(about, ["sectionSeo", "linkCanonical"], ""),
    metaogdescription: get(about, ["sectionSeo", lang, "metaDescription"], ""),
    metaogimage: get(about, ["sectionFooter", "image"], ""),
  };

  const response = {
    aboutUs: {
      poster,
      whoWeAre,
      ourEdge,
      ourVision,
      companyLogo,
      ourValues,
      readyToExplore,
      seo,
    },
  };

  return res.json(response);
};
const HowItWorksData = async (req, res) => {
  const { lang } = req.params;
  const howItWorks = await HowItWork.findOne();
  const generalLogo = await GeneralLogo.findOne();
  // Build the response object for How It Works page according to the required structure

  // Helper to safely get nested values
  function get(obj, path, defaultValue = "") {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? defaultValue
    );
  }
  let investorsNfts = [];
  try {
    investorsNfts = await NFT.aggregate([{ $sample: { size: 12 } }]);
  } catch (e) {
    investorsNfts = [];
  }
  // Poster Section
  const poster = {
    bgPoster: `/en/images/posterBottomLine.svg`, // Static as per example
    backgroundImage: ensureAbsoluteUrl(
      get(howItWorks, ["sectionPoster", "backgroundImage"], "")
    ),
    contentPoster: get(howItWorks, ["sectionPoster", lang, "smallHeading"], ""),
    contentPoster2: get(howItWorks, ["sectionPoster", lang, "bigHeading"], ""),
    contentPoster3: get(howItWorks, ["sectionPoster", lang, "description"], ""),
  };

  // How It Work Section
  const howItWorkSection = {
    title: get(howItWorks, ["sectionWhoItWorks", lang, "smallHeading"], ""),
    mainTitle: get(howItWorks, ["sectionWhoItWorks", lang, "bigHeading"], ""),
    content: get(howItWorks, ["sectionWhoItWorks", lang, "description"], ""),
    service: Array.isArray(
      get(howItWorks, ["sectionWhoItWorks", lang, "steps"], [])
    )
      ? get(howItWorks, ["sectionWhoItWorks", lang, "steps"], []).map(
          (item, idx) => ({
            id: idx + 1,
            title: item.title || "",
            description: item.description || "",
            image: item.image || "",
          })
        )
      : [],
    buttonText1: get(
      howItWorks,
      ["sectionWhoItWorks", lang, "buttonTitle1"],
      ""
    ),
    buttonLink1: get(
      howItWorks,
      ["sectionWhoItWorks", lang, "buttonLink1"],
      ""
    ),
    buttonText2: get(
      howItWorks,
      ["sectionWhoItWorks", lang, "buttonTitle2"],
      ""
    ),
    buttonLink2: get(
      howItWorks,
      ["sectionWhoItWorks", lang, "buttonLink2"],
      ""
    ),
  };

  // Asset Investment Section
  const assetInvestment = {
    mainTitle: get(
      howItWorks,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "bigHeading"],
      ""
    ),
    content: get(
      howItWorks,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "description"],
      ""
    ),
    buttonText1: get(
      howItWorks,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle1"],
      ""
    ),
    buttonLink1: get(
      howItWorks,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink1"],
      ""
    ),
    buttonText2: get(
      howItWorks,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle2"],
      ""
    ),
    buttonLink2: get(
      howItWorks,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink2"],
      ""
    ),
    // Get 2 random NFTs for investors1 and investors2
    investors1: investorsNfts[0]
      ? {
          icon: investorsNfts[0].image_url || "",
          title: investorsNfts[0].name || "",
          identifier: investorsNfts[0].identifier || "",
          contract: investorsNfts[0].contract || "",
          price:
            investorsNfts[0]?.priceData?.price?.value &&
            investorsNfts[0]?.priceData?.price?.currency
              ? investorsNfts[0].priceData.price.value / 1e18 +
                " " +
                investorsNfts[0].priceData.price.currency
              : "",
          image: investorsNfts[0].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
    investors2: investorsNfts[1]
      ? {
          icon: investorsNfts[1].image_url || "",
          title: investorsNfts[1].name || "",
          identifier: investorsNfts[1].identifier || "",
          contract: investorsNfts[1].contract || "",
          price:
            investorsNfts[1]?.priceData?.price?.value &&
            investorsNfts[1]?.priceData?.price?.currency
              ? investorsNfts[1].priceData.price.value / 1e18 +
                " " +
                investorsNfts[1].priceData.price.currency
              : "",
          image: investorsNfts[1].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
  };

  // Process of Buying Section
  const processOfBuying = {
    title: get(
      howItWorks,
      ["sectionProcessOfBuying", lang, "smallHeading"],
      ""
    ),
    mainTitle: get(
      howItWorks,
      ["sectionProcessOfBuying", lang, "bigHeading"],
      ""
    ),
    content: get(
      howItWorks,
      ["sectionProcessOfBuying", lang, "description"],
      ""
    ),
    service: Array.isArray(
      get(howItWorks, ["sectionProcessOfBuying", lang, "steps"], [])
    )
      ? get(howItWorks, ["sectionProcessOfBuying", lang, "steps"], []).map(
          (item, idx) => ({
            id: idx + 1,
            title: item.title || "",
            description: item.description || "",
            image: item.image || "",
          })
        )
      : [],
    buttonText1: get(
      howItWorks,
      ["sectionProcessOfBuying", lang, "buttonTitle1"],
      ""
    ),
    buttonText2: get(
      howItWorks,
      ["sectionProcessOfBuying", lang, "buttonTitle2"],
      ""
    ),
  };

  // Technologies Flow Section
  const technologiesFlow = {
    title: get(howItWorks, ["sectionTechnologyFlow", lang, "smallHeading"], ""),
    mainTitle: get(
      howItWorks,
      ["sectionTechnologyFlow", lang, "bigHeading"],
      ""
    ),
    content1: get(
      howItWorks,
      ["sectionTechnologyFlow", lang, "description"],
      ""
    ),
    image: get(howItWorks, ["sectionTechnologyFlow", "image"], ""),
    type: Array.isArray(
      get(howItWorks, ["sectionTechnologyFlow", lang, "steps"], [])
    )
      ? get(howItWorks, ["sectionTechnologyFlow", lang, "steps"], []).map(
          (item) => ({
            title: item.title || "",
            description: item.description || "",
          })
        )
      : [],
  };

  // Company Logo Section
  const companyLogo = {
    logos: Array.isArray(get(generalLogo, ["logos"], []))
      ? get(generalLogo, ["logos"], [])
      : [],
  };

  // Why It Works Section
  const whyItWorks = {
    title: get(howItWorks, ["sectionWhyItWorks", lang, "smallHeading"], ""),
    mainTitle: get(howItWorks, ["sectionWhyItWorks", lang, "bigHeading"], ""),
    content1: get(howItWorks, ["sectionWhyItWorks", lang, "description"], ""),
    image: get(howItWorks, ["sectionWhyItWorks", "image"], ""),
    type: Array.isArray(
      get(howItWorks, ["sectionWhyItWorks", lang, "steps"], [])
    )
      ? get(howItWorks, ["sectionWhyItWorks", lang, "steps"], []).map(
          (item) => ({
            title: item.title || "",
            description: item.description || "",
          })
        )
      : [],
  };

  // Ready To Explore Section (Footer)
  const readyToExplore = {
    mainTitle: get(howItWorks, ["sectionFooter", lang, "bigHeading"], ""),
    content: get(howItWorks, ["sectionFooter", lang, "description"], ""),
    buttonText1: get(howItWorks, ["sectionFooter", lang, "buttonTitle1"], ""),
    buttonLink1: get(howItWorks, ["sectionFooter", lang, "buttonLink1"], ""),
    buttonText2: get(howItWorks, ["sectionFooter", lang, "buttonTitle2"], ""),
    buttonLink2: get(howItWorks, ["sectionFooter", lang, "buttonLink2"], ""),
    img: get(howItWorks, ["sectionFooter", "image"], ""),
  };

  // SEO Section
  const seo = {
    title: get(howItWorks, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription: get(
      howItWorks,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    linkcanonical: get(howItWorks, ["sectionSeo", "linkCanonical"], ""),
    metaogtitle: get(howItWorks, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(howItWorks, ["sectionSeo", "linkCanonical"], ""),
    metaogdescription: get(
      howItWorks,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    metaogimage: get(howItWorks, ["sectionFooter", "image"], ""),
  };

  const response = {
    howItWork: {
      poster,
      howItWork: howItWorkSection,
      assetInvestment,
      processOfBuying,
      technologiesFlow,
      companyLogo,
      whyItWorks,
      readyToExplore,
      seo,
    },
  };

  return res.json(response);
};
const HomeData = async (req, res) => {
  const { lang } = req.params;
  const home = await Home.findOne();
  const generalLogo = await GeneralLogo.findOne();
  // Build the mainWebsite response object according to the required structure and the Home model

  // Helper to safely get nested values with fallback
  const get = (obj, path, fallback = "") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? fallback
    );
  };
  const metaverseLists = await Metaverse.find({
    "sectionMetaverse.is_featured": true,
  })
    .populate("sectionMetaverse.chain")
    .populate("sectionMetaverse.category")
    .populate("sectionMetaverse.type")
    .sort({ published_at: -1 })
    .limit(3);
  const metaverseSlider = await Metaverse.find({
    "sectionMetaverse.is_featured": true,
  })
    .populate("sectionMetaverse.chain")
    .populate("sectionMetaverse.category")
    .populate("sectionMetaverse.type")
    .sort({ published_at: -1 })
    .limit(6);

  let investorsNfts = [];
  try {
    investorsNfts = await NFT.aggregate([{ $sample: { size: 12 } }]);
  } catch (e) {
    investorsNfts = [];
  }
  const PropertyType = {
    en: "Property Type",
    ar: "نوع العقار",
    it: "Tipo di proprietà",
    zh: "房产类型",
    ru: "Тип недвижимости",
  };
  // Poster Section
  const poster = {
    bgPoster:
      "https://developmentteam.nyc3.digitaloceanspaces.com/general/posterBottomLine.svg", // Static as per example
    posterGLobe:
      "https://developmentteam.nyc3.digitaloceanspaces.com/general/globePoster.svg", // Static as per example
    backgroundImage: get(home, ["sectionPoster", "backgroundImage"], ""), // Add background image from database
    contentPoster: get(home, ["sectionPoster", lang, "bigHeading"], ""),
    contentPoster2: get(home, ["sectionPoster", lang, "smallHeading"], ""),
    contentPoster3: get(home, ["sectionPoster", lang, "description"], ""),
    buttonPoster1: get(home, ["sectionPoster", lang, "buttonTitle1"], ""),
    buttonPoster2: get(home, ["sectionPoster", lang, "buttonTitle2"], ""),
    buttonPosterLink1: get(home, ["sectionPoster", lang, "buttonLink1"], ""),
    buttonPosterLink2: get(home, ["sectionPoster", lang, "buttonLink2"], ""),
    properties: metaverseLists
      ? metaverseLists.map((item, idx) => ({
          id: idx + 1,
          title: item.sectionMetaverse.title?.[lang] || "",
          type: item.sectionMetaverse.type?.label?.[lang] || "",
          slug: item.sectionMetaverse?.slug || "",
          typeTitle: PropertyType[lang] || "",
          description: item.sectionMetaverse.shortDescription?.[lang] || "",
          image: item.sectionMetaverse.thumbnail || "",
        }))
      : [],
    contectButton: get(home, ["sectionPoster", lang, "contactButton"], ""),
  };

  // Company Logo Section
  const companyLogo = {
    logos: Array.isArray(get(generalLogo, ["logos"], []))
      ? get(generalLogo, ["logos"], [])
      : [],
  };

  // Who We Are Section
  const whoWeAre = {
    title: get(home, ["sectionWhoWeAre", lang, "smallHeading"], ""),
    mainTitle: get(home, ["sectionWhoWeAre", lang, "bigHeading"], ""),
    content: get(home, ["sectionWhoWeAre", lang, "description"], ""),
    buttonText: get(home, ["sectionWhoWeAre", lang, "buttonTitle1"], ""),
    buttonLink: get(home, ["sectionWhoWeAre", lang, "buttonLink1"], ""),
  };

  // What You Trade Section
  const whatYouTrade = {
    title: get(home, ["sectionWhatYouCanTrade", lang, "smallHeading"], ""),
    mainTitle: get(home, ["sectionWhatYouCanTrade", lang, "bigHeading"], ""),
    content1: get(home, ["sectionWhatYouCanTrade", lang, "description"], ""),
    content2: get(home, ["sectionWhatYouCanTrade", lang, "listHeading"], ""),
    buttonText1: get(
      home,
      ["sectionWhatYouCanTrade", lang, "buttonTitle1"],
      ""
    ),
    buttonText2: get(
      home,
      ["sectionWhatYouCanTrade", lang, "buttonTitle2"],
      ""
    ),
    buttonLink1: get(home, ["sectionWhatYouCanTrade", lang, "buttonLink1"], ""),
    buttonLink2: get(home, ["sectionWhatYouCanTrade", lang, "buttonLink2"], ""),
    // Get 5 MetaverseCategory and 4 Metaverses in each category for "services" section
    services: await (async () => {
      // Get 5 categories (sorted by _id for consistency)
      const categories = await MetaverseCategory.find().limit(5);
      // For each category, get up to 4 metaverses in that category
      const result = [];
      for (const category of categories) {
        // Find up to 4 metaverses in this category
        const metaverses = await Metaverse.find({
          "sectionMetaverse.category": category._id,
          [`sectionMetaverse.title.${lang}`]: { $exists: true, $ne: "" },
        })
          .limit(4)
          .populate("sectionMetaverse.type");
        result.push({
          title: category.label?.[lang] || category.label?.en || "",
          service: metaverses.map((item, idx) => ({
            id: idx + 1,
            title: item.sectionMetaverse.title?.[lang] || "",
            type: item.sectionMetaverse.type?.label?.[lang] || "",
            slug: item.sectionMetaverse?.slug || "",
            typeTitle: PropertyType[lang] || "",
            description: item.sectionMetaverse.shortDescription?.[lang] || "",
            image: item.sectionMetaverse.thumbnail || "",
          })),
        });
      }
      return result;
    })(),
  };

  // How It Work Section
  const howItWork = {
    title: get(home, ["sectionHowItWorks", lang, "smallHeading"], ""),
    mainTitle: get(home, ["sectionHowItWorks", lang, "bigHeading"], ""),
    content: get(home, ["sectionHowItWorks", lang, "description"], ""),
    service: Array.isArray(get(home, ["sectionHowItWorks", lang, "steps"], []))
      ? get(home, ["sectionHowItWorks", lang, "steps"], []).map(
          (item, idx) => ({
            id: idx + 1,
            title: item.title || "",
            description: item.description || "",
            image: item.image || "",
          })
        )
      : [],
  };

  // Data Center Asset Section
  const dataCenterAsset = {
    title: get(home, ["sectionAIDataCenterAssets", lang, "smallHeading"], ""),
    mainTitle: get(home, ["sectionAIDataCenterAssets", lang, "bigHeading"], ""),
    mainDisc: get(
      home,
      ["sectionAIDataCenterAssets", lang, "shortDescription"],
      ""
    ),
    content1: get(home, ["sectionAIDataCenterAssets", lang, "description"], ""),
    content2: get(home, ["sectionAIDataCenterAssets", lang, "listHeading"], ""),
    image: get(home, ["sectionAIDataCenterAssets", "image"], ""),
    type: Array.isArray(
      get(home, ["sectionAIDataCenterAssets", lang, "list"], [])
    )
      ? get(home, ["sectionAIDataCenterAssets", lang, "list"], []).map(
          (item) => item.title || ""
        )
      : [],
    buttonText1: get(
      home,
      ["sectionAIDataCenterAssets", lang, "buttonTitle1"],
      ""
    ),
    buttonLink1: get(
      home,
      ["sectionAIDataCenterAssets", lang, "buttonLink1"],
      ""
    ),
    buttonText2: get(
      home,
      ["sectionAIDataCenterAssets", lang, "buttonTitle2"],
      ""
    ),
    buttonLink2: get(
      home,
      ["sectionAIDataCenterAssets", lang, "buttonLink2"],
      ""
    ),
  };

  // Asset Investment Section
  const assetInvestment = {
    mainTitle: get(
      home,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "bigHeading"],
      ""
    ),
    content: get(
      home,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "description"],
      ""
    ),
    buttonText1: get(
      home,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle1"],
      ""
    ),
    buttonLink1: get(
      home,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink1"],
      ""
    ),
    buttonText2: get(
      home,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle2"],
      ""
    ),
    buttonLink2: get(
      home,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink2"],
      ""
    ),
    // Get 2 random NFTs for investors1 and investors2
    investors1: investorsNfts[0]
      ? {
          icon: investorsNfts[0].image_url || "",
          title: investorsNfts[0].name || "",
          identifier: investorsNfts[0].identifier || "",
          contract: investorsNfts[0].contract || "",
          price:
            investorsNfts[0]?.priceData?.price?.value &&
            investorsNfts[0]?.priceData?.price?.currency
              ? investorsNfts[0].priceData.price.value / 1e18 +
                " " +
                investorsNfts[0].priceData.price.currency
              : "",
          image: investorsNfts[0].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
    investors2: investorsNfts[1]
      ? {
          icon: investorsNfts[1].image_url || "",
          title: investorsNfts[1].name || "",
          identifier: investorsNfts[1].identifier || "",
          contract: investorsNfts[1].contract || "",
          price:
            investorsNfts[1]?.priceData?.price?.value &&
            investorsNfts[1]?.priceData?.price?.currency
              ? investorsNfts[1].priceData.price.value / 1e18 +
                " " +
                investorsNfts[1].priceData.price.currency
              : "",
          image: investorsNfts[1].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
  };

  // NFT Section
  const NFTSection = {
    title: get(home, ["sectionLiveListings", lang, "smallHeading"], ""),
    mainTitle: get(home, ["sectionLiveListings", lang, "bigHeading"], ""),
    content: get(home, ["sectionLiveListings", lang, "description"], ""),
    buttonText1: get(home, ["sectionLiveListings", lang, "buttonTitle1"], ""),
    buttonLink1: get(home, ["sectionLiveListings", lang, "buttonLink1"], ""),
    buttonText2: get(home, ["sectionLiveListings", lang, "buttonTitle2"], ""),
    buttonLink2: get(home, ["sectionLiveListings", lang, "buttonLink2"], ""),
    NFTList1: Array.isArray(investorsNfts)
      ? investorsNfts.slice(0, 5).map((nft, idx) => ({
          id: idx + 1,
          icon: nft.image_url || "",
          title: nft.name || "",
          identifier: nft.identifier || "",
          contract: nft.contract || "",
          price:
            nft?.priceData?.price?.value && nft?.priceData?.price?.currency
              ? nft.priceData.price.value / 1e18 +
                " " +
                nft.priceData.price.currency
              : "",
          image: nft.image_url || "",
        }))
      : [],
    NFTList2: Array.isArray(investorsNfts)
      ? investorsNfts.slice(5, 10).map((nft, idx) => ({
          id: idx + 1,
          icon: nft.image_url || "",
          title: nft.name || "",
          identifier: nft.identifier || "",
          contract: nft.contract || "",
          price:
            nft?.priceData?.price?.value && nft?.priceData?.price?.currency
              ? nft.priceData.price.value / 1e18 +
                " " +
                nft.priceData.price.currency
              : "",
          image: nft.image_url || "",
        }))
      : [],
  };

  // Metaverse Integration Section
  const metaVerseIntegration = {
    title: get(home, ["sectionMetaverseIntegration", lang, "smallHeading"], ""),
    mainTitle: get(
      home,
      ["sectionMetaverseIntegration", lang, "bigHeading"],
      ""
    ),
    mainDisc: get(
      home,
      ["sectionMetaverseIntegration", lang, "listHeading"],
      ""
    ),
    content1: get(
      home,
      ["sectionMetaverseIntegration", lang, "description"],
      ""
    ),
    imagesDetails: Array.isArray(metaverseSlider)
      ? metaverseSlider.map((item, idx) => ({
          id: idx + 1,
          title:
            item.sectionMetaverse?.title?.[lang] ||
            item.sectionMetaverse?.title?.en ||
            "",
          type: PropertyType[lang] || "Property Type",
          typeContent:
            (item.sectionMetaverse?.type &&
              item.sectionMetaverse.type.label &&
              (item.sectionMetaverse.type.label[lang] ||
                item.sectionMetaverse.type.label.en)) ||
            "",
          icon: item.sectionMetaverse?.thumbnail || "",
          image1: item.sectionMetaverse?.thumbnail || "",
          image2: item.sectionMetaverse?.thumbnail || "",
        }))
      : [],
    type: Array.isArray(
      get(home, ["sectionMetaverseIntegration", lang, "list"], [])
    )
      ? get(home, ["sectionMetaverseIntegration", lang, "list"], []).map(
          (item) => item.title || ""
        )
      : [],
    buttonText1: get(
      home,
      ["sectionMetaverseIntegration", lang, "buttonTitle"],
      ""
    ),
    buttonLink1: get(
      home,
      ["sectionMetaverseIntegration", lang, "buttonLink"],
      ""
    ),
  };

  // Ready To Explore Section (Footer)
  const readyToExplore = {
    mainTitle: get(home, ["sectionFooter", lang, "bigHeading"], ""),
    content: get(home, ["sectionFooter", lang, "description"], ""),
    buttonText1: get(home, ["sectionFooter", lang, "buttonTitle1"], ""),
    buttonLink1: get(home, ["sectionFooter", lang, "buttonLink1"], ""),
    buttonText2: get(home, ["sectionFooter", lang, "buttonTitle2"], ""),
    buttonLink2: get(home, ["sectionFooter", lang, "buttonLink2"], ""),
    img: get(home, ["sectionFooter", "image"], ""),
  };

  // SEO Section
  const seo = {
    title: get(home, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription: get(home, ["sectionSeo", lang, "metaDescription"], ""),
    linkcanonical: get(home, ["sectionSeo", "linkCanonical"], ""),
    metaogtitle: get(home, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(home, ["sectionSeo", "linkCanonical"], ""),
    metaogdescription: get(home, ["sectionSeo", lang, "metaDescription"], ""),
    metaogimage: get(home, ["sectionSeo", "metaogimage"], ""),
  };

  const response = {
    mainWebsite: {
      poster,
      companyLogo,
      whoWeAre,
      whatYouTrade,
      howItWork,
      dataCenterAsset,
      assetInvestment,
      NFTSection,
      metaVerseIntegration,
      readyToExplore,
      seo,
    },
  };

  return res.json(response);
};
const ContactData = async (req, res) => {
  const { lang } = req.params;
  const contact = await Contact.findOne();
  // Build the aboutUs response object according to the required structure and the AboutUs model
  if (!contact) {
    return res.status(404).json({ error: "Contact data not found" });
  }
  // Helper to safely get nested values with fallback
  const get = (obj, path, fallback = "") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? fallback
    );
  };
  let investorsNfts = [];
  try {
    investorsNfts = await NFT.aggregate([{ $sample: { size: 12 } }]);
  } catch (e) {
    investorsNfts = [];
  }
  // Poster Section
  const poster = {
    bgPoster: "/en/images/posterBottomLine.svg",
    backgroundImage: ensureAbsoluteUrl(
      get(contact, ["sectionPoster", "backgroundImage"], "")
    ),
    contentPoster: get(contact, ["sectionPoster", lang, "smallHeading"], ""),
    contentPoster2: get(contact, ["sectionPoster", lang, "bigHeading"], ""),
    contentPoster3: get(contact, ["sectionPoster", lang, "description"], ""),
  };

  // Form Section
  const form = {
    name: get(contact, ["sectionForm", lang, "name"], ""),
    email: get(contact, ["sectionForm", lang, "email"], ""),
    subject: get(contact, ["sectionForm", lang, "subject"], ""),
    message: get(contact, ["sectionForm", lang, "message"], ""),
    buttonTitle: get(contact, ["sectionForm", lang, "buttonTitle"], ""),
    image: get(contact, ["sectionForm", "image"], ""),
  };

  // Join The Next Era Of Asset Investment Section
  const assetInvestment = {
    mainTitle: get(
      contact,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "bigHeading"],
      ""
    ),
    content: get(
      contact,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "description"],
      ""
    ),
    // Get 2 random NFTs for investors1 and investors2
    investors1: investorsNfts[0]
      ? {
          icon: investorsNfts[0].image_url || "",
          title: investorsNfts[0].name || "",
          identifier: investorsNfts[0].identifier || "",
          contract: investorsNfts[0].contract || "",
          price:
            investorsNfts[0]?.priceData?.price?.value &&
            investorsNfts[0]?.priceData?.price?.currency
              ? investorsNfts[0].priceData.price.value / 1e18 +
                " " +
                investorsNfts[0].priceData.price.currency
              : "",
          image: investorsNfts[0].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
    investors2: investorsNfts[1]
      ? {
          icon: investorsNfts[1].image_url || "",
          title: investorsNfts[1].name || "",
          identifier: investorsNfts[1].identifier || "",
          contract: investorsNfts[1].contract || "",
          price:
            investorsNfts[1]?.priceData?.price?.value &&
            investorsNfts[1]?.priceData?.price?.currency
              ? investorsNfts[1].priceData.price.value / 1e18 +
                " " +
                investorsNfts[1].priceData.price.currency
              : "",
          image: investorsNfts[1].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
    buttonText1: get(
      contact,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle1"],
      ""
    ),
    buttonLink1: get(
      contact,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink1"],
      ""
    ),
    buttonText2: get(
      contact,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle2"],
      ""
    ),
    buttonLink2: get(
      contact,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink2"],
      ""
    ),
  };

  const subjectList = get(contact, ["sectionFormSubject"], []);
  console.log(subjectList);
  const subjectListData = subjectList
    .map((item) => item?.[lang]?.title || "")
    .filter((title) => title);
  // Info Section
  const info = {
    addressTitle: get(contact, ["sectionInfo", lang, "addressTitle"], ""),
    address: get(contact, ["sectionInfo", lang, "address"], ""),
    emailTitle: get(contact, ["sectionInfo", lang, "emailTitle"], ""),
    email: get(contact, ["sectionInfo", lang, "email"], ""),
    phoneTitle: get(contact, ["sectionInfo", lang, "phoneTitle"], ""),
    phone: get(contact, ["sectionInfo", lang, "phone"], ""),
    addressicon: get(contact, ["sectionInfo", "addressicon"], ""),
    phoneicon: get(contact, ["sectionInfo", "phoneicon"], ""),
    emailicon: get(contact, ["sectionInfo", "emailicon"], ""),
  };

  // SEO Section
  const seo = {
    title: get(contact, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription: get(contact, ["sectionSeo", lang, "metaDescription"], ""),
    linkcanonical: get(contact, ["sectionSeo", "linkCanonical"], ""),
    metaogtitle: get(contact, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(contact, ["sectionSeo", "linkCanonical"], ""),
    metaogdescription: get(
      contact,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    metaogimage: get(contact, ["sectionFooter", "image"], ""),
  };

  const response = {
    contactUs: {
      poster,
      form,
      assetInvestment,
      subjectListData,
      info,
      seo,
    },
  };

  return res.json(response);
};
const FaqsData = async (req, res) => {
  const { lang } = req.params;
  const faqs = await Faqs.findOne();
  if (!faqs) {
    return res.status(404).json({ error: "Faqs data not found" });
  }
  const get = (obj, path, fallback = "") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? fallback
    );
  };
  let investorsNfts = [];
  try {
    investorsNfts = await NFT.aggregate([{ $sample: { size: 12 } }]);
  } catch (e) {
    investorsNfts = [];
  }
  // Poster Section
  const poster = {
    bgPoster: "/en/images/posterBottomLine.svg",
    contentPoster: get(faqs, ["sectionPoster", lang, "smallHeading"], ""),
    contentPoster2: get(faqs, ["sectionPoster", lang, "bigHeading"], ""),
    contentPoster3: get(faqs, ["sectionPoster", lang, "description"], ""),
  };
  // Faqs Section

  const faqsSection = Array.isArray(get(faqs, ["sectionFaqs", lang], []))
    ? get(faqs, ["sectionFaqs", lang], [])
        .filter((item) => (item.question || "").trim() !== "")
        .map((item, idx) => ({
          id: item._id || idx + 1,
          question: item.question || "",
          answer: item.answer || "",
        }))
    : [];
  // Join The Next Era Of Asset Investment Section
  const assetInvestment = {
    mainTitle: get(
      faqs,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "bigHeading"],
      ""
    ),
    content: get(
      faqs,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "description"],
      ""
    ),
    // Get 2 random NFTs for investors1 and investors2
    investors1: investorsNfts[0]
      ? {
          icon: investorsNfts[0].image_url || "",
          title: investorsNfts[0].name || "",
          identifier: investorsNfts[0].identifier || "",
          contract: investorsNfts[0].contract || "",
          price:
            investorsNfts[0]?.priceData?.price?.value &&
            investorsNfts[0]?.priceData?.price?.currency
              ? investorsNfts[0].priceData.price.value / 1e18 +
                " " +
                investorsNfts[0].priceData.price.currency
              : "",
          image: investorsNfts[0].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
    investors2: investorsNfts[1]
      ? {
          icon: investorsNfts[1].image_url || "",
          title: investorsNfts[1].name || "",
          identifier: investorsNfts[1].identifier || "",
          contract: investorsNfts[1].contract || "",
          price:
            investorsNfts[1]?.priceData?.price?.value &&
            investorsNfts[1]?.priceData?.price?.currency
              ? investorsNfts[1].priceData.price.value / 1e18 +
                " " +
                investorsNfts[1].priceData.price.currency
              : "",
          image: investorsNfts[1].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
    buttonText1: get(
      faqs,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle1"],
      ""
    ),
    buttonLink1: get(
      faqs,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink1"],
      ""
    ),
    buttonText2: get(
      faqs,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle2"],
      ""
    ),
    buttonLink2: get(
      faqs,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink2"],
      ""
    ),
  };
  // SEO Section
  const seo = {
    title: get(faqs, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription: get(faqs, ["sectionSeo", lang, "metaDescription"], ""),
    linkcanonical: get(faqs, ["sectionSeo", "linkCanonical"], ""),
    metaogtitle: get(faqs, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(faqs, ["sectionSeo", "linkCanonical"], ""),
    metaogdescription: get(faqs, ["sectionSeo", lang, "metaDescription"], ""),
    metaogimage: get(faqs, ["sectionFooter", "image"], ""),
  };
  const response = {
    faqs: {
      poster,
      faqsSection,
      assetInvestment,
      seo,
    },
  };

  return res.json(response);
};
const HelpSupportData = async (req, res) => {
  const { lang } = req.params;
  const helpSupport = await HelpSupport.findOne();
  if (!helpSupport) {
    return res.status(404).json({ error: "Help Support data not found" });
  }
  const get = (obj, path, fallback = "") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? fallback
    );
  };

  // Poster Section
  const poster = {
    bgPoster: "/en/images/posterBottomLine.svg",
    contentPoster: get(
      helpSupport,
      ["sectionPoster", lang, "smallHeading"],
      ""
    ),
    contentPoster2: get(helpSupport, ["sectionPoster", lang, "bigHeading"], ""),
    contentPoster3: get(
      helpSupport,
      ["sectionPoster", lang, "description"],
      ""
    ),
  };
  // Faqs Section

  const sectionRecentQuestions = Array.isArray(
    get(helpSupport, ["sectionRecentQuestions", lang], [])
  )
    ? get(helpSupport, ["sectionRecentQuestions", lang], [])
        .filter((item) => (item.title || "").trim() !== "")
        .map((item, idx) => ({
          id: item._id || idx + 1,
          title: item.title || "",
          description: item.description || "",
          buttonTitle: item.buttonTitle || "",
          buttonLink: item.buttonLink || "",
        }))
    : [];
  // Join The Next Era Of Asset Investment Section
  const sectionPageHeading = {
    mainTitle: get(
      helpSupport,
      ["sectionPageHeading", lang, "smallHeading"],
      ""
    ),
    content: get(helpSupport, ["sectionPageHeading", lang, "bigHeading"], ""),
  };
  // SEO Section
  const seo = {
    title: get(helpSupport, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription: get(
      helpSupport,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    linkcanonical: get(helpSupport, ["sectionSeo", "linkCanonical"], ""),
    metaogtitle: get(helpSupport, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(helpSupport, ["sectionSeo", "linkCanonical"], ""),
    metaogdescription: get(
      helpSupport,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    metaogimage: get(helpSupport, ["sectionFooter", "image"], ""),
  };
  const response = {
    helpSupport: {
      poster,
      sectionRecentQuestions,
      sectionPageHeading,
      seo,
    },
  };

  return res.json(response);
};
const PrivacyPolicyData = async (req, res) => {
  const { lang } = req.params;
  const privacyPolicy = await PrivacyPolicy.findOne();
  if (!privacyPolicy) {
    return res.status(404).json({ error: "Privacy Policy data not found" });
  }
  const get = (obj, path, fallback = "") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? fallback
    );
  };

  // Poster Section
  const poster = {
    bgPoster: "/en/images/posterBottomLine.svg",
    contentPoster: get(
      privacyPolicy,
      ["sectionPoster", lang, "smallHeading"],
      ""
    ),
    contentPoster2: get(
      privacyPolicy,
      ["sectionPoster", lang, "bigHeading"],
      ""
    ),
    contentPoster3: get(
      privacyPolicy,
      ["sectionPoster", lang, "description"],
      ""
    ),
  };

  // Section Page
  const sectionPage = {
    content: get(privacyPolicy, ["sectionPage", lang, "description"], ""),
  };
  // SEO Section
  const seo = {
    title: get(privacyPolicy, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription: get(
      privacyPolicy,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    linkcanonical: get(privacyPolicy, ["sectionSeo", "linkCanonical"], ""),
    metaogtitle: get(privacyPolicy, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(privacyPolicy, ["sectionSeo", "linkCanonical"], ""),
    metaogdescription: get(
      privacyPolicy,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    metaogimage: get(privacyPolicy, ["sectionFooter", "image"], ""),
  };
  const response = {
    privacyPolicy: {
      poster,
      sectionPage,
      seo,
    },
  };

  return res.json(response);
};
const TermsOfUseData = async (req, res) => {
  const { lang } = req.params;
  const termsOfUse = await TermsOfUse.findOne();
  if (!termsOfUse) {
    return res.status(404).json({ error: "Terms Of Use data not found" });
  }
  const get = (obj, path, fallback = "") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? fallback
    );
  };

  // Poster Section
  const poster = {
    bgPoster: "/en/images/posterBottomLine.svg",
    contentPoster: get(termsOfUse, ["sectionPoster", lang, "smallHeading"], ""),
    contentPoster2: get(termsOfUse, ["sectionPoster", lang, "bigHeading"], ""),
    contentPoster3: get(termsOfUse, ["sectionPoster", lang, "description"], ""),
  };
  // Section Page
  const sectionPage = {
    content: get(termsOfUse, ["sectionPage", lang, "description"], ""),
  };

  // SEO Section
  const seo = {
    title: get(termsOfUse, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription: get(
      termsOfUse,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    linkcanonical: get(termsOfUse, ["sectionSeo", "linkCanonical"], ""),
    metaogtitle: get(termsOfUse, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(termsOfUse, ["sectionSeo", "linkCanonical"], ""),
    metaogdescription: get(
      termsOfUse,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    metaogimage: get(termsOfUse, ["sectionFooter", "image"], ""),
  };
  const response = {
    termsOfUse: {
      poster,
      sectionPage,
      seo,
    },
  };

  return res.json(response);
};
const BlogPageData = async (req, res) => {
  const { lang } = req.params;
  const blogPage = await BlogPage.findOne();
  if (!blogPage) {
    return res.status(404).json({ error: "Blog Page data not found" });
  }
  const get = (obj, path, fallback = "") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? fallback
    );
  };
  let investorsNfts = [];
  try {
    investorsNfts = await NFT.aggregate([{ $sample: { size: 12 } }]);
  } catch (e) {
    investorsNfts = [];
  }

  // Fetch all categories
  const categories = await BlogPostCategory.find();
  const categoryArray = await Promise.all(
    categories.map(async (cat) => {
      const postCount = await BlogPost.countDocuments({ category: cat._id });
      return {
        _id: cat._id,
        label:
          cat.label && cat.label[lang] ? cat.label[lang] : cat.label?.en || "",
        slug: cat.slug,
        count: postCount,
      };
    })
  );
  const category = {
    categoryHeading: get(
      blogPage,
      ["sectionPage", lang, "categoryHeading"],
      ""
    ),
    categoryArray,
  };
  // Get recent 4 blog posts with title, thumbnail, and category name
  const recentBlogPostsRaw = await BlogPost.find({})
    .sort({ published_at: -1 })
    .limit(4)
    .populate("category");

  const recentBlogPosts = recentBlogPostsRaw.map((post) => ({
    title: post.title && post.title[lang],
    thumbnail: post.thumbnail || "",
    slug: post.slug || "",
    categoryName:
      post.category && post.category.label
        ? post.category.label[lang] || post.category.label.en || ""
        : "",
  }));

  // Recent Post Section
  const recentPost = {
    recentPostHeading: get(
      blogPage,
      ["sectionPage", lang, "recentPostHeading"],
      ""
    ),
    recentBlogPosts,
  };

  // Get all tags used in blog posts, count their usage, and return top 10 popular tags with name and slug

  // Aggregate tag usage counts
  const tagUsage = await BlogPost.aggregate([
    { $unwind: "$tags" },
    { $group: { _id: "$tags", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 10 },
  ]);
  // Fetch tag details for the most popular tags
  const tagIds = tagUsage.map((t) => t._id);
  const tags = await BlogPostTag.find({ _id: { $in: tagIds } });
  // Map tag details to name and slug, preserving order by usage
  const populerTags = tagUsage
    .map((tu) => {
      const tag = tags.find((tag) => tag._id.toString() === tu._id.toString());
      return tag
        ? {
            name:
              tag.label && tag.label[lang]
                ? tag.label[lang]
                : tag.label?.en || "",
            slug: tag.slug,
          }
        : null;
    })
    .filter(Boolean);
  // Popular Tags Section
  const popularTags = {
    popularTagsHeading: get(
      blogPage,
      ["sectionPage", lang, "popularTagsHeading"],
      ""
    ),
    populerTags,
  };

  const loadMoreButton = {
    loadMoreButton: get(blogPage, ["sectionPage", lang, "loadMoreButton"], ""),
  };
  // Join The Next Era Of Asset Investment Section
  const assetInvestment = {
    mainTitle: get(
      blogPage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "bigHeading"],
      ""
    ),
    content: get(
      blogPage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "description"],
      ""
    ),
    investors1: investorsNfts[0]
      ? {
          icon: investorsNfts[0].image_url || "",
          title: investorsNfts[0].name || "",
          identifier: investorsNfts[0].identifier || "",
          contract: investorsNfts[0].contract || "",
          price:
            investorsNfts[0]?.priceData?.price?.value &&
            investorsNfts[0]?.priceData?.price?.currency
              ? investorsNfts[0].priceData.price.value / 1e18 +
                " " +
                investorsNfts[0].priceData.price.currency
              : "",
          image: investorsNfts[0].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
    investors2: investorsNfts[1]
      ? {
          icon: investorsNfts[1].image_url || "",
          title: investorsNfts[1].name || "",
          identifier: investorsNfts[1].identifier || "",
          contract: investorsNfts[1].contract || "",
          price:
            investorsNfts[1]?.priceData?.price?.value &&
            investorsNfts[1]?.priceData?.price?.currency
              ? investorsNfts[1].priceData.price.value / 1e18 +
                " " +
                investorsNfts[1].priceData.price.currency
              : "",
          image: investorsNfts[1].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
    buttonText1: get(
      blogPage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle1"],
      ""
    ),
    buttonLink1: get(
      blogPage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink1"],
      ""
    ),
    buttonText2: get(
      blogPage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle2"],
      ""
    ),
    buttonLink2: get(
      blogPage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink2"],
      ""
    ),
  };
  // SEO Section
  const seo = {
    title: get(blogPage, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription: get(blogPage, ["sectionSeo", lang, "metaDescription"], ""),
    linkcanonical: get(blogPage, ["sectionSeo", "linkCanonical"], ""),
    metaogtitle: get(blogPage, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(blogPage, ["sectionSeo", "linkCanonical"], ""),
    metaogdescription: get(
      blogPage,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    metaogimage: get(blogPage, ["sectionFooter", "image"], ""),
  };
  const response = {
    blogPage: {
      backgroundImage: ensureAbsoluteUrl(
        get(blogPage, ["sectionPoster", "backgroundImage"], "")
      ),
      category,
      recentPost,
      popularTags,
      loadMoreButton,
      assetInvestment,
      seo,
    },
  };

  return res.json(response);
};
const BlogsData = async (req, res) => {
  try {
    // Blog posts with load more and filter by category and tags
    const { lang } = req.params;
    let { category, tags, page = 1, limit = 3 } = req.query;

    page = parseInt(page) || 1;
    limit = parseInt(limit) * page || 3;

    // Build query
    let query = {};
    // Only fetch posts that have content in the requested language
    query["content.en"] = { $exists: true, $ne: "" };

    if (category) {
      // Accept either category _id or slug
      // Try to resolve slug to _id if not an ObjectId

      if (mongoose.Types.ObjectId.isValid(category)) {
        query.category = category;
      } else {
        const catDoc = await BlogPostCategory.findOne({ slug: category });
        if (catDoc) {
          query.category = catDoc._id;
        } else {
          // If category not found, return empty result
          return res.json({
            data: [],
            pagination: {
              currentPage: page,
              hasNextPage: page * 3 < total,
              hasPrevPage: page > 1,
              nextPage: page + 1,
              prevPage: page - 1,
              totalPages: Math.ceil(total / 3),
              totalItems: total,
              itemsPerPage: limit,
            },
          });
        }
      }
    }

    if (tags) {
      // tags can be a comma-separated list of tag slugs or ids
      let tagArr = tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      // Try to resolve slugs to _ids
      const tagDocs = await BlogPostTag.find({
        $or: [
          { slug: { $in: tagArr } },
          {
            _id: {
              $in: tagArr.filter((t) => mongoose.Types.ObjectId.isValid(t)),
            },
          },
        ],
      });
      const tagIds = tagDocs.map((t) => t._id);
      if (tagIds.length > 0) {
        query.tags = { $in: tagIds };
      } else {
        // If no tags found, return empty result
        return res.json({
          blog: [],
          pagination: {
            currentPage: page,
            hasNextPage: page * 3 < total,
            hasPrevPage: page > 1,
            nextPage: page + 1,
            prevPage: page - 1,
            totalPages: Math.ceil(total / 3),
            totalItems: total,
            itemsPerPage: limit,
          },
        });
      }
    }

    // Fetch paginated blog posts
    const blogs = await BlogPost.find(query)
      .populate("author", "name")
      .populate("category")
      .populate("tags")
      .sort({ published_at: -1 })
      .limit(limit);

    const total = await BlogPost.countDocuments(query);

    // Format blogs for frontend (with language fallback)
    const formattedBlogs = blogs.map((post) => {
      const title = post.title?.[lang];
      const short_description = post.short_description?.[lang];

      return {
        _id: post._id,
        title,
        slug: post.slug || "",
        short_description,
        thumbnail: post.thumbnail || "",
        author: post.author
          ? {
              _id: post.author._id,
              name: post.author?.name?.[lang],
            }
          : { _id: null, name: "" },
        published_at: post.published_at
          ? dayjs(post.published_at).format("DD MMM YYYY")
          : "",
        category: post.category
          ? {
              _id: post.category._id,
              label: post.category.label?.[lang],
              slug: post.category.slug || "",
            }
          : { _id: null, label: "", slug: "" },
        tags: post.tags?.length
          ? post.tags.map((tag) => ({
              _id: tag._id,
              label: tag.label?.[lang],
              slug: tag.slug || "",
            }))
          : [],
      };
    });

    res.json({
      blogPosts: formattedBlogs,
      pagination: {
        currentPage: page,
        hasNextPage: page * 3 < total,
        hasPrevPage: page > 1,
        nextPage: page + 1,
        prevPage: page - 1,
        totalPages: Math.ceil(total / 3),
        totalItems: total,
        itemsPerPage: limit,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching blogs", error: error.message });
  }
};
const BlogsDetailData = async (req, res) => {
  const { lang, slug } = req.params;
  const blog = await BlogPost.findOne({ slug })
    .populate("author", "name")
    .populate("category")
    .populate("tags");
  if (!blog) {
    return res.status(404).json({ error: "Blog not found" });
  }

  const get = (obj, path, fallback = "") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? fallback
    );
  };
  const formattedBlog = {
    _id: blog._id,
    title: blog.title?.[lang],
    slug: blog.slug,
    short_description: blog.short_description?.[lang],
    thumbnail: blog.thumbnail,
    author: blog.author
      ? {
          _id: blog.author._id,
          name: blog.author?.name?.[lang],
        }
      : { _id: null, name: "" },
    published_at: blog.published_at
      ? dayjs(blog.published_at).format("DD MMM YYYY")
      : "",
    category: blog.category
      ? {
          _id: blog.category._id,
          label: blog.category.label?.[lang],
          slug: blog.category.slug || "",
        }
      : { _id: null, label: "", slug: "" },
    tags: blog.tags?.length
      ? blog.tags.map((tag) => ({
          _id: tag._id,
          label: tag.label?.[lang],
          slug: tag.slug || "",
        }))
      : [],
    content: blog.content?.[lang],
  };

  const seo = {
    title: get(blog, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription: get(blog, ["sectionSeo", lang, "metaDescription"], ""),
    linkcanonical: get(blog, ["sectionSeo", "linkCanonical"], ""),
    metaogtitle: get(blog, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(blog, ["sectionSeo", "linkCanonical"], ""),
    metaogdescription: get(blog, ["sectionSeo", lang, "metaDescription"], ""),
    metaogimage: get(blog, ["sectionFooter", "image"], ""),
  };
  const response = {
    blog: formattedBlog,
    seo,
  };
  return res.json(response);
};
const MetaversePageData = async (req, res) => {
  const { lang } = req.params;
  const metaversePage = await MetaversePage.findOne();
  if (!metaversePage) {
    return res.status(404).json({ error: "Metaverse Page data not found" });
  }
  const get = (obj, path, fallback = "") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? fallback
    );
  };
  let investorsNfts = [];
  try {
    investorsNfts = await NFT.aggregate([{ $sample: { size: 12 } }]);
  } catch (e) {
    investorsNfts = [];
  }
  // Fetch all categories
  const categories_db = await MetaverseCategory.find();
  const categories = await Promise.all(
    categories_db.map(async (cat) => {
      return {
        _id: cat._id,
        title:
          cat.label && cat.label[lang] ? cat.label[lang] : cat.label?.en || "",
        slug: cat.slug,
      };
    })
  );
  const metaverseCategories = {
    title: get(
      metaversePage,
      ["sectionPage", lang, "filterCategoryHeading"],
      ""
    ),
    categories,
  };

  // Fetch all chains
  const chains_db = await MetaverseChain.find();
  const chains = await Promise.all(
    chains_db.map(async (chain) => {
      return {
        _id: chain._id,
        title:
          chain.label && chain.label[lang]
            ? chain.label[lang]
            : chain.label?.en || "",
        slug: chain.slug,
      };
    })
  );
  const metaverseChains = {
    title: get(metaversePage, ["sectionPage", lang, "filterChainHeading"], ""),
    chains,
  };

  const loadMoreButton = get(
    metaversePage,
    ["sectionPage", lang, "loadMoreButton"],
    ""
  );
  const searchTitle = get(
    metaversePage,
    ["sectionPage", lang, "searchTitle"],
    ""
  );
  const searchPlaceholder = get(
    metaversePage,
    ["sectionPage", lang, "searchInputPlaceholder"],
    ""
  );
  // Join The Next Era Of Asset Investment Section
  const assetInvestment = {
    mainTitle: get(
      metaversePage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "bigHeading"],
      ""
    ),
    content: get(
      metaversePage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "description"],
      ""
    ),
    // Get 2 random NFTs for investors1 and investors2
    investors1: investorsNfts[0]
      ? {
          icon: investorsNfts[0].image_url || "",
          title: investorsNfts[0].name || "",
          identifier: investorsNfts[0].identifier || "",
          contract: investorsNfts[0].contract || "",
          price:
            investorsNfts[0]?.priceData?.price?.value &&
            investorsNfts[0]?.priceData?.price?.currency
              ? investorsNfts[0].priceData.price.value / 1e18 +
                " " +
                investorsNfts[0].priceData.price.currency
              : "",
          image: investorsNfts[0].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
    investors2: investorsNfts[1]
      ? {
          icon: investorsNfts[1].image_url || "",
          title: investorsNfts[1].name || "",
          identifier: investorsNfts[1].identifier || "",
          contract: investorsNfts[1].contract || "",
          price:
            investorsNfts[1]?.priceData?.price?.value &&
            investorsNfts[1]?.priceData?.price?.currency
              ? investorsNfts[1].priceData.price.value / 1e18 +
                " " +
                investorsNfts[1].priceData.price.currency
              : "",
          image: investorsNfts[1].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
    buttonText1: get(
      metaversePage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle1"],
      ""
    ),
    buttonLink1: get(
      metaversePage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink1"],
      ""
    ),
    buttonText2: get(
      metaversePage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle2"],
      ""
    ),
    buttonLink2: get(
      metaversePage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink2"],
      ""
    ),
  };
  // SEO Section
  const seo = {
    title: get(metaversePage, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription: get(
      metaversePage,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    linkcanonical: get(metaversePage, ["sectionSeo", "linkCanonical"], ""),
    metaogtitle: get(metaversePage, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(metaversePage, ["sectionSeo", "linkCanonical"], ""),
    metaogdescription: get(
      metaversePage,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    metaogimage: get(metaversePage, ["sectionFooter", "image"], ""),
  };
  const response = {
    exploreMetaverse: {
      metaversePage: {
        backgroundImage: ensureAbsoluteUrl(
          get(metaversePage, ["sectionPoster", "backgroundImage"], "")
        ),
        searchTitle,
        searchPlaceholder,
        loadMoreButton,
        metaverseCategories,
        metaverseChains,
        assetInvestment,
        seo,
      },
    },
  };

  return res.json(response);
};
const MetaverseData = async (req, res) => {
  try {
    const { lang } = req.params;
    let { categories, chains, page = 1, search = "", limit = 12 } = req.query;

    page = parseInt(page) || 1;
    limit = parseInt(limit) * page || 12;
    const skip = (page - 1) * limit;

    // Base query: language content must exist
    const baseQuery = {
      [`sectionMetaverse.title.${lang}`]: {
        $exists: true,
        $ne: "",
        $regex: search,
        $options: "i",
      },
    };

    const orConditions = [];

    // ✅ Handle chain filter
    if (chains) {
      const chainArr = chains
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const chainObjectIds = chainArr.filter((t) =>
        mongoose.Types.ObjectId.isValid(t)
      );
      const chainSlugs = chainArr.filter(
        (t) => !mongoose.Types.ObjectId.isValid(t)
      );
      let chainIds = [...chainObjectIds];

      if (chainSlugs.length > 0) {
        const chainDocs = await MetaverseChain.find({
          slug: { $in: chainSlugs },
        });
        chainIds.push(...chainDocs.map((doc) => doc._id.toString()));
      }

      if (chainIds.length > 0) {
        orConditions.push({ "sectionMetaverse.chain": { $in: chainIds } });
      }
    }

    // ✅ Handle category filter
    if (categories) {
      const categoryArr = categories
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const categoryObjectIds = categoryArr.filter((t) =>
        mongoose.Types.ObjectId.isValid(t)
      );
      const categorySlugs = categoryArr.filter(
        (t) => !mongoose.Types.ObjectId.isValid(t)
      );
      let categoryIds = [...categoryObjectIds];

      if (categorySlugs.length > 0) {
        const categoryDocs = await MetaverseCategory.find({
          slug: { $in: categorySlugs },
        });
        categoryIds.push(...categoryDocs.map((doc) => doc._id.toString()));
      }

      if (categoryIds.length > 0) {
        orConditions.push({
          "sectionMetaverse.category": { $in: categoryIds },
        });
      }
    }

    // ✅ Combine with $or if needed
    const finalQuery =
      orConditions.length > 0 ? { ...baseQuery, $or: orConditions } : baseQuery;

    // Fetch data
    const metaverseLists = await Metaverse.find(finalQuery)
      .populate("sectionMetaverse.chain")
      .populate("sectionMetaverse.category")
      .populate("sectionMetaverse.type")
      .sort({ published_at: -1 })
      .limit(limit);

    const total = await Metaverse.countDocuments(finalQuery);

    const metaverseList = metaverseLists.map((post) => {
      const meta = post.sectionMetaverse || {};
      return {
        id: post._id,
        title: meta.title?.[lang] || "",
        slug: meta.slug || "",
        description: meta.shortDescription?.[lang] || "",
        image: meta.thumbnail || "",
        typeTitle: meta.type?.label?.[lang] || "",
        chainTitle: meta.chain?.label?.[lang] || "",
        categoryTitle: meta.category?.label?.[lang] || "",
      };
    });

    res.json({
      metaverseList,
      pagination: {
        currentPage: page,
        hasNextPage: page * 12 < total,
        hasPrevPage: page > 1,
        nextPage: page + 1,
        prevPage: page - 1,
        totalPages: Math.ceil(total / 12),
        totalItems: total,
        itemsPerPage: limit,
      },
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Error fetching metaverse", error: error.message });
  }
};
const MetaverseDetailData = async (req, res) => {
  const { lang, slug } = req.params;
  const metaverse = await Metaverse.findOne({
    "sectionMetaverse.slug": slug,
  })
    .populate("sectionMetaverse.chain")
    .populate("sectionMetaverse.category")
    .populate("sectionMetaverse.type");
  if (!metaverse) {
    return res.status(404).json({ error: "Metaverse not found" });
  }
  function splitTitleIntoThreeParts(title) {
    const words = title.trim().split(" ");
    const total = words.length;

    // Split positions
    const split1 = Math.ceil(total / 3);
    const split2 = Math.ceil((total * 2) / 3);

    const title1 = words.slice(0, split1).join(" ");
    const title2 = words.slice(split1, split2).join(" ");
    const title3 = words.slice(split2).join(" ");

    return { title1, title2, title3 };
  }
  function splitTitleIntoTwoParts(title) {
    const words = title.trim().split(" ");
    const total = words.length;

    const split = Math.ceil(total / 2);

    const title1 = words.slice(0, split).join(" ");
    const title2 = words.slice(split).join(" ");

    return { title1, title2 };
  }
  const get = (obj, path, fallback = "") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? fallback
    );
  };

  const formattedMetaverse = {
    slug: metaverse.sectionMetaverse.slug || "",
    posters: {
      title1: splitTitleIntoThreeParts(
        get(metaverse, ["sectionPoster", "bigHeading", lang], "")
      ).title1,
      title2: splitTitleIntoThreeParts(
        get(metaverse, ["sectionPoster", "bigHeading", lang], "")
      ).title2,
      title3: splitTitleIntoThreeParts(
        get(metaverse, ["sectionPoster", "bigHeading", lang], "")
      ).title3,
      description: get(metaverse, ["sectionPoster", "description", lang], ""),
      buttonText: get(metaverse, ["sectionPoster", "buttonTitle", lang], ""),
      buttonUrl: get(metaverse, ["sectionPoster", "buttonLink"], ""),
      details: [
        {
          title: get(metaverse, ["sectionPoster", "dataCenterTitle", lang], ""),
          value: get(metaverse, ["sectionPoster", "dataCenterValue", lang], ""),
        },
        {
          title: get(
            metaverse,
            ["sectionPoster", "concurrentUsersTitle", lang],
            ""
          ),
          value: get(
            metaverse,
            ["sectionPoster", "concurrentUsersValue", lang],
            ""
          ),
        },
        {
          title: get(
            metaverse,
            ["sectionPoster", "enterprisePartnersTitle", lang],
            ""
          ),
          value: get(
            metaverse,
            ["sectionPoster", "enterprisePartnersValue", lang],
            ""
          ),
        },
      ],
      image: get(metaverse, ["sectionPoster", "image"], ""),
      imageSubText: get(
        metaverse,
        ["sectionPoster", "imageBottomTitle", lang],
        ""
      ),
      imageSubButton: get(
        metaverse,
        ["sectionPoster", "imageBottomButton", lang],
        ""
      ),
      imageSubButtonUrl: get(
        metaverse,
        ["sectionPoster", "imageBottomButtonLink"],
        ""
      ),
    },
    journey: {
      title1: splitTitleIntoThreeParts(
        get(metaverse, ["sectionYourJourneyStartsHere", "title", lang], "")
      ).title1,
      title2: splitTitleIntoThreeParts(
        get(metaverse, ["sectionYourJourneyStartsHere", "title", lang], "")
      ).title2,
      title3: splitTitleIntoThreeParts(
        get(metaverse, ["sectionYourJourneyStartsHere", "title", lang], "")
      ).title3,
      description: get(
        metaverse,
        ["sectionYourJourneyStartsHere", "description", lang],
        ""
      ),
      buttonText: get(
        metaverse,
        ["sectionYourJourneyStartsHere", "buttonTitle", lang],
        ""
      ),
      buttonUrl: get(
        metaverse,
        ["sectionYourJourneyStartsHere", "buttonLink"],
        ""
      ),
      img: get(metaverse, ["sectionYourJourneyStartsHere", "image"], ""),
    },
    glimpseIntoJourney: {
      title1: splitTitleIntoThreeParts(
        get(metaverse, ["sectionFromLoginToOwnership", "title", lang], "")
      ).title1,
      title2: splitTitleIntoThreeParts(
        get(metaverse, ["sectionFromLoginToOwnership", "title", lang], "")
      ).title2,
      title3: splitTitleIntoThreeParts(
        get(metaverse, ["sectionFromLoginToOwnership", "title", lang], "")
      ).title3,
      journeryList: [
        {
          id: "1.",
          title: get(
            metaverse,
            ["sectionFromLoginToOwnership", "list", 0, "title", lang],
            ""
          ),
        },
        {
          id: "2.",
          title: get(
            metaverse,
            ["sectionFromLoginToOwnership", "list", 1, "title", lang],
            ""
          ),
        },
        {
          id: "3.",
          title: get(
            metaverse,
            ["sectionFromLoginToOwnership", "list", 2, "title", lang],
            ""
          ),
        },
        {
          id: "4.",
          title: get(
            metaverse,
            ["sectionFromLoginToOwnership", "list", 3, "title", lang],
            ""
          ),
        },
        {
          id: "5.",
          title: get(
            metaverse,
            ["sectionFromLoginToOwnership", "list", 4, "title", lang],
            ""
          ),
        },
      ],
      img: get(metaverse, ["sectionFromLoginToOwnership", "image"], ""),
    },
    video: {
      title1: splitTitleIntoTwoParts(
        get(metaverse, ["sectionVideoPreview", "title", lang], "")
      ).title1,
      title2: splitTitleIntoTwoParts(
        get(metaverse, ["sectionVideoPreview", "title", lang], "")
      ).title2,
      img: get(metaverse, ["sectionVideoPreview", "thumbnail"], ""),
      videoUrl: get(metaverse, ["sectionVideoPreview", "videoLink"], ""),
      playIcon: "/en/playIcon.png",
    },
    experienceFuture: {
      title: get(
        metaverse,
        ["sectionReadyToExperienceTheFuture", "title", lang],
        ""
      ),
      description: get(
        metaverse,
        ["sectionReadyToExperienceTheFuture", "description", lang],
        ""
      ),
      buttonText: get(
        metaverse,
        ["sectionReadyToExperienceTheFuture", "buttonTitle", lang],
        ""
      ),
      buttonUrl: get(
        metaverse,
        ["sectionReadyToExperienceTheFuture", "buttonLink"],
        ""
      ),
    },
    investors: {
      title1: splitTitleIntoTwoParts(
        get(metaverse, ["sectionMetaverseIntegration", "title", lang], "")
      ).title1,
      title2: splitTitleIntoTwoParts(
        get(metaverse, ["sectionMetaverseIntegration", "title", lang], "")
      ).title2,
      description: get(
        metaverse,
        ["sectionMetaverseIntegration", "description", lang],
        ""
      ),
      titleImg: get(
        metaverse,
        ["sectionMetaverseIntegration", "designedForVisionaryInvestorsImage"],
        ""
      ),
      buttonText: "",
      buttonUrl: "",
      posterImage: get(metaverse, ["sectionMetaverseIntegration", "image"], ""),
      topRight: {
        title: get(
          metaverse,
          ["sectionMetaverseIntegration", "investorSatisfiedTitle", lang],
          ""
        ),
        value: get(
          metaverse,
          ["sectionMetaverseIntegration", "investorSatisfiedValue", lang],
          ""
        ),
      },
      bottomLeft: {
        title: get(
          metaverse,
          ["sectionMetaverseIntegration", "investorBehindThisTitle", lang],
          ""
        ),
        list: [
          {
            img: get(
              metaverse,
              ["sectionMetaverseIntegration", "investorBehindThisImage1"],
              ""
            ),
          },
          {
            img: get(
              metaverse,
              ["sectionMetaverseIntegration", "investorBehindThisImage2"],
              ""
            ),
          },
        ],
      },
    },
  };

  const seo = {
    title: get(metaverse, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription: get(
      metaverse,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    linkcanonical: get(metaverse, ["sectionSeo", "linkCanonical"], ""),
    metaogtitle: get(metaverse, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(metaverse, ["sectionSeo", "linkCanonical"], ""),
    metaogdescription: get(
      metaverse,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    metaogimage: get(metaverse, ["sectionFooter", "image"], ""),
  };

  const response = {
    exploreMetaverseDetail: formattedMetaverse,
    seo,
  };
  return res.json(response);
};
const NftPageData = async (req, res) => {
  const { lang } = req.params;
  const nftPage = await NftPage.findOne();
  if (!nftPage) {
    return res.status(404).json({ error: "Nft Page data not found" });
  }
  const get = (obj, path, fallback = "") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? fallback
    );
  };
  let investorsNfts = [];
  try {
    investorsNfts = await NFT.aggregate([{ $sample: { size: 12 } }]);
  } catch (e) {
    investorsNfts = [];
  }
  // Fetch all categories
  const records = await TraitCategory.find();
  const categoryMap = new Map();

  for (const record of records) {
    const counts = record.traits?.counts;

    if (!counts) continue;

    for (const [category, subObject] of Object.entries(counts)) {
      const subList = Object.entries(subObject).map(([name, count]) => ({
        name,
        count,
      }));

      if (!categoryMap.has(category)) {
        categoryMap.set(category, subList);
      } else {
        const existingSubs = categoryMap.get(category);

        subList.forEach((newSub) => {
          const match = existingSubs.find((s) => s.name === newSub.name);
          if (match) {
            match.count += newSub.count;
          } else {
            existingSubs.push(newSub);
          }
        });

        categoryMap.set(category, existingSubs);
      }
    }
  }
  const categories = Array.from(categoryMap.entries()).map(
    ([category, subcategories]) => ({
      category,
      subcategories,
    })
  );

  const nftCategories = {
    title: get(nftPage, ["sectionPage", lang, "filterCategoryHeading"], ""),
    categories,
  };

  // Fetch all chains
  // const chains_db = await MetaverseChain.find();
  // const chains = await Promise.all(
  //   chains_db.map(async (chain) => {
  //     return {
  //       _id: chain._id,
  //       title:
  //         chain.label && chain.label[lang]
  //           ? chain.label[lang]
  //           : chain.label?.en || "",
  //       slug: chain.slug,
  //     };
  //   })
  // );
  const chains = [
    {
      _id: "0",
      title: "Ethereum (ETH)",
      slug: "ethereum",
    },
  ];
  const nftChains = {
    title: get(nftPage, ["sectionPage", lang, "filterChainHeading"], ""),
    chains,
  };

  const loadMoreButton = get(
    nftPage,
    ["sectionPage", lang, "loadMoreButton"],
    ""
  );
  const searchTitle = get(nftPage, ["sectionPage", lang, "searchTitle"], "");
  const searchPlaceholder = get(
    nftPage,
    ["sectionPage", lang, "searchInputPlaceholder"],
    ""
  );
  // Join The Next Era Of Asset Investment Section
  const assetInvestment = {
    mainTitle: get(
      nftPage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "bigHeading"],
      ""
    ),
    content: get(
      nftPage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "description"],
      ""
    ),
    // Get 2 random NFTs for investors1 and investors2
    investors1: investorsNfts[0]
      ? {
          icon: investorsNfts[0].image_url || "",
          title: investorsNfts[0].name || "",
          identifier: investorsNfts[0].identifier || "",
          contract: investorsNfts[0].contract || "",
          price:
            investorsNfts[0]?.priceData?.price?.value &&
            investorsNfts[0]?.priceData?.price?.currency
              ? investorsNfts[0].priceData.price.value / 1e18 +
                " " +
                investorsNfts[0].priceData.price.currency
              : "",
          image: investorsNfts[0].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
    investors2: investorsNfts[1]
      ? {
          icon: investorsNfts[1].image_url || "",
          title: investorsNfts[1].name || "",
          identifier: investorsNfts[1].identifier || "",
          contract: investorsNfts[1].contract || "",
          price:
            investorsNfts[1]?.priceData?.price?.value &&
            investorsNfts[1]?.priceData?.price?.currency
              ? investorsNfts[1].priceData.price.value / 1e18 +
                " " +
                investorsNfts[1].priceData.price.currency
              : "",
          image: investorsNfts[1].image_url || "",
        }
      : {
          icon: "",
          title: "",
          image: "",
          identifier: "",
          contract: "",
        },
    buttonText1: get(
      nftPage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle1"],
      ""
    ),
    buttonLink1: get(
      nftPage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink1"],
      ""
    ),
    buttonText2: get(
      nftPage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonTitle2"],
      ""
    ),
    buttonLink2: get(
      nftPage,
      ["sectionJoinTheNextEraOfAssetInvestment", lang, "buttonLink2"],
      ""
    ),
  };
  // SEO Section
  const seo = {
    title: get(nftPage, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription: get(nftPage, ["sectionSeo", lang, "metaDescription"], ""),
    linkcanonical: get(nftPage, ["sectionSeo", "linkCanonical"], ""),
    metaogtitle: get(nftPage, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(nftPage, ["sectionSeo", "linkCanonical"], ""),
    metaogdescription: get(
      nftPage,
      ["sectionSeo", lang, "metaDescription"],
      ""
    ),
    metaogimage: get(nftPage, ["sectionFooter", "image"], ""),
  };
  const response = {
    exploreNft: {
      nftPage: {
        backgroundImage: ensureAbsoluteUrl(
          get(nftPage, ["sectionPoster", "backgroundImage"], "")
        ),
        searchTitle,
        searchPlaceholder,
        loadMoreButton,
        nftCategories,
        nftChains,
        assetInvestment,
        seo,
      },
    },
  };

  return res.json(response);
};
const NftListData = async (req, res) => {
  try {
    const { lang } = req.params;
    let {
      categories,
      subcategories,
      chains,
      page,
      search = "",
      limit = 12,
    } = req.query;

    page = parseInt(page) || 1;
    limit = parseInt(limit) * page || 12;
    const skip = (page - 1) * limit;

    const baseQuery = {
      [`name`]: { $exists: true, $ne: "", $regex: search, $options: "i" },
    };

    const orConditions = [];

    // // ✅ Handle category filter
    // ✅ Handle category filter
    if (categories) {
      const categoryArr = categories
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      if (categoryArr.length > 0) {
        orConditions.push({
          "traits.trait_type": { $in: categoryArr },
        });
      }
    }

    // ✅ Handle subcategory filter
    if (subcategories) {
      const subcategoryArr = subcategories
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      if (subcategoryArr.length > 0) {
        orConditions.push({
          "traits.value": { $in: subcategoryArr },
        });
      }
    }

    // ✅ Handle chain filter
    if (chains) {
      const chainArr = chains
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      if (chainArr.length > 0) {
        orConditions.push({
          "sectionNft.chain": { $in: chainArr },
        });
      }
    }

    // ✅ Combine with $or if needed
    const finalQuery =
      orConditions.length > 0 ? { ...baseQuery, $or: orConditions } : baseQuery;

    // Fetch data
    const nftLists = await NFT.find(finalQuery).limit(limit);

    const total = await NFT.countDocuments(finalQuery);

    const nftList = nftLists.map((item) => {
      return {
        id: item._id,
        name: item.name,
        contract: item.contract,
        price:
          item?.priceData?.price?.value && item?.priceData?.price?.currency
            ? item.priceData.price.value / 1e18 +
              " " +
              item.priceData.price.currency
            : "",
        identifier: item.identifier,
        image: item.image_url,
      };
    });

    res.json({
      nftList,
      pagination: {
        currentPage: page,
        hasNextPage: page * 12 < total,
        hasPrevPage: page > 1,
        nextPage: page + 1,
        prevPage: page - 1,
        totalPages: Math.ceil(total / 12),
        totalItems: total,
        itemsPerPage: limit,
      },
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Error fetching nft", error: error.message });
  }
};
const NftDetailData = async (req, res) => {
  const { lang, contract, identifier } = req.params;
  const nft = await NFT.findOne({ contract, identifier });
  if (!nft) {
    return res.status(404).json({ error: "Nft not found" });
  }

  const nftPage = await NftPage.findOne();
  if (!nftPage) {
    return res.status(404).json({ error: "Nft Page data not found" });
  }
  const get = (obj, path, fallback = "") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
        obj
      ) ?? fallback
    );
  };

  const API_KEY = process.env.OPENSEA_API_KEY;

  const chain = nft.chain;
  const address = nft.contract;
  const url = `https://api.opensea.io/api/v2/events/chain/${chain}/contract/${address}/nfts/${identifier}`;
  const response = await axios.get(url, {
    headers: {
      "x-api-key": API_KEY,
    },
  });

  const nftData = response.data;
  let investorsNfts = [];
  try {
    investorsNfts = await NFT.aggregate([{ $sample: { size: 12 } }]);
  } catch (e) {
    investorsNfts = [];
  }
  // NFT Section
  const NFTSection = {
    title: get(nftPage, ["sectionLiveListings", lang, "smallHeading"], ""),
    mainTitle: get(nftPage, ["sectionLiveListings", lang, "bigHeading"], ""),
    content: get(nftPage, ["sectionLiveListings", lang, "description"], ""),
    buttonText1: get(
      nftPage,
      ["sectionLiveListings", lang, "buttonTitle1"],
      ""
    ),
    buttonLink1: get(nftPage, ["sectionLiveListings", lang, "buttonLink1"], ""),
    buttonText2: get(
      nftPage,
      ["sectionLiveListings", lang, "buttonTitle2"],
      ""
    ),
    buttonLink2: get(nftPage, ["sectionLiveListings", lang, "buttonLink2"], ""),
    NFTList1: Array.isArray(investorsNfts)
      ? investorsNfts.slice(0, 5).map((nft, idx) => ({
          id: idx + 1,
          icon: nft.image_url || "",
          title: nft.name || "",
          identifier: nft.identifier,
          contract: nft.contract,
          price:
            nft?.priceData?.price?.value && nft?.priceData?.price?.currency
              ? nft.priceData.price.value / 1e18 +
                " " +
                nft.priceData.price.currency
              : "",
          image: nft.image_url || "",
        }))
      : [],
    NFTList2: Array.isArray(investorsNfts)
      ? investorsNfts.slice(5, 10).map((nft, idx) => ({
          id: idx + 1,
          icon: nft.image_url || "",
          title: nft.name || "",
          identifier: nft.identifier,
          contract: nft.contract,
          price:
            nft?.priceData?.price?.value && nft?.priceData?.price?.currency
              ? nft.priceData.price.value / 1e18 +
                " " +
                nft.priceData.price.currency
              : "",
          image: nft.image_url || "",
        }))
      : [],
  };
  // SEO Section
  const seo = {
    title: nft.name || get(nftPage, ["sectionSeo", lang, "metaTitle"], ""),
    metadescription:
      nft.name || get(nftPage, ["sectionSeo", lang, "metaDescription"], ""),
    linkcanonical:
      get(nftPage, ["sectionSeo", "linkCanonical"], "") || "current",
    metaogtitle:
      nft.name || get(nftPage, ["sectionSeo", lang, "metaTitle"], ""),
    metaogurl: get(nftPage, ["sectionSeo", "linkCanonical"], "") || "current",
    metaogdescription:
      nft.name || get(nftPage, ["sectionSeo", lang, "metaDescription"], ""),
    metaogimage: nft.image_url || "",
  };
  const nftDetail = {
    exploreNftDetail: nft,
    activety: nftData,
    NFTSection,
    seo,
  };
  return res.json(nftDetail);
};

// Live NFT overview from OpenSea (featured/trending collections, featured items, volume gainers)
const NftOverviewLive = async (req, res) => {
  try {
    const API_KEY = process.env.OPENSEA_API_KEY;
    const chain = (req.query.chain || 'ethereum').toLowerCase();
    const limitCollections = parseInt(req.query.limitCollections) || 8;
    const limitItemsPerCollection = parseInt(req.query.limitItemsPerCollection) || 4;
    const selectedCollection = (req.query.collection || '').toString().trim();
    const categories = (req.query.categories || '').toString().split(',').filter(Boolean);
    const subcategories = (req.query.subcategories || '').toString().split(',').filter(Boolean);

    const headers = API_KEY ? { 'x-api-key': API_KEY } : {};

    // Helper to fetch collections with a given order_by (with fallback and direction)
    async function fetchCollections(orderBy, fallbackOrderBy) {
      try {
        const url = `https://api.opensea.io/api/v2/collections?chain=${encodeURIComponent(chain)}&order_by=${encodeURIComponent(orderBy)}&order_direction=desc&limit=${limitCollections}`;
        const resp = await axios.get(url, { headers });
        const data = Array.isArray(resp.data?.collections) ? resp.data.collections : [];
        if (data.length) {
          return data.map((c) => ({
            slug: c?.collection || c?.slug || '',
            name: c?.name || '',
            image: c?.image_url || c?.image || '',
            description: c?.description || '',
            oneDayVolume: c?.one_day_volume ?? c?.oneDayVolume ?? 0,
            sevenDayVolume: c?.seven_day_volume ?? c?.sevenDayVolume ?? 0,
            sevenDayChange: c?.seven_day_change ?? c?.sevenDayChange ?? 0,
            floorPrice: c?.floor_price ?? c?.floorPrice ?? 0,
            totalSupply: c?.total_supply ?? c?.totalSupply ?? 0,
          }));
        }
        if (fallbackOrderBy) {
          const url2 = `https://api.opensea.io/api/v2/collections?chain=${encodeURIComponent(chain)}&order_by=${encodeURIComponent(fallbackOrderBy)}&order_direction=desc&limit=${limitCollections}`;
          const resp2 = await axios.get(url2, { headers });
          const data2 = Array.isArray(resp2.data?.collections) ? resp2.data.collections : [];
          return data2.map((c) => ({
            slug: c?.collection || c?.slug || '',
            name: c?.name || '',
            image: c?.image_url || c?.image || '',
            description: c?.description || '',
            oneDayVolume: c?.one_day_volume ?? c?.oneDayVolume ?? 0,
            sevenDayVolume: c?.seven_day_volume ?? c?.sevenDayVolume ?? 0,
            sevenDayChange: c?.seven_day_change ?? c?.sevenDayChange ?? 0,
            floorPrice: c?.floor_price ?? c?.floorPrice ?? 0,
            totalSupply: c?.total_supply ?? c?.totalSupply ?? 0,
          }));
        }
        return [];
      } catch (e) {
        return [];
      }
    }

    // Featured and Trending collections (prefer total_volume for featured)
    let [featuredCollections, trendingCollections] = await Promise.all([
      fetchCollections('total_volume', 'seven_day_volume'),
      fetchCollections('seven_day_volume', 'one_day_volume'),
    ]);
    if (!featuredCollections || featuredCollections.length === 0) {
      // Fallback: use trending as featured when API returns empty for total_volume
      featuredCollections = [...(trendingCollections || [])].slice(0, limitCollections);
    }

    // Highest volume gainers (by sevenDayChange desc if present, else volume)
    const volumeGainers = [...trendingCollections]
      .sort((a, b) => (b.sevenDayChange || 0) - (a.sevenDayChange || 0))
      .slice(0, limitCollections);

    // Featured items: take first 2 collection slugs and fetch a few NFTs from each
    async function fetchCollectionItems(slug) {
      if (!slug) return [];
      try {
        // Try v2 collection NFTs endpoint shape
        // Build traits query from categories/subcategories when provided
        const traitsQuery = [];
        if (categories.length && subcategories.length) {
          for (const type of categories) {
            for (const val of subcategories) {
              traitsQuery.push(`traits[${encodeURIComponent(type)}]=${encodeURIComponent(val)}`);
            }
          }
        } else if (subcategories.length) {
          for (const val of subcategories) traitsQuery.push(`traits[]=${encodeURIComponent(val)}`);
        }
        const traitsStr = traitsQuery.length ? `&${traitsQuery.join('&')}` : '';
        const urlA = `https://api.opensea.io/api/v2/chain/${encodeURIComponent(chain)}/collection/${encodeURIComponent(slug)}/nfts?limit=${limitItemsPerCollection}${traitsStr}`;
        const respA = await axios.get(urlA, { headers });
        const itemsA = Array.isArray(respA.data?.nfts) ? respA.data.nfts : [];
        if (itemsA.length) {
          return itemsA.map((n) => ({
            name: n?.name || '',
            image: n?.image_url || n?.image || '',
            identifier: n?.identifier || n?.token_id || '',
            contract: n?.contract || n?.contract_address || '',
            price: n?.price?.value && n?.price?.currency ? `${n.price.value / 1e18} ${n.price.currency}` : '',
          }));
        }
      } catch (e) {
        // fallthrough to alt endpoint
      }
      try {
        // Fallback: older endpoint (if supported in the environment)
        const urlB = `https://api.opensea.io/api/v2/collection/${encodeURIComponent(slug)}/nfts?chain=${encodeURIComponent(chain)}&limit=${limitItemsPerCollection}`;
        const respB = await axios.get(urlB, { headers });
        const itemsB = Array.isArray(respB.data?.nfts) ? respB.data.nfts : [];
        return itemsB.map((n) => ({
          name: n?.name || '',
          image: n?.image_url || n?.image || '',
          identifier: n?.identifier || n?.token_id || '',
          contract: n?.contract || n?.contract_address || '',
          price: n?.price?.value && n?.price?.currency ? `${n.price.value / 1e18} ${n.price.currency}` : '',
        }));
      } catch (e) {
        return [];
      }
    }

    const featuredItems = [];
    const sourceForItems = selectedCollection
      ? [{ slug: selectedCollection }]
      : ((featuredCollections && featuredCollections.length > 0) ? featuredCollections : (trendingCollections || []));
    const sampleSlugs = selectedCollection
      ? [selectedCollection]
      : [sourceForItems?.[0]?.slug, sourceForItems?.[1]?.slug].filter(Boolean);
    for (const slug of sampleSlugs) {
      const items = await fetchCollectionItems(slug);
      featuredItems.push(...items);
    }

    // Optional search filter on title/name
    const searchTerm = (req.query.search || "").toString().toLowerCase().trim();
    function filterByTerm(arr) {
      if (!searchTerm) return arr;
      return (arr || []).filter((x) => (x?.name || '').toLowerCase().includes(searchTerm));
    }
    const fc = filterByTerm(featuredCollections);
    const tc = filterByTerm(trendingCollections);
    const fi = filterByTerm(featuredItems);
    const vg = filterByTerm(volumeGainers);

    return res.json({
      featuredCollections: fc,
      trendingCollections: tc,
      featuredItems: fi,
      volumeGainers: vg,
    });
  } catch (error) {
    return res.json({
      featuredCollections: [],
      trendingCollections: [],
      featuredItems: [],
      volumeGainers: [],
      error: error?.message || 'failed',
    });
  }
};

// Live NFT Detail from OpenSea
const NftDetailLive = async (req, res) => {
  try {
    const API_KEY = process.env.OPENSEA_API_KEY;
    const headers = API_KEY ? { 'x-api-key': API_KEY } : {};
    const { chain, contract, identifier } = req.params;
    // Fetch NFT detail
    const url = `https://api.opensea.io/api/v2/chain/${encodeURIComponent(chain)}/contract/${encodeURIComponent(contract)}/nfts/${encodeURIComponent(identifier)}`;
    const resp = await axios.get(url, { headers });
    const nft = resp.data?.nft || resp.data || {};

    // Normalize fields to match ExploreNFTDetails expectations
    const exploreNftDetail = {
      name: nft.name || '',
      description: nft.description || '',
      image_url: nft.image_url || nft.image || '',
      collection: nft.collection || nft.collection?.name || '',
      opensea_url: nft.opensea_url || nft.permalink || '',
      traits: Array.isArray(nft.traits) ? nft.traits.map(t => ({ trait_type: t.trait_type || t.type || '', value: t.value || '' })) : [],
      owners: Array.isArray(nft.owners) ? nft.owners.map(o => ({ address: o.address || o.owner || '' })) : [],
      creator: Array.isArray(nft.creator) ? nft.creator.map(c => ({ address: c.address || '' })) : [],
      priceData: nft.price || nft.last_sale ? {
        price: {
          value: (nft.price?.value) || (nft.last_sale?.total_price ? Number(nft.last_sale.total_price) : 0),
          currency: (nft.price?.currency) || (nft.last_sale?.payment_token?.symbol) || 'ETH',
        }
      } : null,
    };

    // Minimal activity placeholder; OpenSea events require different endpoints and auth levels
    const activety = { asset_events: [] };

    // SEO minimal
    const seo = {
      title: exploreNftDetail.name,
      metadescription: exploreNftDetail.name,
      linkcanonical: 'current',
      metaogtitle: exploreNftDetail.name,
      metaogurl: 'current',
      metaogdescription: exploreNftDetail.description,
      metaogimage: exploreNftDetail.image_url,
    };

    return res.json({ exploreNftDetail, activety, NFTSection: { NFTList1: [], NFTList2: [] }, seo });
  } catch (error) {
    return res.json({ exploreNftDetail: {}, activety: { asset_events: [] }, NFTSection: { NFTList1: [], NFTList2: [] }, seo: {} });
  }
};

// First NFT from a collection (for deep-linking)
const NftCollectionFirstNftLive = async (req, res) => {
  try {
    const API_KEY = process.env.OPENSEA_API_KEY;
    const headers = API_KEY ? { 'x-api-key': API_KEY } : {};
    const { chain, slug } = req.params;
    const url = `https://api.opensea.io/api/v2/chain/${encodeURIComponent(chain)}/collection/${encodeURIComponent(slug)}/nfts?limit=1`;
    const resp = await axios.get(url, { headers });
    const n = Array.isArray(resp.data?.nfts) ? resp.data.nfts[0] : null;
    if (!n) return res.json({});
    return res.json({
      contract: n?.contract || n?.contract_address || '',
      identifier: n?.identifier || n?.token_id || '',
      name: n?.name || '',
      image: n?.image_url || n?.image || '',
    });
  } catch (e) {
    return res.json({});
  }
};

// Live NFT search/grid (proxy to OpenSea)
const cache = require('../utils/simpleCache');

const NftSearchLive = async (req, res) => {
  try {
    const API_KEY = process.env.OPENSEA_API_KEY;
    const headers = API_KEY ? { 'x-api-key': API_KEY } : {};
    const lang = req.params.lang; // reserved for future localization
    const chain = (req.query.chain || req.query.chains || 'ethereum').toString().split(',')[0].toLowerCase();
    const search = (req.query.search || '').toString().trim().toLowerCase();
    const collection = (req.query.collection || '').toString().trim();
    const page = Math.max(parseInt(req.query.page || '1', 10), 1);
    const itemsPerPage = Math.max(parseInt(req.query.limit || req.query.itemsPerPage || '12', 10), 1);
    const categories = (req.query.categories || '').toString().split(',').filter(Boolean);
    const subcategories = (req.query.subcategories || '').toString().split(',').filter(Boolean);

    async function fetchCollectionPage(slug, pageNum, perPage) {
      // v2 uses cursor; approximate pagination by fetching pageNum * perPage and slicing
      const fetchLimit = Math.min(perPage * pageNum, 50); // guard
      const traitsQuery = [];
      if (categories.length && subcategories.length) {
        for (const type of categories) {
          for (const val of subcategories) {
            traitsQuery.push(`traits[${encodeURIComponent(type)}]=${encodeURIComponent(val)}`);
          }
        }
      } else if (subcategories.length) {
        for (const val of subcategories) traitsQuery.push(`traits[]=${encodeURIComponent(val)}`);
      }
      const traitsStr = traitsQuery.length ? `&${traitsQuery.join('&')}` : '';
      try {
        const urlA = `https://api.opensea.io/api/v2/chain/${encodeURIComponent(chain)}/collection/${encodeURIComponent(slug)}/nfts?limit=${fetchLimit}${traitsStr}`;
        const respA = await axios.get(urlA, { headers });
        const allA = Array.isArray(respA.data?.nfts) ? respA.data.nfts : [];
        const startA = Math.max(0, (pageNum - 1) * perPage);
        return { items: allA.slice(startA, startA + perPage), total: allA.length };
      } catch (e) {
        try {
          const urlB = `https://api.opensea.io/api/v2/collection/${encodeURIComponent(slug)}/nfts?chain=${encodeURIComponent(chain)}&limit=${fetchLimit}${traitsStr}`;
          const respB = await axios.get(urlB, { headers });
          const allB = Array.isArray(respB.data?.nfts) ? respB.data.nfts : [];
          const startB = Math.max(0, (pageNum - 1) * perPage);
          return { items: allB.slice(startB, startB + perPage), total: allB.length };
        } catch (e2) {
          return { items: [], total: 0 };
        }
      }
    }

    let items = [];
    let total = 0;
    if (collection) {
      const cacheKey = `live:search:${chain}:coll:${collection}:p${page}:l${itemsPerPage}:cat${categories.join('.')}:sub${subcategories.join('.')}`;
      const cached = cache.get(cacheKey);
      if (cached) return res.json(cached);
      const { items: collItems, total: collTotal } = await fetchCollectionPage(collection, 1, itemsPerPage);
      items = collItems;
      total = collTotal;
      const payload = buildPayload(items, total);
      cache.set(cacheKey, payload, 60 * 1000);
      return res.json(payload);
    } else {
      // No collection specified: use trending collections as a source
      const cacheKey = `live:search:${chain}:trend:p${page}:l${itemsPerPage}`;
      const cached = cache.get(cacheKey);
      if (cached) return res.json(cached);
      const collResp = await axios.get(`https://api.opensea.io/api/v2/collections?chain=${encodeURIComponent(chain)}&order_by=seven_day_volume&order_direction=desc&limit=12`, { headers });
      const colls = Array.isArray(collResp.data?.collections) ? collResp.data.collections : [];
      const slugs = colls.slice(0, 6).map(c => c?.collection || c?.slug).filter(Boolean);
      const perColl = Math.max(6, Math.ceil(itemsPerPage / Math.max(slugs.length, 1)));
      for (const slug of slugs) {
        try {
          const { items: collItems } = await fetchCollectionPage(slug, 1, perColl);
          items.push(...collItems);
          if (items.length >= itemsPerPage) break;
        } catch {}
      }
      total = items.length;
      const payload = buildPayload(items, total);
      cache.set(cacheKey, payload, 60 * 1000);
      return res.json(payload);
    }
    function buildPayload(itemsRaw, totalRaw) {
      let nftList = (itemsRaw || []).map((n) => ({
        id: `${n?.contract || n?.contract_address || ''}-${n?.identifier || n?.token_id || ''}`,
        name: n?.name || '',
        contract: n?.contract || n?.contract_address || '',
        identifier: n?.identifier || n?.token_id || '',
        image: n?.image_url || n?.image || '',
        price: n?.price?.value && n?.price?.currency ? `${n.price.value / 1e18} ${n.price.currency}` : '',
        chain,
        live: true,
      }));
      if (search) {
        nftList = nftList.filter((x) => (x.name || '').toLowerCase().includes(search));
      }
      const pagination = {
        currentPage: page,
        hasNextPage: false,
        hasPrevPage: page > 1,
        nextPage: page + 1,
        prevPage: page > 1 ? page - 1 : 0,
        totalPages: Math.ceil((totalRaw || nftList.length) / itemsPerPage),
        totalItems: totalRaw || nftList.length,
        itemsPerPage,
      };
      return { nftList, pagination };
    }
  } catch (e) {
    return res.json({ nftList: [], pagination: { currentPage: 1, hasNextPage: false, hasPrevPage: false, nextPage: 2, prevPage: 0, totalPages: 0, totalItems: 0, itemsPerPage: 12 } });
  }
};

// Live Payment Tokens supported on OpenSea per chain
const NftPaymentTokensLive = async (req, res) => {
  try {
    const API_KEY = process.env.OPENSEA_API_KEY;
    const headers = API_KEY ? { 'x-api-key': API_KEY } : {};
    const chain = (req.query.chain || 'ethereum').toLowerCase();
    // Curated known payment tokens per chain
    const chainToTokens = {
      ethereum: [
        '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', // WETH
        '0xA0b86991c6218b36c1d19d4a2e9eb0ce3606eb48', // USDC
        '0x6b175474e89094c44da98b954eedeac495271d0f', // DAI
        '0xdac17f958d2ee523a2206206994597c13d831ec7', // USDT
        '0x4d224452801aced8b2f0aebe155379bb5d594381', // APE
      ],
      polygon: [
        '0x0000000000000000000000000000000000001010', // WMATIC (native representation)
        '0x7ceb23fd6bc0add59e62ac25578270cff1b9f619', // WETH
        '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174', // USDC
        '0x8f3cf7ad23cd3cadbd9735aff958023239c6a063', // DAI
        '0xc2132d05d31c914a87c6611c10748aeb04b58e8f', // USDT
      ],
      base: [
        '0x4200000000000000000000000000000000000006', // WETH
        '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913', // USDC
      ],
    };
    const addresses = chainToTokens[chain] || chainToTokens.ethereum;
    const results = [];
    for (const addr of addresses) {
      try {
        const url = `https://api.opensea.io/api/v2/payment_token?chain=${encodeURIComponent(chain)}&address=${encodeURIComponent(addr)}`;
        const r = await axios.get(url, { headers });
        const t = r.data?.payment_token || r.data || {};
        results.push({
          address: addr,
          chain,
          symbol: t.symbol || '',
          name: t.name || '',
          decimals: t.decimals ?? 18,
          image: t.image_url || '',
        });
      } catch (e) {
        // skip token on failure
      }
    }
    return res.json({ tokens: results });
  } catch (e) {
    return res.json({ tokens: [] });
  }
};

// Reservoir proxy: list tokens (browse all NFTs without persisting)
const ReservoirTokens = async (req, res) => {
  try {
    const chain = (req.query.chain || 'ethereum').toLowerCase();
    const limit = Math.max(1, Math.min(parseInt(req.query.limit || '20', 10), 50));
    const continuation = (req.query.continuation || '').toString();
    const search = (req.query.search || '').toString();
    // Build Reservoir query
    const params = new URLSearchParams();
    params.set('limit', String(limit));
    params.set('chain', chain);
    params.set('includeLastSale', 'true');
    params.set('sortBy', 'updatedAt');
    params.set('sortDirection', 'desc');
    if (continuation) params.set('continuation', continuation);
    if (search) params.set('search', search);
    const url = `https://api.reservoir.tools/tokens/v7?${params.toString()}`;

    const headers = {};
    if (process.env.RESERVOIR_API_KEY) headers['x-api-key'] = process.env.RESERVOIR_API_KEY;
    const cacheKey = `reservoir:tokens:${params.toString()}`;
    const cached = cache.get(cacheKey);
    if (cached) return res.json(cached);
    const r = await axios.get(url, { headers });
    const payload = r.data || {};
    const tokens = Array.isArray(payload.tokens) ? payload.tokens : [];
    const nftList = tokens.map((t) => ({
      id: `${t?.token?.contract || ''}-${t?.token?.tokenId || ''}`,
      name: t?.token?.name || `${t?.token?.contract || ''} #${t?.token?.tokenId || ''}`,
      contract: t?.token?.contract || '',
      identifier: t?.token?.tokenId || '',
      image: t?.token?.image || '',
      price: t?.market?.floorAsk?.price?.amount?.native
        ? `${t.market.floorAsk.price.amount.native} ${t.market.floorAsk.price.currency?.symbol || 'ETH'}`
        : '',
      live: true,
      chain,
      openseaUrl: t?.token?.openseaUrl || '',
    }));
    const result = {
      nftList,
      pagination: {
        currentPage: 1,
        hasNextPage: Boolean(payload.continuation),
        hasPrevPage: false,
        nextPage: 2,
        prevPage: 0,
        totalPages: 0,
        totalItems: nftList.length,
        itemsPerPage: limit,
        continuation: payload.continuation || '',
      },
    };
    cache.set(cacheKey, result, 60 * 1000);
    return res.json(result);
  } catch (e) {
    return res.json({ nftList: [], pagination: { currentPage: 1, hasNextPage: false, hasPrevPage: false, nextPage: 2, prevPage: 0, totalPages: 0, totalItems: 0, itemsPerPage: 20 } });
  }
};

// OpenSea Sections (collection-based rows for Explore page)
const OpenSeaSections = async (req, res) => {
  try {
    const API_KEY = process.env.OPENSEA_API_KEY;
    const headers = API_KEY ? { 'x-api-key': API_KEY } : {};
    const chainParam = (req.query.chain || 'ethereum').toLowerCase();
    const limit = Math.min(parseInt(req.query.limit || '12', 10), 25);

    // Multi-chain support: 'all' or comma-separated chains
    const defaultChains = ['ethereum', 'polygon', 'matic', 'base', 'arbitrum', 'optimism'];
    const chains = chainParam === 'all'
      ? defaultChains
      : chainParam.split(',').map((c) => c.trim()).filter(Boolean);

    // Simple in-memory cache (if available in file scope)
    const cacheKey = `opensea:sections:${chains.join(',')}:limit:${limit}`;
    if (typeof cache !== 'undefined') {
      const cached = cache.get(cacheKey);
      if (cached) return res.json(cached);
    }

    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    async function fetchCollectionsFor(chain, orderBy) {
      const url = `https://api.opensea.io/api/v2/collections?chain=${encodeURIComponent(chain)}&order_by=${encodeURIComponent(orderBy)}&order_direction=desc&limit=${limit}`;
      for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
          const r = await axios.get(url, { headers });
          const cols = Array.isArray(r.data?.collections) ? r.data.collections : [];
          return cols.map((c) => ({
            slug: c?.collection || c?.slug || '',
            name: c?.name || '',
            image: c?.image_url || c?.image || '',
            floor: c?.floor_price ?? c?.floorPrice ?? 0,
            oneDayVolume: c?.one_day_volume ?? c?.oneDayVolume ?? 0,
            sevenDayVolume: c?.seven_day_volume ?? c?.sevenDayVolume ?? 0,
            sevenDayChange: c?.seven_day_change ?? c?.sevenDayChange ?? 0,
            link: c?.collection ? `https://opensea.io/collection/${c.collection}` : (c?.slug ? `https://opensea.io/collection/${c.slug}` : ''),
          }));
        } catch (e) {
          if (process.env.LOG_SECTIONS) {
            console.warn('[OpenSeaSections] OpenSea error', {
              url,
              status: e?.response?.status || 0,
              data: e?.response?.data || null,
            });
          }
          if (attempt === 0) await sleep(300);
        }
      }
      return [];
    }

    async function aggregate(orderBy) {
      const perChain = await Promise.all(
        chains.map((c) => fetchCollectionsFor(c, orderBy))
      );
      // Flatten and dedupe by slug
      const merged = [].concat(...perChain);
      const bySlug = new Map();
      for (const item of merged) {
        if (!item?.slug || !item?.name || !item?.image) continue;
        if (!bySlug.has(item.slug)) {
          bySlug.set(item.slug, item);
        } else {
          const existing = bySlug.get(item.slug);
          // Merge metrics keeping max volumes/change and most recent floor
          bySlug.set(item.slug, {
            ...existing,
            floor: item.floor || existing.floor,
            oneDayVolume: Math.max(Number(existing.oneDayVolume || 0), Number(item.oneDayVolume || 0)),
            sevenDayVolume: Math.max(Number(existing.sevenDayVolume || 0), Number(item.sevenDayVolume || 0)),
            sevenDayChange: Math.max(Number(existing.sevenDayChange || 0), Number(item.sevenDayChange || 0)),
            image: existing.image || item.image,
            name: existing.name || item.name,
            link: existing.link || item.link,
          });
        }
      }
      return Array.from(bySlug.values());
    }

    // Build each section across chains
    // Note: OpenSea v2 does not support order_by=one_day_volume; use seven_day_volume for trending approximation
    const [allByTotal, allBy7d, allByTrending] = await Promise.all([
      aggregate('total_volume'),
      aggregate('seven_day_volume'),
      aggregate('seven_day_volume'),
    ]);

    // Sort merged lists and slice to limit
    const preferWithImage = (arr) => arr.filter((x) => x?.slug && x?.name && x?.image);
    // Featured: prefer items with image; fallback to unfiltered if too few
    let featuredCollections = preferWithImage(allByTotal)
      .sort((a, b) => Number(b.sevenDayVolume || 0) - Number(a.sevenDayVolume || 0))
      .slice(0, limit);
    if (featuredCollections.length < Math.min(limit, 4)) {
      featuredCollections = allByTotal.slice(0, limit);
    }
    // Highest weekly: same approach
    let highestWeeklySales = preferWithImage(allBy7d)
      .sort((a, b) => Number(b.sevenDayVolume || 0) - Number(a.sevenDayVolume || 0))
      .slice(0, limit);
    if (highestWeeklySales.length < Math.min(limit, 4)) {
      highestWeeklySales = allBy7d.slice(0, limit);
    }
    // Trending: approximate via seven_day_volume if one_day_volume is unsupported
    let trendingHourly = preferWithImage(allByTrending)
      .sort((a, b) => Number(b.sevenDayVolume || 0) - Number(a.sevenDayVolume || 0))
      .slice(0, limit);
    if (trendingHourly.length < Math.min(limit, 4)) {
      trendingHourly = allByTrending.slice(0, limit);
    }
    // Top movers: sort by sevenDayChange; do not drop zeros entirely
    let topMoversToday = [...allBy7d]
      .sort((a, b) => Number(b.sevenDayChange || 0) - Number(a.sevenDayChange || 0))
      .slice(0, limit);
    if (preferWithImage(topMoversToday).length < Math.min(limit, 4)) {
      topMoversToday = preferWithImage(topMoversToday);
    }

    // Attempt true 24h trending using OpenSea v1 stats per collection (one_day_volume)
    async function fetchCollectionStats(slug) {
      const statsCacheKey = `opensea:stats:${slug}`;
      if (typeof cache !== 'undefined') {
        const cachedStats = cache.get(statsCacheKey);
        if (cachedStats) return cachedStats;
      }
      const url = `https://api.opensea.io/api/v1/collection/${encodeURIComponent(slug)}/stats`;
      for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
          const r = await axios.get(url, { headers });
          const s = r.data?.stats || {};
          const result = {
            oneDayVolume: Number(s.one_day_volume || 0),
            oneDayChange: Number(s.one_day_change || 0),
            floor: Number(s.floor_price || 0),
          };
          if (typeof cache !== 'undefined') cache.set(statsCacheKey, result, 5 * 60 * 1000);
          return result;
        } catch (e) {
          if (process.env.LOG_SECTIONS) {
            console.warn('[OpenSeaSections] Stats error', {
              url,
              status: e?.response?.status || 0,
              data: e?.response?.data || null,
            });
          }
          if (attempt === 0) await sleep(200);
        }
      }
      return { oneDayVolume: 0, oneDayChange: 0, floor: 0 };
    }

    function chunkArray(arr, size) {
      const out = [];
      for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
      return out;
    }

    async function buildTrendingFromStats(candidates) {
      const baseBySlug = new Map();
      for (const c of candidates) {
        if (c?.slug && !baseBySlug.has(c.slug)) baseBySlug.set(c.slug, c);
      }
      const slugs = Array.from(baseBySlug.keys()).slice(0, Math.max(limit * 4, 40));
      const parts = chunkArray(slugs, 5);
      const statsMap = new Map();
      for (const part of parts) {
        const stats = await Promise.all(part.map((slug) => fetchCollectionStats(slug)));
        part.forEach((slug, idx) => statsMap.set(slug, stats[idx]));
        await sleep(120);
      }
      const withStats = slugs.map((slug) => {
        const base = baseBySlug.get(slug) || { slug };
        const st = statsMap.get(slug) || { oneDayVolume: 0, oneDayChange: 0, floor: 0 };
        return {
          ...base,
          floor: st.floor || base.floor || 0,
          oneDayVolume: st.oneDayVolume,
          oneDayChange: st.oneDayChange,
        };
      });
      return withStats
        .filter((x) => x?.slug && x?.name && x?.image)
        .sort((a, b) => Number(b.oneDayVolume || 0) - Number(a.oneDayVolume || 0))
        .slice(0, limit);
    }

    // Try building trending via stats; fallback to previous trending if insufficient
    try {
      const trendingCandidates = [...allBy7d, ...allByTotal];
      const trendingFromStats = await buildTrendingFromStats(trendingCandidates);
      if (trendingFromStats?.length >= Math.min(limit, 4)) {
        trendingHourly = trendingFromStats;
      }
    } catch (_) { /* noop */ }

    // Fallback to Reservoir collections when OpenSea does not provide volumes/insufficient results
    const needFallback = (
      featuredCollections.length === 0 ||
      highestWeeklySales.length === 0 ||
      trendingHourly.length === 0
    );

    async function fetchReservoirCollections(sortBy) {
      try {
        const params = new URLSearchParams();
        params.set('limit', String(Math.min(limit, 50)));
        params.set('sortBy', sortBy);
        params.set('includeTopBid', 'false');
        params.set('includeAttributes', 'false');
        // Multi-chain
        params.set('chains', 'ethereum,polygon,base,arbitrum,optimism');
        const url = `https://api.reservoir.tools/collections/v7?${params.toString()}`;
        const headersReservoir = {};
        if (process.env.RESERVOIR_API_KEY) headersReservoir['x-api-key'] = process.env.RESERVOIR_API_KEY;
        const r = await axios.get(url, { headers: headersReservoir });
        const cols = Array.isArray(r.data?.collections) ? r.data.collections : [];
        return cols.map((c) => ({
          slug: c?.openseaSlug || c?.slug || '',
          name: c?.name || '',
          image: c?.image || '',
          floor: c?.floorAsk?.price?.amount?.native || 0,
          oneDayVolume: c?.volume?.['1day'] ?? c?.oneDayVolume ?? 0,
          sevenDayVolume: c?.volume?.['7day'] ?? c?.sevenDayVolume ?? 0,
          sevenDayChange: c?.volumeChange?.['7day'] ?? c?.sevenDayChange ?? 0,
          link: (c?.openseaSlug || c?.slug) ? `https://opensea.io/collection/${c.openseaSlug || c.slug}` : '',
        }));
      } catch (e) {
        if (process.env.LOG_SECTIONS) {
          console.warn('[OpenSeaSections] Reservoir error', {
            status: e?.response?.status || 0,
            data: e?.response?.data || null,
          });
        }
        return [];
      }
    }

    const allZero = (arr, key) => arr.length && arr.every((x) => Number(x?.[key] || 0) === 0);
    const sameBySlug = (a, b) => {
      if (!a?.length || !b?.length) return false;
      const n = Math.min(a.length, b.length, limit);
      for (let i = 0; i < n; i += 1) {
        if (a[i]?.slug !== b[i]?.slug) return false;
      }
      return true;
    };

    if (needFallback) {
      const [rsFeatured, rsWeekly, rsTrending] = await Promise.all([
        fetchReservoirCollections('30DayVolume'),
        fetchReservoirCollections('7DayVolume'),
        fetchReservoirCollections('1DayVolume'),
      ]);
      if (featuredCollections.length === 0 && rsFeatured.length) {
        featuredCollections = rsFeatured.slice(0, limit);
      }
      if (highestWeeklySales.length === 0 && rsWeekly.length) {
        highestWeeklySales = rsWeekly.slice(0, limit);
      }
      if (trendingHourly.length === 0 && rsTrending.length) {
        trendingHourly = rsTrending.slice(0, limit);
      }
      if (!topMoversToday.length && rsWeekly.length) {
        topMoversToday = rsWeekly
          .sort((a, b) => Number(b.sevenDayChange || 0) - Number(a.sevenDayChange || 0))
          .slice(0, limit);
      }
    }

    // Final defensive fallback to avoid empty featured when others have data
    if (!featuredCollections.length && highestWeeklySales.length) {
      featuredCollections = highestWeeklySales.slice(0, limit);
    }

    // If trending and weekly are identical or trending has zero volumes, diversify using movers or Reservoir 1d
    if ((sameBySlug(trendingHourly, highestWeeklySales) || allZero(trendingHourly, 'oneDayVolume')) && topMoversToday.length) {
      trendingHourly = topMoversToday.slice(0, limit);
    }
    // If still identical, try Reservoir trending if we didn't fetch earlier
    if (sameBySlug(trendingHourly, highestWeeklySales)) {
      const rsTrending2 = await fetchReservoirCollections('1DayVolume');
      if (rsTrending2.length) trendingHourly = rsTrending2.slice(0, limit);
    }

    const payload = { featuredCollections, highestWeeklySales, topMoversToday, trendingHourly };
    if (typeof cache !== 'undefined') cache.set(cacheKey, payload, 2 * 60 * 1000);
    return res.json(payload);
  } catch (e) {
    return res.json({ featuredCollections: [], highestWeeklySales: [], topMoversToday: [], trendingHourly: [] });
  }
};
// Send Contactus Email
const ContactusEmail = async (req, res) => {
  const name = req.body.name;
  const subject = req.body.subject;
  const smtp = await SMTP.findOne({});
  if (smtp.active === "smtp") {
    try {
      const transporter = nodemailer.createTransport({
        host: smtp.host,
        port: smtp.port,
        secure: false,
        requireTLS: true,
        tls: {
          rejectUnauthorized: false,
        },
        auth: {
          user: smtp.email,
          pass: smtp.password,
        },
      });

      // Dynamically import the hbs module
      const { default: hbs } = await import("nodemailer-express-handlebars");
      const handlebarOptions = {
        viewEngine: {
          partialsDir: path.resolve("./views/mail-templates/user-auth/"),
          defaultLayout: false,
        },
        viewPath: path.resolve("./views/mail-templates/user-auth/"),
      };
      transporter.use("compile", hbs(handlebarOptions));

      const mailoptions = {
        from: smtp.email,
        template: "contactFormSubmission",
        to: process.env.EMAILTO || "mazharue84@gmail.com",
        subject: `New Contact Form Submission: ${subject}`,
        context: {
          imgUrl:
            "https://developmentteam.nyc3.digitaloceanspaces.com/uploads/logoSectionimage-1752343557254-433847711.png",
          name: req.body.name,
          email: req.body.email,
          subject: req.body.subject,
          message: req.body.message,
        },
      };
      transporter.sendMail(mailoptions, function (error, info) {
        if (error) {
          return res.json({
            data: {
              success: 0,
              message: "Email not sent..!!*" + error,
              error: 1,
            },
          });
        } else {
          return res.json({
            data: { success: 1, message: "Email has been sent", error: 0 },
          });
        }
      });
    } catch (error) {
      console.warn(error);
    }
  } else {
    const templateData = {
      name: req.body.name,
      email: req.body.email,
      subject: req.body.subject,
      message: req.body.message,
      imgUrl:
        "https://developmentteam.nyc3.digitaloceanspaces.com/uploads/logoSectionimage-1752343557254-433847711.png",
    };

    sgMail.setApiKey(smtp.sendgridkey);

    // Path banake template ko read karo
    const templatePath = path.join(
      __dirname,
      "..",
      "views",
      "mail-templates/user-auth",
      `contactFormSubmission.hbs`
    );
    const source = fs.readFileSync(templatePath, "utf-8");
    const template = handlebars.compile(source);
    const html = template(templateData);

    const msg = {
      to: process.env.EMAILTO || "mazharue84@gmail.com", // ✅ Your recipient
      from: "no-reply@theuniverseye.com", // ✅ Must be verified in SendGrid
      subject: `New Contact Form Submission: ${subject}`,
      html: html,
    };
    sgMail.send(msg).then(() => {
      return res.json({
        data: { success: 1, message: "Email has been sent", error: 0 },
      });
    });
  }
};

module.exports = {
  GenralData,
  AboutData,
  HowItWorksData,
  HomeData,
  FaqsData,
  ContactusEmail,
  BlogPageData,
  BlogsData,
  BlogsDetailData,
  ContactData,
  HelpSupportData,
  PrivacyPolicyData,
  TermsOfUseData,
  MetaversePageData,
  MetaverseData,
  MetaverseDetailData,
  NftPageData,
  NftListData,
  NftDetailData,
  NftOverviewLive,
  NftDetailLive,
  NftCollectionFirstNftLive,
  NftSearchLive,
  NftPaymentTokensLive,
  ReservoirTokens,
  OpenSeaSections,
};
