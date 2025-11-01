const mongoose = require("mongoose");
require("dotenv").config();

// Import all models
const Home = require("./models/homeModel");
const AboutUs = require("./models/aboutUsModel");
const HowItWork = require("./models/howItWorkModel");
const Seo = require("./models/seoModel");
const Footer = require("./models/footerModel");
const BlogPost = require("./models/blogPostModel");
const Author = require("./models/authorModel");
const Contact = require("./models/contactModel");
const Faq = require("./models/faqModel");
const HelpSupport = require("./models/helpAndSupport");
const PrivacyPolicy = require("./models/privacyPolicyModel");
const TermsOfUse = require("./models/termsOfUseModel");
const BlogPage = require("./models/blogPageModel");
const Metaverse = require("./models/metaverseModel");
const AIDataCenter = require("./models/aiDataCenterModel");

// URL replacement function
function replaceUrl(url) {
  if (!url || typeof url !== "string") return url;

  return url.replace(
    "https://developmentteam.nyc3.digitaloceanspaces.com/",
    "https://theuniverseye.s3.me-central-1.amazonaws.com/"
  );
}

async function updateCollection(collectionName, updateFunction) {
  try {
    console.log(`\n🔄 Updating ${collectionName}...`);
    const result = await updateFunction();
    console.log(
      `✅ ${collectionName} updated successfully. Modified: ${
        result.modifiedCount || 0
      } documents`
    );
    return result;
  } catch (error) {
    console.error(`❌ Error updating ${collectionName}:`, error.message);
    return null;
  }
}

