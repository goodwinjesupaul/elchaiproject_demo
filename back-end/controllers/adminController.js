require("dotenv").config();
const Social = require("../models/socialModel");
const Footer = require("../models/footerModel");
const languages = require("../config/languages");
const generalDataQueue = require("../queues/generalData.queue");
const Seo = require("../models/seoModel");
const GeneralLogo = require("../models/generalLogoModel.js");
const AppError = require("../utils/AppError");
const sendSuccess = require("../utils/sendSuccess");
// Manage social
const manageSocial = async (req, res) => {
  try {
    const socialData = await Social.findOne({});
    res.render("social/social", {
      socialData: socialData,
      languages: languages,
    });
  } catch (error) {
    console.log(error.message);
  }
};

// Update Social
const updateSocial = async (req, res, next) => {
  try {
    const updateData = {
      facebook: req.body.facebook,
      xcom: req.body.xcom,
      instagram: req.body.instagram,
      behance: req.body.behance,
      youtube: req.body.youtube,
      linkden: req.body.linkden,
    };
    let social = await Social.findOne();
    if (!social) {
      // Create new social settings if none exist
      social = new Social(updateData);
    } else {
      // Update existing social settings
      Object.assign(social, updateData);
    }
    await social.save();
    return sendSuccess(res, social, `Social updated successfully`, 200);
  } catch (err) {
    return next(err);
  }
};

// Manage General Logo
const manageGeneralLogo = async (req, res) => {
  try {
    const generalLogoData = await GeneralLogo.findOne({});
    res.render("general-logo/general-logo", {
      generalLogoData: generalLogoData,
      languages: languages,
    });
  } catch (error) {
    console.log(error.message);
  }
};

// Update General Logo
const updateGeneralLogo = async (req, res, next) => {
  try {
    const { body, files } = req;
    const generalLogo = await GeneralLogo.findOne({});
    // Handle up to 5 logos
    if (!generalLogo) {
      // If no GeneralLogo exists, create a new one
      const newLogos = [];
      for (let i = 0; i < 5; i++) {
        if (files && files[`logos[${i}]`] && files[`logos[${i}]`][0]) {
          newLogos[i] = files[`logos[${i}]`][0].location;
        } else {
          newLogos[i] = "";
        }
      }
      const newGeneralLogo = new GeneralLogo({
        logos: newLogos,
      });
      await newGeneralLogo.save();
      return sendSuccess(
        res,
        newGeneralLogo,
        `General Logo created successfully`,
        200
      );
    } else {
      // Update existing GeneralLogo
      for (let i = 0; i < 5; i++) {
        // Remove logo if requested
        if (body[`logos[${i}]_remove`] === "1") {
          generalLogo.logos[i] = "";
        } else if (files && files[`logos[${i}]`] && files[`logos[${i}]`][0]) {
          // Update logo if new file uploaded
          generalLogo.logos[i] = files[`logos[${i}]`][0].location;
        }
        // Otherwise, keep existing logo
      }
      await generalLogo.save();
    }
    return sendSuccess(
      res,
      generalLogo,
      `General Logo updated successfully`,
      200
    );
  } catch (err) {
    return next(err);
  }
};

// Manage Footer
const manageFooter = async (req, res) => {
  try {
    //writeFooterLangJSONs();
    const footerData = await Footer.findOne({});
    res.render("footer", { footer: footerData, languages: languages });
  } catch (error) {
    console.log(error.message);
  }
};

