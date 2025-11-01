const Metaverse = require("../models/metaverseModel");
const AppError = require("../utils/AppError");
const sendSuccess = require("../utils/sendSuccess");
const authorize = require("../middleware/authorize");
const languages = require("../config/languages");
const MetaverseCategory = require("../models/metaverseCategoryModel");
const MetaverseType = require("../models/metaverseTypeModel");
const MetaverseChain = require("../models/metaverseChainModel");
const dayjs = require("dayjs");
// Load Metaverse
const metaverseLoad = async (req, res) => {
  authorize("read", "Metaverse");
  try {
    // Fetch all metaverse categories, types, and chains
    const [categories, types, chains] = await Promise.all([
      MetaverseCategory.find({}),
      MetaverseType.find({}),
      MetaverseChain.find({}),
    ]);
    res.render("metaverse/addMetaverse", {
      languages,
      categories,
      types,
      chains,
    });
  } catch (error) {
    console.log(error.message);
  }
};

// Add Metaverse
const addMetaverse = async (req, res, next) => {
  try {
    authorize("create", "Metaverse"); // Check if user has permission to create metaverse
    // Parse form data for all languages and fields as per the addMetaverse.ejs structure
    // Get all languages
    const allLanguages = languages;

    const metaverseData = {};

    // Section: Metaverse
    metaverseData.sectionMetaverse = {
      title: {},
      shortDescription: {},
      slug: req.body.sectionMetaverse?.slug || "",
      category: req.body.sectionMetaverse?.category || null,
      type: req.body.sectionMetaverse?.type || null,
      chain: req.body.sectionMetaverse?.chain || null,
      is_featured: req.body.sectionMetaverse?.is_featured || false,
    };
    if (req?.files?.sectionMetaversethumbnailImage) {
      metaverseData.sectionMetaverse.thumbnail =
        req?.files?.sectionMetaversethumbnailImage[0]?.location;
    }

    allLanguages.forEach((lang) => {
      metaverseData.sectionMetaverse.title[lang] =
        req.body.sectionMetaverse?.[lang]?.title || "";
      metaverseData.sectionMetaverse.shortDescription[lang] =
        req.body.sectionMetaverse?.[lang]?.shortDescription || "";
    });

    // Section: Poster
    metaverseData.sectionPoster = {};
    [
      "bigHeading",
      "description",
      "buttonTitle",
      "imageBottomTitle",
      "dataCenterTitle",
      "dataCenterValue",
      "concurrentUsersTitle",
      "concurrentUsersValue",
      "enterprisePartnersTitle",
      "enterprisePartnersValue",
    ].forEach((field) => {
      metaverseData.sectionPoster[field] = {};
      allLanguages.forEach((lang) => {
        metaverseData.sectionPoster[field][lang] =
          req.body.sectionPoster?.[lang]?.[field] || "";
      });
    });

    metaverseData.sectionPoster.buttonLink =
      req.body.sectionPoster?.buttonLink || "";

    if (req?.files?.sectionPosterImage) {
      metaverseData.sectionPoster.image =
        req?.files?.sectionPosterImage[0]?.location;
    }

    // Section: Your Journey Starts Here
    metaverseData.sectionYourJourneyStartsHere = {
      title: {},
      description: {},
      buttonTitle: {},
    };

    metaverseData.sectionYourJourneyStartsHere.buttonLink =
      req.body.sectionYourJourneyStartsHere?.buttonLink || "";

    if (req?.files?.sectionYourJourneyStartsHereImage) {
      metaverseData.sectionYourJourneyStartsHere.image =
        req?.files?.sectionYourJourneyStartsHereImage[0]?.location;
    }

    ["title", "description", "buttonTitle"].forEach((field) => {
      allLanguages.forEach((lang) => {
        metaverseData.sectionYourJourneyStartsHere[field][lang] =
          req.body.sectionYourJourneyStartsHere?.[lang]?.[field] || "";
      });
    });

    // Section: From Login To Ownership
    metaverseData.sectionFromLoginToOwnership = {
      title: {},
      list: [], // Add logic if list needs translation
    };
    if (req?.files?.sectionFromLoginToOwnershipImage) {
      metaverseData.sectionFromLoginToOwnership.image =
        req?.files?.sectionFromLoginToOwnershipImage[0]?.location;
    }

    allLanguages.forEach((lang) => {
      metaverseData.sectionFromLoginToOwnership.title[lang] =
        req.body.sectionFromLoginToOwnership?.[lang]?.title || "";
    });
    // 2. Prepare the translated list (assuming you want list per step across all langs)

    for (let i = 0; i < 5; i++) {
      const listItem = {
        title: {},
      };
      allLanguages.forEach((lang) => {
        listItem.title[lang] =
          req.body.sectionFromLoginToOwnership?.[lang]?.steps?.[i]?.title || "";
      });
      metaverseData.sectionFromLoginToOwnership.list.push(listItem);
    }

    // Section: Video Preview
    metaverseData.sectionVideoPreview = {
      title: {},
      videoLink: req.body.sectionVideoPreview?.videoLink || "",
    };
    if (req?.files?.sectionVideoPreviewthumbnail) {
      metaverseData.sectionVideoPreview.thumbnail =
        req?.files?.sectionVideoPreviewthumbnail[0]?.location;
    }
    allLanguages.forEach((lang) => {
      metaverseData.sectionVideoPreview.title[lang] =
        req.body.sectionVideoPreview?.[lang]?.title || "";
    });

    // Section: Metaverse Integration
    metaverseData.sectionMetaverseIntegration = {
      title: {},
      description: {},
      InvestorSatisfiedTitle: {},
      InvestorSatisfiedValue: {},
      InvestorBehindThisTitle: {},
    };

    if (
      req?.files?.sectionMetaverseIntegrationDesignedForVisionaryInvestorsImage
    ) {
      metaverseData.sectionMetaverseIntegration.designedForVisionaryInvestorsImage =
        req?.files?.sectionMetaverseIntegrationDesignedForVisionaryInvestorsImage[0]?.location;
    }
    if (req?.files?.sectionMetaverseIntegrationInvestorBehindThisImage1) {
      metaverseData.sectionMetaverseIntegration.investorBehindThisImage1 =
        req?.files?.sectionMetaverseIntegrationInvestorBehindThisImage1[0]?.location;
    }
    if (req?.files?.sectionMetaverseIntegrationInvestorBehindThisImage2) {
      metaverseData.sectionMetaverseIntegration.investorBehindThisImage2 =
        req?.files?.sectionMetaverseIntegrationInvestorBehindThisImage2[0]?.location;
    }
    if (req?.files?.sectionMetaverseIntegrationImage) {
      metaverseData.sectionMetaverseIntegration.image =
        req?.files?.sectionMetaverseIntegrationImage[0]?.location;
    }
    [
      "title",
      "description",
      "investorSatisfiedTitle",
      "investorSatisfiedValue",
      "investorBehindThisTitle",
    ].forEach((field) => {
      metaverseData.sectionMetaverseIntegration[field] = {};
      allLanguages.forEach((lang) => {
        metaverseData.sectionMetaverseIntegration[field][lang] =
          req.body.sectionMetaverseIntegration?.[lang]?.[field] || "";
      });
    });

    // Section: Ready to Experience the Future
    metaverseData.sectionReadyToExperienceTheFuture = {
      title: {},
      description: {},
      buttonTitle: {},
      buttonLink: req.body.sectionReadyToExperienceTheFuture?.buttonLink || "",
    };

    ["title", "description", "buttonTitle"].forEach((field) => {
      allLanguages.forEach((lang) => {
        metaverseData.sectionReadyToExperienceTheFuture[field][lang] =
          req.body.sectionReadyToExperienceTheFuture?.[lang]?.[field] || "";
      });
    });

    // Section: SEO
    metaverseData.sectionSeo = {
      en: {
        metaTitle: req.body.sectionSeo?.en?.metaTitle || "",
        metaDescription: req.body.sectionSeo?.en?.metaDescription || "",
      },
      it: {
        metaTitle: req.body.sectionSeo?.it?.metaTitle || "",
        metaDescription: req.body.sectionSeo?.it?.metaDescription || "",
      },
      zh: {
        metaTitle: req.body.sectionSeo?.zh?.metaTitle || "",
        metaDescription: req.body.sectionSeo?.zh?.metaDescription || "",
      },
      ru: {
        metaTitle: req.body.sectionSeo?.ru?.metaTitle || "",
        metaDescription: req.body.sectionSeo?.ru?.metaDescription || "",
      },
      ar: {
        metaTitle: req.body.sectionSeo?.ar?.metaTitle || "",
        metaDescription: req.body.sectionSeo?.ar?.metaDescription || "",
      },
      linkCanonical: req.body.sectionSeo?.linkCanonical || "",
    };

    const newMetaverse = await Metaverse.create(metaverseData);
    // Send success response
    return sendSuccess(res, newMetaverse, "Metaverse created successfully.");
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// View Metaverse
const viewMetaverse = async (req, res) => {
  authorize("read", "Metaverse"); // Check if user has permission to view metaverse
  res.render("metaverse/metaverse");
};

// Controller Metaverse List
const fetchMetaverseList = async (req, res) => {
  try {
    authorize("read", "Metaverse"); // Check if user has permission to view metaverse
    const { draw, start, length, search, order, columns } = req.query;

    const skip = Number(start) || 0;
    const limit = parseInt(length);
    const searchValue = search?.value?.trim() || "";

    const query = searchValue
      ? {
          $or: [
            { slug: { $regex: searchValue, $options: "i" } },
            {
              "sectionMetaverse.title.en": {
                $regex: searchValue,
                $options: "i",
              },
            },
            {
              "sectionMetaverse.title.it": {
                $regex: searchValue,
                $options: "i",
              },
            },
            {
              "sectionMetaverse.title.zh": {
                $regex: searchValue,
                $options: "i",
              },
            },
            {
              "sectionMetaverse.title.ru": {
                $regex: searchValue,
                $options: "i",
              },
            },
            {
              "sectionMetaverse.title.ar": {
                $regex: searchValue,
                $options: "i",
              },
            },
          ],
        }
      : {};

    // Sorting
    let sort = { createdAt: -1 };
    if (order?.length && columns?.length) {
      const orderCol = order[0].column;
      const orderDir = order[0].dir;
      const orderBy = columns[orderCol]?.data;
      if (orderBy) {
        sort = { [orderBy]: orderDir === "asc" ? 1 : -1 };
      }
    }

    // Query with optional limit
    let metaverseQuery = Metaverse.find(query)
      .populate("sectionMetaverse.category", "label")
      .populate("sectionMetaverse.type", "label")
      .populate("sectionMetaverse.chain", "label")
      .skip(skip)
      .sort(sort);

    if (limit !== -1) {
      metaverseQuery = metaverseQuery.limit(limit);
    }

    const [metaverses, recordsTotal, recordsFiltered] = await Promise.all([
      metaverseQuery,
      Metaverse.countDocuments({}),
      Metaverse.countDocuments(query),
    ]);

    const data = metaverses.map((metaverse, index) => ({
      checkbox: `<input type="checkbox" class="row-checkbox" value="${metaverse._id}">`,
      sr_no: skip + index + 1,
      _id: metaverse._id,
      thumbnail: `<img src="${metaverse.sectionMetaverse.thumbnail}" width="60" height="60">`,
      title: metaverse.sectionMetaverse.title.en,
      category: metaverse.sectionMetaverse.category.label.en,
      type: metaverse.sectionMetaverse.type.label.en,
      chain: metaverse.sectionMetaverse.chain.label.en,
      is_featured: metaverse.sectionMetaverse.is_featured,
      action:
        req.ability && req.ability.can("update", "Metaverse")
          ? `<a href="/edit-metaverse?id=${metaverse._id}" class="btn btn-sm btn-info">Edit</a>`
          : "Permission denied",
    }));

    res.json({
      draw: Number(draw) || 1,
      recordsTotal,
      recordsFiltered,
      data,
    });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ message: "Server Error" + err.message });
  }
};
// Edit Metaverse
const editMetaverse = async (req, res) => {
  try {
    authorize("update", "Metaverse"); // Check if user has permission to update metaverse
    const id = req.query.id;
    const editData = await Metaverse.findById({ _id: id })
      .populate("sectionMetaverse.category", "label")
      .populate("sectionMetaverse.type", "label")
      .populate("sectionMetaverse.chain", "label");

    const [categories, types, chains] = await Promise.all([
      MetaverseCategory.find({}),
      MetaverseType.find({}),
      MetaverseChain.find({}),
    ]);

    if (editData) {
      res.render("metaverse/editMetaverse", {
        metaverse: editData,
        languages,
        categories,
        types,
        chains,
      });
    } else {
      res.render("metaverse/editMetaverse", {
        message: "Metaverse not added..!!*",
        categories,
      });
    }
  } catch (error) {
    console.log(error.message);
  }
};

