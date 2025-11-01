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
const Metaverse = require("./models/metaverseModel");
const AIDataCenter = require("./models/aiDataCenterModel");
const GeneralLogo = require("./models/generalLogoModel");

async function updateAllImageUrls() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.DB_CONNECTION, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("📦 Connected to MongoDB");

    const results = [];

    // 1. Update Home collection
    console.log("\n🔄 Updating Home collection...");
    const homeResult = await Home.updateMany({}, [
      {
        $set: {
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
        },
      },
    ]);
    console.log(
      `✅ Home updated. Modified: ${homeResult.modifiedCount} documents`
    );
    results.push(homeResult);

    // 2. Update AboutUs collection
    console.log("\n🔄 Updating AboutUs collection...");
    const aboutResult = await AboutUs.updateMany({}, [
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
    console.log(
      `✅ AboutUs updated. Modified: ${aboutResult.modifiedCount} documents`
    );
    results.push(aboutResult);

    // 3. Update HowItWork collection
    console.log("\n🔄 Updating HowItWork collection...");
    const howItWorkResult = await HowItWork.updateMany({}, [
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
        },
      },
    ]);
    console.log(
      `✅ HowItWork updated. Modified: ${howItWorkResult.modifiedCount} documents`
    );
    results.push(howItWorkResult);

    // 4. Update Seo collection - including all SEO image fields
    console.log("\n🔄 Updating Seo collection...");
    const seoResult = await Seo.updateMany({}, [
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
    console.log(
      `✅ Seo updated. Modified: ${seoResult.modifiedCount} documents`
    );
    results.push(seoResult);

    // 5. Update Footer collection
    console.log("\n🔄 Updating Footer collection...");
    const footerResult = await Footer.updateMany({}, [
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
    console.log(
      `✅ Footer updated. Modified: ${footerResult.modifiedCount} documents`
    );
    results.push(footerResult);

    // 6. Update BlogPost collection - thumbnail field
    console.log("\n🔄 Updating BlogPost collection...");
    const blogPostResult = await BlogPost.updateMany({}, [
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
    console.log(
      `✅ BlogPost updated. Modified: ${blogPostResult.modifiedCount} documents`
    );
    results.push(blogPostResult);

    // 7. Update Author collection
    console.log("\n🔄 Updating Author collection...");
    const authorResult = await Author.updateMany({}, [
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
    console.log(
      `✅ Author updated. Modified: ${authorResult.modifiedCount} documents`
    );
    results.push(authorResult);

    // 8. Update Contact collection
    console.log("\n🔄 Updating Contact collection...");
    const contactResult = await Contact.updateMany({}, [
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
    console.log(
      `✅ Contact updated. Modified: ${contactResult.modifiedCount} documents`
    );
    results.push(contactResult);

    // 9. Update Metaverse collection - including all thumbnail and investor image fields
    console.log("\n🔄 Updating Metaverse collection...");
    const metaverseResult = await Metaverse.updateMany({}, [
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
              input: "$sectionMetaverseIntegration.investorBehindThisImage1",
              find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
              replacement:
                "https://theuniverseye.s3.me-central-1.amazonaws.com/",
            },
          },
          "sectionMetaverseIntegration.investorBehindThisImage2": {
            $replaceAll: {
              input: "$sectionMetaverseIntegration.investorBehindThisImage2",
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
    console.log(
      `✅ Metaverse updated. Modified: ${metaverseResult.modifiedCount} documents`
    );
    results.push(metaverseResult);

    // 10. Update AIDataCenter collection
    console.log("\n🔄 Updating AIDataCenter collection...");
    const aiDataCenterResult = await AIDataCenter.updateMany({}, [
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
        },
      },
    ]);
    console.log(
      `✅ AIDataCenter updated. Modified: ${aiDataCenterResult.modifiedCount} documents`
    );
    results.push(aiDataCenterResult);

    // 11. Update GeneralLogo collection - logos array
    console.log("\n🔄 Updating GeneralLogo collection...");
    const generalLogoResult = await GeneralLogo.updateMany({}, [
      {
        $set: {
          logos: {
            $map: {
              input: "$logos",
              as: "logo",
              in: {
                $replaceAll: {
                  input: "$$logo",
                  find: "https://developmentteam.nyc3.digitaloceanspaces.com/",
                  replacement:
                    "https://theuniverseye.s3.me-central-1.amazonaws.com/",
                },
              },
            },
          },
        },
      },
    ]);
    console.log(
      `✅ GeneralLogo updated. Modified: ${generalLogoResult.modifiedCount} documents`
    );
    results.push(generalLogoResult);

    // Summary
    console.log("\n📊 Update Summary:");
    console.log("==================");
    let totalModified = 0;
    const collectionNames = [
      "Home",
      "AboutUs",
      "HowItWork",
      "Seo",
      "Footer",
      "BlogPost",
      "Author",
      "Contact",
      "Metaverse",
      "AIDataCenter",
      "GeneralLogo",
    ];

    results.forEach((result, index) => {
      if (result && result.modifiedCount) {
        totalModified += result.modifiedCount;
        console.log(
          `${collectionNames[index]}: ${result.modifiedCount} documents updated`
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
