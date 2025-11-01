const languages = require("../config/languages");
const AppError = require("../utils/AppError");
const sendSuccess = require("../utils/sendSuccess");
const authorize = require("../middleware/authorize");
const Home = require("../models/homeModel");
const { translateText } = require("../config/translateText");
const AboutUs = require("../models/aboutUsModel");
const HowItWork = require("../models/howItWorkModel");
const Contact = require("../models/contactModel");
const Faqs = require("../models/faqModel");
const Footer = require("../models/footerModel");
const HelpSupport = require("../models/helpAndSupport");
const PrivacyPolicy = require("../models/privacyPolicyModel");
const TermsOfUse = require("../models/termsOfUseModel");
const BlogPage = require("../models/blogPageModel");
const MetaversePage = require("../models/metaversePageModel");
const NftPage = require("../models/nftPageModel");
const TopNFT = require("../models/topNftModel");
require("dotenv").config();
// Load Page

const pageHomeLoad = async (req, res) => {
  try {
    authorize("read", "Home");
    const homePage = await Home.findOne({});
    res.render("home/home", { homeData: homePage, languages: languages });
  } catch (error) {
    console.log(error.message);
  }
};
const addHomePages = async (req, res, next) => {
  try {
    authorize("update", "Home");
    // Validation errors already handled in middleware
    const langs = languages;
    let homePage = await Home.findOne({});
    
    // Safety check: If homePage is null/undefined, create an empty object
    if (!homePage) {
      homePage = {};
    }
    
    // Build update object from req.body
    const updateData = {};

    const sections = [
      "sectionPoster",
      "sectionWhoWeAre",
      "sectionWhatYouCanTrade",
      "sectionHowItWorks",
      "sectionAIDataCenterAssets",
      "sectionJoinTheNextEraOfAssetInvestment",
      "sectionLiveListings",
      "sectionMetaverseIntegration",
      "sectionFooter",
      "sectionSeo",
    ];

    sections.forEach((section) => {
      updateData[section] = {};
      langs.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          updateData[section][lang] = req.body[section][lang];
        }
      });
    });

    // Ensure objects are initialized before setting properties
    // Initialize all section objects to prevent null reference errors
    updateData.sectionPoster = updateData.sectionPoster || {};
    updateData.sectionAIDataCenterAssets = updateData.sectionAIDataCenterAssets || {};
    updateData.sectionFooter = updateData.sectionFooter || {};
    updateData.sectionSeo = updateData.sectionSeo || {};
    
    // Handle Poster Background Image
    if (req?.files?.sectionPosterBackgroundImage) {
      updateData.sectionPoster.backgroundImage =
        req?.files?.sectionPosterBackgroundImage[0]?.location;
    } else {
      updateData.sectionPoster.backgroundImage =
        homePage?.sectionPoster?.backgroundImage || '';
    }
    
    if (req?.files?.sectionAIDataCenterAssetsImage) {
      updateData.sectionAIDataCenterAssets.image =
        req?.files?.sectionAIDataCenterAssetsImage[0]?.location;
    } else {
      // Add null check for homePage and its properties
      const existingImage = homePage?.sectionAIDataCenterAssets?.image;
      updateData.sectionAIDataCenterAssets.image = existingImage || '';
    }
    if (req?.files?.sectionFooterImage) {
      updateData.sectionFooter.image =
        req?.files?.sectionFooterImage[0]?.location;
    } else {
      // Add null check for homePage and its properties
      const existingImage = homePage?.sectionFooter?.image;
      updateData.sectionFooter.image = existingImage || '';
    }
    updateData.sectionSeo.linkCanonical = req.body.sectionSeo?.linkCanonical || '';

    const updatedHome = await Home.findOneAndUpdate({}, updateData, {
      new: true,
      upsert: true,
    });
    return sendSuccess(res, updatedHome, `Home page updated successfully`, 200);
  } catch (err) {
    return next(err);
  }
};
const addHomePagess = async (req, res, next) => {
  try {
    const shouldTranslate = process.env.TRANSLATE === "true";
    const langs = languages;
    const sections = [
      "sectionPoster",
      "sectionWhoWeAre",
      "sectionWhatYouCanTrade",
      "sectionHowItWorks",
      "sectionAIDataCenterAssets",
      "sectionJoinTheNextEraOfAssetInvestment",
      "sectionLiveListings",
      "sectionMetaverseIntegration",
      "sectionFooter",
      "sectionSeo",
    ];

    const updateData = {};

    for (const section of sections) {
      updateData[section] = {};

      const enData = req.body?.[section]?.en || {};
      updateData[section]["en"] = enData;

      for (const lang of langs.filter((l) => l !== "en")) {
        if (shouldTranslate) {
          updateData[section][lang] = {};

          for (const key in enData) {
            const value = enData[key];

            if (Array.isArray(value)) {
              updateData[section][lang][key] = await Promise.all(
                value.map(async (item) => {
                  const translatedItem = {};
                  for (const field in item) {
                    translatedItem[field] = await translateText(
                      item[field],
                      lang
                    );
                  }
                  return translatedItem;
                })
              );
            } else {
              updateData[section][lang][key] = await translateText(value, lang);
            }
          }
        } else {
          // If TRANSLATE is false, get whatever lang data was submitted
          if (req.body?.[section]?.[lang]) {
            updateData[section][lang] = req.body[section][lang];
          }
        }
      }
    }
    // Ensure objects are initialized before setting properties
    // Initialize all section objects to prevent null reference errors
    updateData.sectionFooter = updateData.sectionFooter || {};
    updateData.sectionAIDataCenterAssets = updateData.sectionAIDataCenterAssets || {};
    updateData.sectionSeo = updateData.sectionSeo || {};
    
    if (req?.files?.sectionFooterImage) {
      updateData.sectionFooter.image =
        req?.files?.sectionFooterImage[0]?.location;
    }
    if (req?.files?.sectionAIDataCenterAssetsImage) {
      updateData.sectionAIDataCenterAssets.image =
        req?.files?.sectionAIDataCenterAssetsImage[0]?.location;
    }
    updateData.sectionSeo.linkCanonical = req.body.sectionSeo?.linkCanonical || '';

    const saved = await Home.findOneAndUpdate({}, updateData, {
      new: true,
      upsert: true,
    });

    res.json({
      status: "success",
      message: shouldTranslate
        ? "Home page updated with translations"
        : "Home page updated with raw data",
      data: saved,
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};
const pageAboutUsLoad = async (req, res) => {
  try {
    authorize("read", "AboutUs");
    const aboutUsPage = await AboutUs.findOne({});

    res.render("aboutus/aboutus", {
      aboutUsData: aboutUsPage,
      languages: languages,
    });
  } catch (error) {
    console.log(error.message);
  }
};
const addAboutUsPages = async (req, res, next) => {
  try {
    authorize("update", "AboutUs");
    // Validation errors already handled in middleware
    const langs = languages;
    const aboutUsPage = await AboutUs.findOne({});
    // Build update object from req.body
    const updateData = {};

    const sections = [
      "sectionPoster",
      "sectionWhoWeAre",
      "sectionOurEdge",
      "sectionOurVision",
      "sectionOurValues",
      "sectionFooter",
      "sectionSeo",
    ];

    sections.forEach((section) => {
      updateData[section] = {};
      langs.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          updateData[section][lang] = req.body[section][lang];
        }
      });
    });

    // Ensure objects are initialized before setting properties
    // Initialize all section objects to prevent null reference errors
    updateData.sectionPoster = updateData.sectionPoster || {};
    updateData.sectionWhoWeAre = updateData.sectionWhoWeAre || {};
    updateData.sectionOurVision = updateData.sectionOurVision || {};
    updateData.sectionFooter = updateData.sectionFooter || {};
    updateData.sectionSeo = updateData.sectionSeo || {};

    // Handle Poster Background Image
    if (req?.files?.sectionPosterBackgroundImage) {
      updateData.sectionPoster.backgroundImage =
        req?.files?.sectionPosterBackgroundImage[0]?.location;
    } else {
      updateData.sectionPoster.backgroundImage =
        aboutUsPage.sectionPoster?.backgroundImage || '';
    }
    
    if (req?.files?.sectionWhoWeAreImage) {
      updateData.sectionWhoWeAre.image =
        req?.files?.sectionWhoWeAreImage[0]?.location;
    } else {
      updateData.sectionWhoWeAre.image = aboutUsPage.sectionWhoWeAre?.image || '';
    }
    if (req?.files?.sectionOurVisionImage) {
      updateData.sectionOurVision.image =
        req?.files?.sectionOurVisionImage[0]?.location;
    } else {
      updateData.sectionOurVision.image = aboutUsPage.sectionOurVision?.image || '';
    }
    if (req?.files?.sectionFooterImage) {
      updateData.sectionFooter.image =
        req?.files?.sectionFooterImage[0]?.location;
    } else {
      updateData.sectionFooter.image = aboutUsPage.sectionFooter?.image || '';
    }
    updateData.sectionSeo.linkCanonical = req.body.sectionSeo?.linkCanonical || '';

    const updatedAboutUs = await AboutUs.findOneAndUpdate({}, updateData, {
      new: true,
      upsert: true,
    });
    return sendSuccess(
      res,
      updatedAboutUs,
      `About Us page updated successfully`,
      200
    );
  } catch (err) {
    return next(err);
  }
};
const pageHowItWorksLoad = async (req, res) => {
  try {
    authorize("read", "HowItWorks");
    const howItWorksPage = await HowItWork.findOne({});
    res.render("howitwork/howitwork", {
      howItWorksData: howItWorksPage,
      languages: languages,
    });
  } catch (error) {
    console.log(error.message);
  }
};
const addHowItWorksPages = async (req, res, next) => {
  try {
    authorize("update", "HowItWorks");
    // Validation errors already handled in middleware
    const langs = languages;
    const howItWorksPage = await HowItWork.findOne({});
    // Build update object from req.body
    const updateData = {};

    const sections = [
      "sectionPoster",
      "sectionWhoItWorks",
      "sectionJoinTheNextEraOfAssetInvestment",
      "sectionProcessOfBuying",
      "sectionTechnologyFlow",
      "sectionWhyItWorks",
      "sectionFooter",
      "sectionSeo",
    ];

    sections.forEach((section) => {
      updateData[section] = {};
      langs.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          updateData[section][lang] = req.body[section][lang];
        }
      });
    });

    // Ensure objects are initialized before setting properties
    // Initialize all section objects to prevent null reference errors
    updateData.sectionTechnologyFlow = updateData.sectionTechnologyFlow || {};
    updateData.sectionWhyItWorks = updateData.sectionWhyItWorks || {};
    updateData.sectionPoster = updateData.sectionPoster || {};
    updateData.sectionFooter = updateData.sectionFooter || {};
    updateData.sectionSeo = updateData.sectionSeo || {};

    if (req?.files?.sectionTechnologyFlowImage) {
      updateData.sectionTechnologyFlow.image =
        req?.files?.sectionTechnologyFlowImage[0]?.location;
    } else {
      updateData.sectionTechnologyFlow.image =
        howItWorksPage.sectionTechnologyFlow?.image || '';
    }
    if (req?.files?.sectionWhyItWorksImage) {
      updateData.sectionWhyItWorks.image =
        req?.files?.sectionWhyItWorksImage[0]?.location;
    } else {
      updateData.sectionWhyItWorks.image =
        howItWorksPage.sectionWhyItWorks?.image || '';
    }
    // Poster background for How It Works
    if (req?.files?.sectionPosterBackgroundImage) {
      updateData.sectionPoster.backgroundImage =
        req?.files?.sectionPosterBackgroundImage[0]?.location;
    } else {
      updateData.sectionPoster.backgroundImage =
        howItWorksPage.sectionPoster?.backgroundImage || '';
    }
    if (req?.files?.sectionFooterImage) {
      updateData.sectionFooter.image =
        req?.files?.sectionFooterImage[0]?.location;
    } else {
      updateData.sectionFooter.image = howItWorksPage.sectionFooter?.image || '';
    }
    updateData.sectionSeo.linkCanonical = req.body.sectionSeo?.linkCanonical || '';

    const updatedHowItWorks = await HowItWork.findOneAndUpdate({}, updateData, {
      new: true,
      upsert: true,
    });
    return sendSuccess(
      res,
      updatedHowItWorks,
      `How It Works page updated successfully`,
      200
    );
  } catch (err) {
    return next(err);
  }
};
const pageContactLoad = async (req, res) => {
  try {
    authorize("read", "Contact");
    const contactPage = await Contact.findOne({});
    res.render("contact/contact", {
      contactData: contactPage,
      languages: languages,
    });
  } catch (error) {
    console.log(error.message);
  }
};
const addContactPages = async (req, res, next) => {
  try {
    authorize("update", "Contact");
    // Validation errors already handled in middleware
    const langs = languages;
    const contactPage = await Contact.findOne({});
    // Build update object from req.body
    const updateData = {};

    const sections = [
      "sectionPoster",
      "sectionForm",
      "sectionJoinTheNextEraOfAssetInvestment",
      "sectionInfo",
      "sectionSeo",
    ];

    sections.forEach((section) => {
      updateData[section] = {};
      langs.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          updateData[section][lang] = req.body[section][lang];
        }
      });
    });
    // Handle sectionFormSubject for all languages
    updateData.sectionFormSubject = [];
    const enSubjects = req.body?.sectionFormSubject?.en || [];
    for (let i = 0; i < enSubjects.length; i++) {
      const subjectEntry = {};
      langs.forEach((lang) => {
        if (
          req.body?.sectionFormSubject?.[lang] &&
          req.body.sectionFormSubject[lang][i] &&
          typeof req.body.sectionFormSubject[lang][i].title === "string"
        ) {
          subjectEntry[lang] = {
            title: req.body.sectionFormSubject[lang][i].title,
          };
        }
      });
      updateData.sectionFormSubject.push(subjectEntry);
    }

    // Ensure objects are initialized before setting properties
    // Initialize all section objects to prevent null reference errors
    updateData.sectionPoster = updateData.sectionPoster || {};
    updateData.sectionForm = updateData.sectionForm || {};
    updateData.sectionInfo = updateData.sectionInfo || {};
    updateData.sectionSeo = updateData.sectionSeo || {};
    // Poster background for Contact
    if (req?.files?.sectionPosterBackgroundImage) {
      updateData.sectionPoster.backgroundImage =
        req?.files?.sectionPosterBackgroundImage[0]?.location;
    } else {
      updateData.sectionPoster.backgroundImage =
        contactPage.sectionPoster?.backgroundImage || '';
    }
    
    if (req?.files?.sectionFormImage) {
      updateData.sectionForm.image = req?.files?.sectionFormImage[0]?.location;
    } else {
      updateData.sectionForm.image = contactPage.sectionForm?.image || '';
    }

    if (req?.files?.addressiconImage) {
      updateData.sectionInfo.addressicon =
        req?.files?.addressiconImage[0]?.location;
    } else {
      updateData.sectionInfo.addressicon = contactPage.sectionInfo?.addressicon || '';
    }

    if (req?.files?.phoneiconImage) {
      updateData.sectionInfo.phoneicon =
        req?.files?.phoneiconImage[0]?.location;
    } else {
      updateData.sectionInfo.phoneicon = contactPage.sectionInfo?.phoneicon || '';
    }

    if (req?.files?.emailiconImage) {
      updateData.sectionInfo.emailicon =
        req?.files?.emailiconImage[0]?.location;
    } else {
      updateData.sectionInfo.emailicon = contactPage.sectionInfo?.emailicon || '';
    }

    updateData.sectionSeo.linkCanonical = req.body.sectionSeo?.linkCanonical || '';

    const updatedContact = await Contact.findOneAndUpdate({}, updateData, {
      new: true,
      upsert: true,
    });
    return sendSuccess(
      res,
      updatedContact,
      `Contact page updated successfully`,
      200
    );
  } catch (err) {
    return next(err);
  }
};
const pageFaqsLoad = async (req, res) => {
  try {
    authorize("read", "Faqs");
    const faqsPage = await Faqs.findOne({});

    res.render("faqs/faqs", {
      faqsData: faqsPage,
      languages: languages,
    });
  } catch (error) {
    console.log(error.message);
  }
};
const addFaqsPages = async (req, res, next) => {
  try {
    authorize("update", "Faqs");
    // Validation errors already handled in middleware
    const langs = languages;
    const faqsPage = await Faqs.findOne({});
    // Build update object from req.body
    const updateData = {};

    const sections = [
      "sectionPoster",
      "sectionJoinTheNextEraOfAssetInvestment",
      "sectionFaqs",
      "sectionSeo",
    ];

    sections.forEach((section) => {
      updateData[section] = {};
      langs.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          updateData[section][lang] = req.body[section][lang];
        }
      });
    });

    updateData.sectionSeo.linkCanonical = req.body.sectionSeo.linkCanonical;
    // Save overview config (non-localized)
    if (req.body.sectionOverviewConfig) {
      const cfg = req.body.sectionOverviewConfig;
      updateData.sectionOverviewConfig = {
        defaultChain: cfg.defaultChain || 'ethereum',
        limitCollections: Number(cfg.limitCollections ?? 8),
        limitItemsPerCollection: Number(cfg.limitItemsPerCollection ?? 4),
        showFeaturedCollections: Boolean(cfg.showFeaturedCollections),
        showTrendingCollections: Boolean(cfg.showTrendingCollections),
        showFeaturedItems: Boolean(cfg.showFeaturedItems),
        showVolumeGainers: Boolean(cfg.showVolumeGainers),
      };
    }

    const updatedFaqs = await Faqs.findOneAndUpdate({}, updateData, {
      new: true,
      upsert: true,
    });
    return sendSuccess(res, updatedFaqs, `Faqs page updated successfully`, 200);
  } catch (err) {
    return next(err);
  }
};
const pageFooterLoad = async (req, res) => {
  try {
    authorize("read", "Footer");
    const footerPage = await Footer.findOne({});
    res.render("footer/footer", {
      footerData: footerPage,
      languages: languages,
    });
  } catch (error) {
    console.log(error.message);
  }
};
const addFooterPages = async (req, res, next) => {
  try {
    authorize("update", "Footer");
    // Validation errors already handled in middleware
    const langs = languages;
    const footerPage = await Footer.findOne({});

    // Build update object from req.body
    const updateData = {};

    const sections = [
      "logoSection",
      "bottomSection",
      "linkSection",
      "letsGetLatestOurNFTupdate",
    ];

    sections.forEach((section) => {
      updateData[section] = {};
      langs.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          updateData[section][lang] = req.body[section][lang];
        }
      });
    });
    // Ensure objects are initialized before setting properties
    // Initialize all section objects to prevent null reference errors
    updateData.logoSection = updateData.logoSection || {};
    
    if (req?.files?.logoSectionimage) {
      updateData.logoSection.image = req?.files?.logoSectionimage[0]?.location;
    } else {
      updateData.logoSection.image = footerPage.logoSection?.image || '';
    }
    const updatedFooter = await Footer.findOneAndUpdate({}, updateData, {
      new: true,
      upsert: true,
    });
    return sendSuccess(
      res,
      updatedFooter,
      `Footer page updated successfully`,
      200
    );
  } catch (err) {
    return next(err);
  }
};
const pageHelpSupportLoad = async (req, res) => {
  try {
    authorize("read", "HelpSupport");
    const helpSupportPage = await HelpSupport.findOne({});

    res.render("help-support/help-support", {
      helpSupportData: helpSupportPage,
      languages: languages,
    });
  } catch (error) {
    console.log(error.message);
  }
};
const addHelpSupportPages = async (req, res, next) => {
  try {
    authorize("update", "HelpSupport");
    // Validation errors already handled in middleware
    const langs = languages;
    const helpSupportPage = await HelpSupport.findOne({});
    // Build update object from req.body
    const updateData = {};

    const sections = [
      "sectionPoster",
      "sectionRecentQuestions",
      "sectionPageHeading",
      "sectionSeo",
    ];

    sections.forEach((section) => {
      updateData[section] = {};
      langs.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          updateData[section][lang] = req.body[section][lang];
        }
      });
    });
    updateData.sectionSeo.linkCanonical = req.body.sectionSeo.linkCanonical;
    const updatedHelpSupport = await HelpSupport.findOneAndUpdate(
      {},
      updateData,
      {
        new: true,
        upsert: true,
      }
    );
    return sendSuccess(
      res,
      updatedHelpSupport,
      `Help & Support page updated successfully`,
      200
    );
  } catch (err) {
    return next(err);
  }
};
const pagePrivacyPolicyLoad = async (req, res) => {
  try {
    authorize("read", "PrivacyPolicy");
    const privacyPolicyPage = await PrivacyPolicy.findOne({});

    res.render("privacy-policy/privacy-policy", {
      privacyPolicyData: privacyPolicyPage,
      languages: languages,
    });
  } catch (error) {
    console.log(error.message);
  }
};
const addPrivacyPolicyPages = async (req, res, next) => {
  try {
    authorize("update", "PrivacyPolicy");
    // Validation errors already handled in middleware
    const langs = languages;
    const privacyPolicyPage = await PrivacyPolicy.findOne({});
    // Build update object from req.body
    const updateData = {};

    const sections = ["sectionPoster", "sectionPage", "sectionSeo"];

    sections.forEach((section) => {
      updateData[section] = {};
      langs.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          updateData[section][lang] = req.body[section][lang];
        }
      });
    });
    updateData.sectionSeo.linkCanonical = req.body.sectionSeo.linkCanonical;
    const updatedPrivacyPolicy = await PrivacyPolicy.findOneAndUpdate(
      {},
      updateData,
      {
        new: true,
        upsert: true,
      }
    );
    return sendSuccess(
      res,
      updatedPrivacyPolicy,
      `Privacy Policy page updated successfully`,
      200
    );
  } catch (err) {
    return next(err);
  }
};
const pageTermsOfUseLoad = async (req, res) => {
  try {
    authorize("read", "TermsOfUse");
    const termsOfUsePage = await TermsOfUse.findOne({});
    //  console.log(termsOfUsePage);
    res.render("terms-of-use/terms-of-use", {
      termsOfUseData: termsOfUsePage,
      languages: languages,
    });
  } catch (error) {
    console.log(error.message);
  }
};
const addTermsOfUsePages = async (req, res, next) => {
  try {
    authorize("update", "TermsOfUse");
    // Validation errors already handled in middleware
    const langs = languages;
    const termsOfUsePage = await TermsOfUse.findOne({});
    // Build update object from req.body
    const updateData = {};

    const sections = ["sectionPoster", "sectionPage", "sectionSeo"];

    sections.forEach((section) => {
      updateData[section] = {};
      langs.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          updateData[section][lang] = req.body[section][lang];
        }
      });
    });
    updateData.sectionSeo.linkCanonical = req.body.sectionSeo.linkCanonical;
    const updatedTermsOfUse = await TermsOfUse.findOneAndUpdate(
      {},
      updateData,
      {
        new: true,
        upsert: true,
      }
    );
    return sendSuccess(
      res,
      updatedTermsOfUse,
      `Terms Of Use page updated successfully`,
      200
    );
  } catch (err) {
    return next(err);
  }
};
const pageBlogLoad = async (req, res) => {
  try {
    authorize("read", "Blog");
    const blogPage = await BlogPage.findOne({});
    res.render("blog/blog", {
      blogData: blogPage,
      languages: languages,
    });
  } catch (error) {
    console.log(error.message);
  }
};
const addBlogPage = async (req, res, next) => {
  try {
    authorize("update", "Blog");
    // Validation errors already handled in middleware
    const langs = languages;
    const blogPage = await BlogPage.findOne({});
    // Build update object from req.body
    const updateData = {};

    const sections = [
      "sectionPage",
      "sectionJoinTheNextEraOfAssetInvestment",
      "sectionSeo",
    ];

    sections.forEach((section) => {
      updateData[section] = {};
      langs.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          updateData[section][lang] = req.body[section][lang];
        }
      });
    });

    updateData.sectionSeo.linkCanonical = req.body.sectionSeo.linkCanonical;

    const updatedBlog = await BlogPage.findOneAndUpdate({}, updateData, {
      new: true,
      upsert: true,
    });
    return sendSuccess(res, updatedBlog, `Blog page updated successfully`, 200);
  } catch (err) {
    return next(err);
  }
};
const pageMetaverseLoad = async (req, res) => {
  try {
    authorize("read", "Metaverse");
    const metaversePage = await MetaversePage.findOne({});
    res.render("metaversePage/metaverse", {
      metaverseData: metaversePage,
      languages: languages,
    });
  } catch (error) {
    console.log(error.message);
  }
};
const addMetaversePage = async (req, res, next) => {
  try {
    authorize("update", "Metaverse");
    // Validation errors already handled in middleware
    const langs = languages;
    const metaversePage = await MetaversePage.findOne({});
    // Build update object from req.body
    const updateData = {};

    const sections = [
      "sectionPage",
      "sectionJoinTheNextEraOfAssetInvestment",
      "sectionSeo",
    ];

    sections.forEach((section) => {
      updateData[section] = {};
      langs.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          updateData[section][lang] = req.body[section][lang];
        }
      });
    });

    updateData.sectionSeo.linkCanonical = req.body.sectionSeo.linkCanonical;

    const updatedMetaverse = await MetaversePage.findOneAndUpdate(
      {},
      updateData,
      {
        new: true,
        upsert: true,
      }
    );
    return sendSuccess(
      res,
      updatedMetaverse,
      `Metaverse page updated successfully`,
      200
    );
  } catch (err) {
    return next(err);
  }
};
const pageNftLoad = async (req, res) => {
  try {
    authorize("read", "Nft");
    const nftPage = await NftPage.findOne({});
    res.render("nftPage/nft", {
      nftData: nftPage,
      languages: languages,
    });
  } catch (error) {
    console.log(error.message);
  }
};
const addNftPage = async (req, res, next) => {
  try {
    authorize("update", "Nft");
    // Validation errors already handled in middleware
    const langs = languages;
    const nftPage = await NftPage.findOne({});
    // Build update object from req.body
    const updateData = {};

    const sections = [
      "sectionPage",
      "sectionJoinTheNextEraOfAssetInvestment",
      "sectionLiveListings",
      "sectionSeo",
    ];

    sections.forEach((section) => {
      updateData[section] = {};
      langs.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          updateData[section][lang] = req.body[section][lang];
        }
      });
    });

    updateData.sectionSeo.linkCanonical = req.body.sectionSeo.linkCanonical;

    const updatedNft = await NftPage.findOneAndUpdate({}, updateData, {
      new: true,
      upsert: true,
    });
    return sendSuccess(res, updatedNft, `Nft page updated successfully`, 200);
  } catch (err) {
    return next(err);
  }
};
const pageFetchCollectionLoad = async (req, res) => {
  try {
    authorize("read", "Nft");
    res.render("fetch-collection/fetch-collection");
  } catch (error) {
    console.log(error.message);
  }
};
const pageFetchNftLoad = async (req, res) => {
  try {
    authorize("read", "Nft");
    const collections = await TopNFT.find();
    res.render("fetch-collection/fetch-nft", {
      collections,
    });
  } catch (error) {
    console.log(error.message);
  }
};
const pageListNftLoad = async (req, res) => {
  try {
    authorize("read", "Nft");
    res.render("list-nft/list-nft");
  } catch (error) {
    console.log(error.message);
  }
};
module.exports = {
  pageHomeLoad,
  addHomePages,
  pageAboutUsLoad,
  addAboutUsPages,
  pageHowItWorksLoad,
  addHowItWorksPages,
  pageContactLoad,
  addContactPages,
  pageFaqsLoad,
  addFaqsPages,
  pageFooterLoad,
  addFooterPages,
  pageHelpSupportLoad,
  addHelpSupportPages,
  pagePrivacyPolicyLoad,
  addPrivacyPolicyPages,
  pageTermsOfUseLoad,
  addTermsOfUsePages,
  pageBlogLoad,
  addBlogPage,
  pageMetaverseLoad,
  addMetaversePage,
  pageNftLoad,
  addNftPage,
  pageFetchCollectionLoad,
  pageFetchNftLoad,
  pageListNftLoad,
};
