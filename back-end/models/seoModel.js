const mongoose = require("mongoose");

const seoSchema = new mongoose.Schema({
  generalSeo: {
    en: {
      title: String,
      metadescription: String,
      metaogtitle: String,
      metaogdescription: String,
      linkcanonical: String,
    },
    it: {
      title: String,
      metadescription: String,
      metaogtitle: String,
      metaogdescription: String,
      linkcanonical: String,
    },
    zh: {
      title: String,
      metadescription: String,
      metaogtitle: String,
      metaogdescription: String,
      linkcanonical: String,
    },
    ru: {
      title: String,
      metadescription: String,
      metaogtitle: String,
      metaogdescription: String,
      linkcanonical: String,
    },
    ar: {
      title: String,
      metadescription: String,
      metaogtitle: String,
      metaogdescription: String,
      linkcanonical: String,
    },
  },
  metaogimage: {
    type: String,
  },
  sitelogoimage: {
    type: String,
  },
  sitefaviconimage: {
    type: String,
  },
});

module.exports = mongoose.model("Seo", seoSchema);
