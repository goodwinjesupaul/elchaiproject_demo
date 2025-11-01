const fs = require("fs");
const path = require("path");
const Page = require("../../models/pagesModel.js");
const Upperfooter = require("../../models/upperFooterModel.js");
const connectDB = require("../../config/mongoose.js");
const {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} = require("@aws-sdk/client-s3");
// Define supported languages
const Seo = require("../../models/seoModel.js");
const languages = ["en", "ar", "it", "zh", "ru"];
const translatePageTitle = {
  en: {
    termsOfUse: "Terms of Use",
    privacyPolicy: "Privacy Policy",
  },
  ar: {
    termsOfUse: "شروط الاستخدام",
    privacyPolicy: "سياسة الخصوصية",
  },
  it: {
    termsOfUse: "Termini di utilizzo",
    privacyPolicy: "Informativa sulla privacy",
  },
  zh: {
    termsOfUse: "使用条款",
    privacyPolicy: "隐私政策",
  },
  ru: {
    termsOfUse: "Условия использования",
    privacyPolicy: "Политика конфиденциальности",
  },
};
// Dummy fallback translations (replace with actual ones if needed)
const t = {
  aboutUs: {
    title: "Contact Us",
    contentMain: "Main content",
    contentDesc: "Description content",
    button: "Contact",
  },
};

async function writeTermPolicyWebsiteJSON() {
  try {
    await connectDB();
    const page = await Page.findOne();
    const upperfooter = await Upperfooter.findOne();
    const seo = await Seo.findOne();
    if (!page) throw new Error("No page data found in DB");

    for (const lang of languages) {
      const langJSON = {
        terms_of_use: {
          pagetile: translatePageTitle[lang].termsOfUse || "Terms of Use",
          content: page.terms_of_use[lang] || "",
          contactUs: {
            title: upperfooter.contactUs[lang]?.title || t.aboutUs.title,
            contentMain:
              upperfooter.contactUs[lang]?.contentMain || t.aboutUs.contentMain,
            contentDesc:
              upperfooter.contactUs[lang]?.contentDesc || t.aboutUs.contentDesc,
            button: upperfooter.contactUs[lang]?.button || t.aboutUs.button,
            buttonLink: upperfooter?.buttonLink || "#",
            mainImage: upperfooter?.image,
          },
          seo: {
            title:
              page?.sectionSeoTerm[lang]?.metaTitle ||
              seo?.generalSeo[lang]?.title,
            metadescription:
              page?.sectionSeoTerm[lang]?.metaDescription ||
              seo?.generalSeo[lang]?.metadescription,
            linkcanonical: page?.sectionSeoTerm?.linkCanonical || "current",
            metaogtitle:
              page?.sectionSeoTerm[lang]?.metaTitle ||
              seo?.generalSeo[lang]?.metaogtitle,
            metaogurl: "current",
            metaogdescription:
              page?.sectionSeoTerm[lang]?.metaDescription ||
              seo?.generalSeo[lang]?.metaogdescription,
            metaogimage: seo?.metaogimage,
            sitelogoimage: seo?.sitelogoimage,
          },
        },
        privacy_policy: {
          pagetile: translatePageTitle[lang].privacyPolicy || "Privacy Policy",
          content: page.privacy_policy[lang] || "",
          contactUs: {
            title: upperfooter.contactUs[lang]?.title || t.aboutUs.title,
            contentMain:
              upperfooter.contactUs[lang]?.contentMain || t.aboutUs.contentMain,
            contentDesc:
              upperfooter.contactUs[lang]?.contentDesc || t.aboutUs.contentDesc,
            button: upperfooter.contactUs[lang]?.button || t.aboutUs.button,
            buttonLink: upperfooter?.buttonLink || "#",
            mainImage: upperfooter?.image,
          },
          seo: {
            title:
              page?.sectionSeoPrivacy[lang]?.metaTitle ||
              seo?.generalSeo[lang]?.title,
            metadescription:
              page?.sectionSeoPrivacy[lang]?.metaDescription ||
              seo?.generalSeo[lang]?.metadescription,
            linkcanonical: page?.sectionSeoPrivacy?.linkCanonical || "",
            metaogtitle:
              page?.sectionSeoPrivacy[lang]?.metaTitle ||
              seo?.generalSeo[lang]?.metaogtitle,
            metaogurl: "current",
            metaogdescription:
              page?.sectionSeoPrivacy[lang]?.metaDescription ||
              seo?.generalSeo[lang]?.metaogdescription,
            metaogimage: seo?.metaogimage,
            sitelogoimage: seo?.sitelogoimage,
          },
        },
      };

      // Write the file
      const outputDir = path.join(
        __dirname,
        "../../private/json/termpolicyPage"
      );
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      const outputPath = path.join(outputDir, `${lang}.json`);
      fs.writeFileSync(outputPath, JSON.stringify(langJSON, null, 2), "utf-8");

      console.log(`✅ termpolicyPage-${lang}.json written!`);
      // Upload to S3
      // AWS S3 / DigitalOcean Spaces config
      const s3Client = new S3Client({
        region: process.env.AWS_REGION, // e.g., "eu-north-1"
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID,
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        },
      });

      const fileContent = fs.readFileSync(outputPath);

      const command = new PutObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME, // Bucket name from .env
        Key: `private/json/termpolicyPage/${lang}.json`, // Path inside the bucket
        Body: fileContent,
        ContentType: "application/json",
        //ACL: "public-read", // Optional, for public access
      });

      const response = await s3Client.send(command);
      console.log(
        `✅ termpolicyPage-${lang}.json uploaded to Spaces successfully!`
      );
      // Upload to S3 End
    }
  } catch (err) {
    console.error(
      "❌ Error generating termpolicyPage.json files:",
      err.message
    );
  }
}

module.exports = writeTermPolicyWebsiteJSON;
