const mongoose = require("mongoose");

const footerSchema = new mongoose.Schema({
  logoSection: {
    en: {
      description: String,
    },
    it: {
      description: String,
    },
    zh: {
      description: String,
    },
    ru: {
      description: String,
    },
    ar: {
      description: String,
    },
    image: {
      type: String,
    },
  },
  linkSection: {
    en: {
      Title1: String,
      Title2: String,
    },
    it: {
      Title1: String,
      Title2: String,
    },
    zh: {
      Title1: String,
      Title2: String,
    },
    ru: {
      Title1: String,
      Title2: String,
    },
    ar: {
      Title1: String,
      Title2: String,
    },
  },
  bottomSection: {
    en: {
      copyright: String,
      privacyPolicyTitle: String,
      privacyPolicylink: String,
      termsOfUseTitle: String,
      termsOfUselink: String,
    },
    it: {
      copyright: String,
      privacyPolicyTitle: String,
      privacyPolicylink: String,
      termsOfUseTitle: String,
      termsOfUselink: String,
    },
    zh: {
      copyright: String,
      privacyPolicyTitle: String,
      privacyPolicylink: String,
      termsOfUseTitle: String,
      termsOfUselink: String,
    },
    ru: {
      copyright: String,
      privacyPolicyTitle: String,
      privacyPolicylink: String,
      termsOfUseTitle: String,
      termsOfUselink: String,
    },
    ar: {
      copyright: String,
      privacyPolicyTitle: String,
      privacyPolicylink: String,
      termsOfUseTitle: String,
      termsOfUselink: String,
    },
  },
  letsGetLatestOurNFTupdate: {
    en: {
      smallHeading: String,
      description: String,
      inputplaceholder: String,
      buttonTitle: String,
    },
    it: {
      smallHeading: String,
      description: String,
      inputplaceholder: String,
      buttonTitle: String,
    },
    zh: {
      smallHeading: String,
      description: String,
      inputplaceholder: String,
      buttonTitle: String,
    },
    ru: {
      smallHeading: String,
      description: String,
      inputplaceholder: String,
      buttonTitle: String,
    },
    ar: {
      smallHeading: String,
      description: String,
      inputplaceholder: String,
      buttonTitle: String,
    },
  },
});

module.exports = mongoose.model("Footer", footerSchema);