// Update Footer
const updateFooter = async (req, res) => {
  try {
    const { body, files } = req;
    const footer = await Footer.findOne({});
    if (!footer) {
      req.flash("error", "Please first run seed");
      return res.redirect("back");
    }
    for (const lang of languages) {
      const firstSectionData = body.firstSection?.[lang] || {};
      footer.firstSection[lang] = {
        mainDisc:
          firstSectionData.mainDisc ||
          footer.firstSection[lang]?.mainDisc ||
          "",
        footerButton:
          firstSectionData.footerButton ||
          footer.firstSection[lang]?.footerButton ||
          "",
      };
    }
    for (const lang of languages) {
      const secondSectionData = body.secondSection?.[lang] || {};
      footer.secondSection[lang] = {
        copyright:
          secondSectionData.copyright ||
          footer.secondSection[lang]?.copyright ||
          "",
      };
    }

    // Footer logo image
    if (files?.image) {
      footer.image = files.image[0].location;
    }
    // footer button Link
    if (body.footerLink) {
      footer.footerLink = body.footerLink;
    } else {
      footer.footerLink = "";
    }
    // footer addressDet
    if (body.addressDet) {
      footer.addressDet = body.addressDet;
    } else {
      footer.addressDet = "";
    }
    // footer emailDet
    if (body.emailDet) {
      footer.emailDet = body.emailDet;
    } else {
      footer.emailDet = "";
    }
    // footer numberPhoneDet
    if (body.numberPhoneDet) {
      footer.numberPhoneDet = body.numberPhoneDet;
    } else {
      footer.numberPhoneDet = "";
    }
    // footer privacyPolicylink
    if (body.privacyPolicylink) {
      footer.privacyPolicylink = body.privacyPolicylink;
    } else {
      footer.privacyPolicylink = "";
    }
    // footer termsOfUselink
    if (body.termsOfUselink) {
      footer.termsOfUselink = body.termsOfUselink;
    } else {
      footer.termsOfUselink = "";
    }

    if (!footer) {
      // Create new footer settings if none exist
      footer = new Footer(footer);
    } else {
      // Update existing footer settings
      Object.assign(footer, footer);
    }
    if (await footer.save()) {
      req.flash("success", "Footer updated successfully");
    } else {
      req.flash("error", "Failed to update Footer");
    }
    generalDataQueue.add("createJson", {}, { delay: 10000 });
    res.redirect("/footer");
  } catch (error) {
    req.flash("error", "Something went wrong while updating Footer", error);
    res.redirect("/footer");
  }
};
// Manage Seo
const manageSeo = async (req, res) => {
  try {
    const seoData = await Seo.findOne({});
    res.render("seo", { seoData: seoData, languages: languages });
  } catch (error) {
    console.log(error.message);
  }
};

// Update Seo
const updateSeo = async (req, res) => {
  try {
    const { body, files } = req;
    const seo = await Seo.findOne({});
    if (!seo) {
      req.flash("error", "Please first run seed");
      return res.redirect("back");
    }
    for (const lang of languages) {
      const generalSeoData = body.generalSeo?.[lang] || {};
      seo.generalSeo[lang] = {
        title: generalSeoData.title || "",
        metadescription: generalSeoData.metadescription || "",
        metaogtitle: generalSeoData.metaogtitle || "",
        metaogdescription: generalSeoData.metaogdescription || "",
        linkcanonical: generalSeoData.linkcanonical || "",
      };
    }
    // Seo meta of  image
    if (files?.metaogimage) {
      seo.metaogimage = files.metaogimage[0].location;
    }
    // Seo Site logo image
    if (files?.sitelogoimage) {
      seo.sitelogoimage = files.sitelogoimage[0].location;
    }
    // Seo Site Favicon image
    if (files?.sitefaviconimage) {
      seo.sitefaviconimage = files.sitefaviconimage[0].location;
    }

    if (!seo) {
      // Create new footer settings if none exist
      seo = new Seo(seo);
    } else {
      // Update existing footer settings
      Object.assign(seo, seo);
    }
    if (await seo.save()) {
      req.flash("success", "Seo updated successfully");
    } else {
      req.flash("error", "Failed to update Seo");
    }
    generalDataQueue.add("createJson", {}, { delay: 10000 });
    res.redirect("/setting-seo");
  } catch (error) {
    req.flash("error", "Something went wrong while updating Seo", error);
    res.redirect("/setting-seo");
  }
};

module.exports = {
  manageSocial,
  updateSocial,
  manageGeneralLogo,
  updateGeneralLogo,
  manageFooter,
  updateFooter,
  manageSeo,
  updateSeo,
};
