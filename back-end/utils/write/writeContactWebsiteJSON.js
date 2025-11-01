const fs = require("fs");
const path = require("path");
const Contact = require("../../models/contactModel.js");
const Footer = require("../../models/footerModel.js");
const connectDB = require("../../config/mongoose.js");
const Seo = require("../../models/seoModel.js");
const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
// Define supported languages
const languages = ["en", "ar", "it", "zh", "ru"];

async function writeContactWebsiteJSON() {
  try {
    await connectDB();
    const contact = await Contact.findOne();
    const seo = await Seo.findOne();
    if (!contact) throw new Error("No contact data found in DB");

    const footer = await Footer.findOne();
    const newAddress = footer?.addressDet || "";
    const newPhone = footer?.numberPhoneDet || "";
    const newEmail = footer?.emailDet || "";

    function extractSrc(iframeHtml) {
      if (!iframeHtml) return "";
      const match = iframeHtml.match(/src\s*=\s*"(.*?)"/i);
      return match ? match[1] : "";
    }
    // Loop through each language
    for (const lang of languages) {
      // Read JSON file
      const jsonFilePath = path.join(
        __dirname,
        `./translations/contactus/${lang}.json`
      );
      const data = await fs.promises.readFile(jsonFilePath, "utf8");
      const jsonData = JSON.parse(data);

      const langJSON = {
        poster: {
          title:
            contact?.topHeader[lang]?.smallHeading || jsonData.poster.title,
          contentMain:
            contact?.topHeader[lang]?.bigHeading || jsonData.poster.contentMain,
          contentDesc:
            contact?.topHeader[lang]?.description ||
            jsonData.poster.contentDesc,
          mainImage: jsonData.poster.mainImage,
        },
        mapscript: {
          script: extractSrc(contact?.sectionForm?.script || ""),
        },
        form: {
          title:
            contact?.sectionForm[lang]?.smallHeading || jsonData.form.title,
          contentMain:
            contact?.sectionForm[lang]?.bigHeading || jsonData.form.contentMain,
          input: {
            name: {
              label: jsonData.form.input.name.label,
              placeholder: jsonData.form.input.name.placeholder,
            },
            email: {
              label: jsonData.form.input.email.label,
              placeholder: jsonData.form.input.email.label,
            },
            phone: {
              label: jsonData.form.input.phone.label,
              placeholder: jsonData.form.input.phone.label,
            },
            message: {
              label: jsonData.form.input.message.label,
              placeholder: jsonData.form.input.message.label,
            },
          },
          checkbox: contact?.sectionForm[lang]?.terms || jsonData.form.checkbox,
          button: jsonData.form.button,
        },
        socialContact: [
          {
            title: jsonData.socialContact[0].title,
            desc: newAddress || jsonData.socialContact.desc,
            image: contact?.addressicon || "",
          },
          {
            title: jsonData.socialContact[1].title,
            desc: newPhone || jsonData.socialContact.desc,
            image: contact?.phoneicon || "",
          },
          {
            title: jsonData.socialContact[2].title,
            desc: newEmail || jsonData.socialContact.desc,
            image: contact?.emailicon || "",
          },
        ],
        seo: {
          title:
            contact?.sectionSeo[lang]?.metaTitle ||
            seo?.generalSeo[lang]?.title,
          metadescription:
            contact?.sectionSeo[lang]?.metaDescription ||
            seo?.generalSeo[lang]?.metadescription,
          linkcanonical: contact?.sectionSeo?.linkCanonical || "current",
          metaogtitle:
            contact?.sectionSeo[lang]?.metaTitle ||
            seo?.generalSeo[lang]?.metaogtitle,
          metaogurl: "current",
          metaogdescription:
            contact?.sectionSeo[lang]?.metaDescription ||
            seo?.generalSeo[lang]?.metaogdescription,
          metaogimage: seo?.metaogimage,
          sitelogoimage: seo?.sitelogoimage,
        },
      };

      // Write the file
      const outputDir = path.join(__dirname, "../../private/json/contactPage");
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      const outputPath = path.join(outputDir, `${lang}.json`);
      fs.writeFileSync(outputPath, JSON.stringify(langJSON, null, 2), "utf-8");
      console.log(`✅ contactPage-${lang}.json written!`);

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
        Key: `private/json/contactPage/${lang}.json`, // Path inside the bucket
        Body: fileContent,
        ContentType: "application/json",
        // ACL: "public-read", // Optional, for public access
      });

      const response = await s3Client.send(command);
      console.log(
        `✅ contactPage-${lang}.json uploaded to Spaces successfully!`
      );
      // Upload to S3 End
    }
  } catch (err) {
    console.error("❌ Error generating contactPage JSON files:", err.message);
  }
}

module.exports = writeContactWebsiteJSON;