// Update Metaverse
const updateMetaverse = async (req, res, next) => {
  try {
    authorize("update", "Metaverse"); // Check if user has permission to update metaverse
    const oldMetaverse = await Metaverse.findById({ _id: req.params.id });
    const id = req.params.id;

    // Get all languages
    const allLanguages = languages;

    const metaverseData = {};

    // Section: Metaverse
    metaverseData.sectionMetaverse = {
      title: {},
      shortDescription: {},
      slug: req.body.sectionMetaverse?.slug || "",
      category: req.body.sectionMetaverse?.category || null,
      type: req.body.sectionMetaverse?.type || null,
      chain: req.body.sectionMetaverse?.chain || null,
      is_featured: req.body.sectionMetaverse?.is_featured || false,
    };
    if (req?.files?.sectionMetaversethumbnailImage) {
      metaverseData.sectionMetaverse.thumbnail =
        req?.files?.sectionMetaversethumbnailImage[0]?.location;
    } else {
      metaverseData.sectionMetaverse.thumbnail =
        oldMetaverse.sectionMetaverse.thumbnail;
    }

    allLanguages.forEach((lang) => {
      metaverseData.sectionMetaverse.title[lang] =
        req.body.sectionMetaverse?.[lang]?.title || "";
      metaverseData.sectionMetaverse.shortDescription[lang] =
        req.body.sectionMetaverse?.[lang]?.shortDescription || "";
    });
    if (req.body.sectionMetaverse?.is_featured) {
      metaverseData.sectionMetaverse.is_featured =
        req.body.sectionMetaverse?.is_featured;
    } else {
      metaverseData.sectionMetaverse.is_featured =
        oldMetaverse.sectionMetaverse.is_featured;
    }

    // Section: Poster
    metaverseData.sectionPoster = {};
    [
      "bigHeading",
      "description",
      "buttonTitle",
      "imageBottomTitle",
      "dataCenterTitle",
      "dataCenterValue",
      "concurrentUsersTitle",
      "concurrentUsersValue",
      "enterprisePartnersTitle",
      "enterprisePartnersValue",
    ].forEach((field) => {
      metaverseData.sectionPoster[field] = {};
      allLanguages.forEach((lang) => {
        metaverseData.sectionPoster[field][lang] =
          req.body.sectionPoster?.[lang]?.[field] || "";
      });
    });
    metaverseData.sectionPoster.buttonLink =
      req.body.sectionPoster?.buttonLink || "";

    if (req?.files?.sectionPosterImage) {
      metaverseData.sectionPoster.image =
        req?.files?.sectionPosterImage[0]?.location;
    } else {
      metaverseData.sectionPoster.image = oldMetaverse.sectionPoster.image;
    }

    // Section: Your Journey Starts Here
    metaverseData.sectionYourJourneyStartsHere = {
      title: {},
      description: {},
      buttonTitle: {},
      buttonLink: req.body.sectionYourJourneyStartsHere?.buttonLink || "",
    };
    if (req?.files?.sectionYourJourneyStartsHereImage) {
      metaverseData.sectionYourJourneyStartsHere.image =
        req?.files?.sectionYourJourneyStartsHereImage[0]?.location;
    } else {
      metaverseData.sectionYourJourneyStartsHere.image =
        oldMetaverse.sectionYourJourneyStartsHere.image;
    }
    ["title", "description", "buttonTitle"].forEach((field) => {
      allLanguages.forEach((lang) => {
        metaverseData.sectionYourJourneyStartsHere[field][lang] =
          req.body.sectionYourJourneyStartsHere?.[lang]?.[field] || "";
      });
    });

    // Section: From Login To Ownership
    metaverseData.sectionFromLoginToOwnership = {
      title: {},
      list: [],
    };
    if (req?.files?.sectionFromLoginToOwnershipImage) {
      metaverseData.sectionFromLoginToOwnership.image =
        req?.files?.sectionFromLoginToOwnershipImage[0]?.location;
    } else {
      metaverseData.sectionFromLoginToOwnership.image =
        oldMetaverse.sectionFromLoginToOwnership.image;
    }

    allLanguages.forEach((lang) => {
      metaverseData.sectionFromLoginToOwnership.title[lang] =
        req.body.sectionFromLoginToOwnership?.[lang]?.title || "";
    });

    for (let i = 0; i < 5; i++) {
      const listItem = {
        title: {},
      };
      allLanguages.forEach((lang) => {
        listItem.title[lang] =
          req.body.sectionFromLoginToOwnership?.[lang]?.steps?.[i]?.title || "";
      });
      metaverseData.sectionFromLoginToOwnership.list.push(listItem);
    }

    // Section: Video Preview
    metaverseData.sectionVideoPreview = {
      title: {},
      videoLink: req.body.sectionVideoPreview?.videoLink || "",
    };
    if (req?.files?.sectionVideoPreviewthumbnail) {
      metaverseData.sectionVideoPreview.thumbnail =
        req?.files?.sectionVideoPreviewthumbnail[0]?.location;
    } else {
      metaverseData.sectionVideoPreview.thumbnail =
        oldMetaverse.sectionVideoPreview.thumbnail;
    }
    allLanguages.forEach((lang) => {
      metaverseData.sectionVideoPreview.title[lang] =
        req.body.sectionVideoPreview?.[lang]?.title || "";
    });

    // Section: Metaverse Integration
    metaverseData.sectionMetaverseIntegration = {
      title: {},
      description: {},
      InvestorSatisfiedTitle: {},
      InvestorSatisfiedValue: {},
      InvestorBehindThisTitle: {},
    };

    if (
      req?.files?.sectionMetaverseIntegrationDesignedForVisionaryInvestorsImage
    ) {
      metaverseData.sectionMetaverseIntegration.designedForVisionaryInvestorsImage =
        req?.files?.sectionMetaverseIntegrationDesignedForVisionaryInvestorsImage[0]?.location;
    } else {
      metaverseData.sectionMetaverseIntegration.designedForVisionaryInvestorsImage =
        oldMetaverse.sectionMetaverseIntegration.designedForVisionaryInvestorsImage;
    }

    if (req?.files?.sectionMetaverseIntegrationInvestorBehindThisImage1) {
      metaverseData.sectionMetaverseIntegration.investorBehindThisImage1 =
        req?.files?.sectionMetaverseIntegrationInvestorBehindThisImage1[0]?.location;
    } else {
      metaverseData.sectionMetaverseIntegration.investorBehindThisImage1 =
        oldMetaverse.sectionMetaverseIntegration.investorBehindThisImage1;
    }
    if (req?.files?.sectionMetaverseIntegrationInvestorBehindThisImage2) {
      metaverseData.sectionMetaverseIntegration.investorBehindThisImage2 =
        req?.files?.sectionMetaverseIntegrationInvestorBehindThisImage2[0]?.location;
    } else {
      metaverseData.sectionMetaverseIntegration.investorBehindThisImage2 =
        oldMetaverse.sectionMetaverseIntegration.investorBehindThisImage2;
    }
    if (req?.files?.sectionMetaverseIntegrationImage) {
      metaverseData.sectionMetaverseIntegration.image =
        req?.files?.sectionMetaverseIntegrationImage[0]?.location;
    } else {
      metaverseData.sectionMetaverseIntegration.image =
        oldMetaverse.sectionMetaverseIntegration.image;
    }
    [
      "title",
      "description",
      "investorSatisfiedTitle",
      "investorSatisfiedValue",
      "investorBehindThisTitle",
    ].forEach((field) => {
      metaverseData.sectionMetaverseIntegration[field] = {};
      allLanguages.forEach((lang) => {
        metaverseData.sectionMetaverseIntegration[field][lang] =
          req.body.sectionMetaverseIntegration?.[lang]?.[field] || "";
      });
    });

    // Section: Ready to Experience the Future
    metaverseData.sectionReadyToExperienceTheFuture = {
      title: {},
      description: {},
      buttonTitle: {},
      buttonLink: req.body.sectionReadyToExperienceTheFuture?.buttonLink || "",
    };

    ["title", "description", "buttonTitle"].forEach((field) => {
      allLanguages.forEach((lang) => {
        metaverseData.sectionReadyToExperienceTheFuture[field][lang] =
          req.body.sectionReadyToExperienceTheFuture?.[lang]?.[field] || "";
      });
    });

    // Section: SEO
    metaverseData.sectionSeo = {
      en: {
        metaTitle: req.body.sectionSeo?.en?.metaTitle || "",
        metaDescription: req.body.sectionSeo?.en?.metaDescription || "",
      },
      it: {
        metaTitle: req.body.sectionSeo?.it?.metaTitle || "",
        metaDescription: req.body.sectionSeo?.it?.metaDescription || "",
      },
      zh: {
        metaTitle: req.body.sectionSeo?.zh?.metaTitle || "",
        metaDescription: req.body.sectionSeo?.zh?.metaDescription || "",
      },
      ru: {
        metaTitle: req.body.sectionSeo?.ru?.metaTitle || "",
        metaDescription: req.body.sectionSeo?.ru?.metaDescription || "",
      },
      ar: {
        metaTitle: req.body.sectionSeo?.ar?.metaTitle || "",
        metaDescription: req.body.sectionSeo?.ar?.metaDescription || "",
      },
      linkCanonical: req.body.sectionSeo?.linkCanonical || "",
    };

    const updatedMetaverse = await Metaverse.findByIdAndUpdate(
      id,
      metaverseData,
      { new: true }
    );

    if (!updatedMetaverse) {
      throw new AppError("Metaverse not found", 404);
    }

    return sendSuccess(
      res,
      updatedMetaverse,
      "Metaverse updated successfully."
    );
  } catch (err) {
    return next(err);
  }
};
// Set Author Status