async function updateAllImageUrls() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("📦 Connected to MongoDB");

    const results = [];

    // 1. Update Home collection - including nested arrays
    results.push(
      await updateCollection("Home", async () => {
        return await Home.updateMany({}, [
          {
            $set: {
              // Direct image fields
              "sectionAIDataCenterAssets.image": {
                $replaceAll: {
                  input: "$sectionAIDataCenterAssets.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionFooter.image": {
                $replaceAll: {
                  input: "$sectionFooter.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionSeo.metaogimage": {
                $replaceAll: {
                  input: "$sectionSeo.metaogimage",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              // Update nested arrays in all language versions
              "sectionHowItWorks.en.steps": {
                $map: {
                  input: "$sectionHowItWorks.en.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionHowItWorks.it.steps": {
                $map: {
                  input: "$sectionHowItWorks.it.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionHowItWorks.zh.steps": {
                $map: {
                  input: "$sectionHowItWorks.zh.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionHowItWorks.ru.steps": {
                $map: {
                  input: "$sectionHowItWorks.ru.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionHowItWorks.ar.steps": {
                $map: {
                  input: "$sectionHowItWorks.ar.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        ]);
      })
    );

    // 2. Update AboutUs collection
    results.push(
      await updateCollection("AboutUs", async () => {
        return await AboutUs.updateMany({}, [
          {
            $set: {
              "sectionWhoWeAre.image": {
                $replaceAll: {
                  input: "$sectionWhoWeAre.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionOurVision.image": {
                $replaceAll: {
                  input: "$sectionOurVision.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionFooter.image": {
                $replaceAll: {
                  input: "$sectionFooter.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
            },
          },
        ]);
      })
    );

    // 3. Update HowItWork collection - including nested arrays
    results.push(
      await updateCollection("HowItWork", async () => {
        return await HowItWork.updateMany({}, [
          {
            $set: {
              "sectionTechnologyFlow.image": {
                $replaceAll: {
                  input: "$sectionTechnologyFlow.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionWhyItWorks.image": {
                $replaceAll: {
                  input: "$sectionWhyItWorks.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionFooter.image": {
                $replaceAll: {
                  input: "$sectionFooter.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              // Update nested arrays in all language versions
              "sectionWhoItWorks.en.steps": {
                $map: {
                  input: "$sectionWhoItWorks.en.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionWhoItWorks.it.steps": {
                $map: {
                  input: "$sectionWhoItWorks.it.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionWhoItWorks.zh.steps": {
                $map: {
                  input: "$sectionWhoItWorks.zh.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionWhoItWorks.ru.steps": {
                $map: {
                  input: "$sectionWhoItWorks.ru.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionWhoItWorks.ar.steps": {
                $map: {
                  input: "$sectionWhoItWorks.ar.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionTechnologyFlow.en.steps": {
                $map: {
                  input: "$sectionTechnologyFlow.en.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionTechnologyFlow.it.steps": {
                $map: {
                  input: "$sectionTechnologyFlow.it.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionTechnologyFlow.zh.steps": {
                $map: {
                  input: "$sectionTechnologyFlow.zh.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionTechnologyFlow.ru.steps": {
                $map: {
                  input: "$sectionTechnologyFlow.ru.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionTechnologyFlow.ar.steps": {
                $map: {
                  input: "$sectionTechnologyFlow.ar.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionWhyItWorks.en.steps": {
                $map: {
                  input: "$sectionWhyItWorks.en.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionWhyItWorks.it.steps": {
                $map: {
                  input: "$sectionWhyItWorks.it.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionWhyItWorks.zh.steps": {
                $map: {
                  input: "$sectionWhyItWorks.zh.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionWhyItWorks.ru.steps": {
                $map: {
                  input: "$sectionWhyItWorks.ru.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionWhyItWorks.ar.steps": {
                $map: {
                  input: "$sectionWhyItWorks.ar.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        image: {
                          $replaceAll: {
                            input: "$$step.image",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        ]);
      })
    );

    // 4. Update Seo collection
    results.push(
      await updateCollection("Seo", async () => {
        return await Seo.updateMany({}, [
          {
            $set: {
              metaogimage: {
                $replaceAll: {
                  input: "$metaogimage",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              sitelogoimage: {
                $replaceAll: {
                  input: "$sitelogoimage",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              sitefaviconimage: {
                $replaceAll: {
                  input: "$sitefaviconimage",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
            },
          },
        ]);
      })
    );

    // 5. Update Footer collection
    results.push(
      await updateCollection("Footer", async () => {
        return await Footer.updateMany({}, [
          {
            $set: {
              "logoSection.image": {
                $replaceAll: {
                  input: "$logoSection.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
            },
          },
        ]);
      })
    );

    // 6. Update BlogPost collection
    results.push(
      await updateCollection("BlogPost", async () => {
        return await BlogPost.updateMany({}, [
          {
            $set: {
              thumbnail: {
                $replaceAll: {
                  input: "$thumbnail",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
            },
          },
        ]);
      })
    );

    // 7. Update Author collection
    results.push(
      await updateCollection("Author", async () => {
        return await Author.updateMany({}, [
          {
            $set: {
              image: {
                $replaceAll: {
                  input: "$image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
            },
          },
        ]);
      })
    );

    // 8. Update Contact collection
    results.push(
      await updateCollection("Contact", async () => {
        return await Contact.updateMany({}, [
          {
            $set: {
              "sectionForm.image": {
                $replaceAll: {
                  input: "$sectionForm.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionInfo.addressicon": {
                $replaceAll: {
                  input: "$sectionInfo.addressicon",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionInfo.phoneicon": {
                $replaceAll: {
                  input: "$sectionInfo.phoneicon",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionInfo.emailicon": {
                $replaceAll: {
                  input: "$sectionInfo.emailicon",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
            },
          },
        ]);
      })
    );

    // 9. Update Metaverse collection
    results.push(
      await updateCollection("Metaverse", async () => {
        return await Metaverse.updateMany({}, [
          {
            $set: {
              "sectionMetaverse.thumbnail": {
                $replaceAll: {
                  input: "$sectionMetaverse.thumbnail",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionPoster.image": {
                $replaceAll: {
                  input: "$sectionPoster.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionYourJourneyStartsHere.image": {
                $replaceAll: {
                  input: "$sectionYourJourneyStartsHere.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionFromLoginToOwnership.image": {
                $replaceAll: {
                  input: "$sectionFromLoginToOwnership.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionVideoPreview.thumbnail": {
                $replaceAll: {
                  input: "$sectionVideoPreview.thumbnail",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionMetaverseIntegration.investorBehindThisImage1": {
                $replaceAll: {
                  input:
                    "$sectionMetaverseIntegration.investorBehindThisImage1",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionMetaverseIntegration.investorBehindThisImage2": {
                $replaceAll: {
                  input:
                    "$sectionMetaverseIntegration.investorBehindThisImage2",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionMetaverseIntegration.image": {
                $replaceAll: {
                  input: "$sectionMetaverseIntegration.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
            },
          },
        ]);
      })
    );

    // 10. Update AIDataCenter collection - including nested arrays
    results.push(
      await updateCollection("AIDataCenter", async () => {
        return await AIDataCenter.updateMany({}, [
          {
            $set: {
              "sectionWhatMakeAI.image": {
                $replaceAll: {
                  input: "$sectionWhatMakeAI.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionLogo.image1": {
                $replaceAll: {
                  input: "$sectionLogo.image1",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionLogo.image2": {
                $replaceAll: {
                  input: "$sectionLogo.image2",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionLogo.image3": {
                $replaceAll: {
                  input: "$sectionLogo.image3",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionLogo.image4": {
                $replaceAll: {
                  input: "$sectionLogo.image4",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionLogo.image5": {
                $replaceAll: {
                  input: "$sectionLogo.image5",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionKeyBenefits.image": {
                $replaceAll: {
                  input: "$sectionKeyBenefits.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionDemoVideo.image": {
                $replaceAll: {
                  input: "$sectionDemoVideo.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              "sectionFooter.image": {
                $replaceAll: {
                  input: "$sectionFooter.image",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
              // Update nested arrays in all language versions
              "sectionHowItWorks.en.steps": {
                $map: {
                  input: "$sectionHowItWorks.en.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        icon: {
                          $replaceAll: {
                            input: "$$step.icon",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionHowItWorks.it.steps": {
                $map: {
                  input: "$sectionHowItWorks.it.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        icon: {
                          $replaceAll: {
                            input: "$$step.icon",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionHowItWorks.zh.steps": {
                $map: {
                  input: "$sectionHowItWorks.zh.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        icon: {
                          $replaceAll: {
                            input: "$$step.icon",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionHowItWorks.ru.steps": {
                $map: {
                  input: "$sectionHowItWorks.ru.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        icon: {
                          $replaceAll: {
                            input: "$$step.icon",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
              "sectionHowItWorks.ar.steps": {
                $map: {
                  input: "$sectionHowItWorks.ar.steps",
                  as: "step",
                  in: {
                    $mergeObjects: [
                      "$$step",
                      {
                        icon: {
                          $replaceAll: {
                            input: "$$step.icon",
                            find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                            replacement:
                              "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                          },
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        ]);
      })
    );

    // Summary
    console.log("\n📊 Update Summary:");
    console.log("==================");
    let totalModified = 0;
    results.forEach((result, index) => {
      if (result && result.modifiedCount) {
        totalModified += result.modifiedCount;
        console.log(
          `Collection ${index + 1}: ${result.modifiedCount} documents updated`
        );
      }
    });
    console.log(`\n🎉 Total documents updated: ${totalModified}`);
  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
}

// Run the update
updateAllImageUrls();