const toggleMetaverseFeatured = async (req, res, next) => {
  try {
    authorize("update", "Metaverse"); // Check if user has permission to update metaverse
    const { is_featured } = req.body;
    const metaverseId = req.params.id;

    const metaverse = await Metaverse.findByIdAndUpdate(
      metaverseId,
      { "sectionMetaverse.is_featured": is_featured == 1 ? 1 : 0 },
      { new: true }
    );

    if (!metaverse) {
      return next(new AppError("Metaverse not found", 404)); // 🔁 Send to error handler
    }

    const statusText = metaverse.is_featured == 1 ? "enabled" : "disabled";

    return sendSuccess(
      res,
      null,
      `Metaverse "${metaverse.sectionMetaverse.title.en}" is now ${statusText}.`
    );
  } catch (error) {
    next(error); // 🔁 Forward to errorHandler
  }
};
// Delete Metaverse
const deleteMetaverse = async (req, res, next) => {
  try {
    authorize("delete", "Metaverse"); // Check if user has permission to delete metaverse
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      throw new AppError("Metaverse IDs are required", 400);
    }

    const result = await Metaverse.deleteMany({ _id: { $in: ids } });

    if (result.deletedCount === 0) {
      throw new AppError("No metaverses found to delete", 404);
    }

    return sendSuccess(res, "Metaverses deleted successfully", {
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    next(err); // 🔁 Forward to error middleware
  }
};

module.exports = {
  metaverseLoad,
  addMetaverse,
  viewMetaverse,
  editMetaverse,
  updateMetaverse,
  deleteMetaverse,
  fetchMetaverseList,
  toggleMetaverseFeatured,
};
