const MetaverseType = require("../models/metaverseTypeModel");
const AppError = require("../utils/AppError");
const sendSuccess = require("../utils/sendSuccess");
const authorize = require("../middleware/authorize");
const languages = require("../config/languages");
// Load Metaverse Type
const metaverseTypeLoad = async (req, res) => {
  authorize("read", "MetaverseType");
  try {
    res.render("metaverseType/addMetaverseType", { languages });
  } catch (error) {
    console.log(error.message);
  }
};

// Add Metaverse Type
const addMetaverseType = async (req, res, next) => {
  try {
    authorize("create", "MetaverseType"); // Check if user has permission to create metaverse type
    // Destructure validated fields from request
    // Expecting req.body.metaverseType to be an object with language keys
    // e.g. { en: { label: "Art", slug: "art" }, it: { label: "Arte", slug: "arte" }, ... }
    const { metaverseType } = req.body;

    if (!metaverseType || typeof metaverseType !== "object") {
      return res.status(400).json({ message: "Invalid metaverse type data." });
    }

    // Build the label and slug fields for the model
    const label = {};
    let mainSlug = null;

    // Use the first language with a slug as the main slug
    for (const lang of languages) {
      if (metaverseType[lang]) {
        if (metaverseType[lang].label) {
          label[lang] = metaverseType[lang].label.trim();
        }
        if (!mainSlug && metaverseType[lang].slug) {
          mainSlug = metaverseType[lang].slug.trim().toLowerCase();
        }
      }
    }

    if (!label.en || !mainSlug) {
      return res
        .status(400)
        .json({ message: "English label and at least one slug are required." });
    }

    // Check for duplicate slug
    const existing = await MetaverseType.findOne({ slug: mainSlug });
    if (existing) {
      return res
        .status(409)
        .json({ message: "A category with this slug already exists." });
    }

    // Create and save the new category
    const newCategory = new MetaverseType({
      slug: mainSlug,
      label,
    });

    await newCategory.save();

    return sendSuccess(
      res,
      newCategory,
      `Metaverse type successfully added.`,
      201
    );
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// View Metaverse Type
const viewMetaverseType = async (req, res) => {
  authorize("read", "MetaverseType"); // Check if user has permission to view metaverse type
  res.render("metaverseType/metaverseType");
};

// Controller Metaverse Type List
const fetchMetaverseTypeList = async (req, res) => {
  try {
    authorize("read", "MetaverseType"); // Check if user has permission to view metaverse type
    const { draw, start, length, search, order, columns } = req.query;

    const skip = Number(start) || 0;
    const limit = parseInt(length);
    const searchValue = search?.value?.trim() || "";

    const query = searchValue
      ? {
          $or: [
            { slug: { $regex: searchValue, $options: "i" } },
            { "label.en": { $regex: searchValue, $options: "i" } },
            { "label.it": { $regex: searchValue, $options: "i" } },
            { "label.zh": { $regex: searchValue, $options: "i" } },
            { "label.ru": { $regex: searchValue, $options: "i" } },
            { "label.ar": { $regex: searchValue, $options: "i" } },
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
    let metaverseTypeQuery = MetaverseType.find(query).skip(skip).sort(sort);
    if (limit !== -1) {
      metaverseTypeQuery = metaverseTypeQuery.limit(limit);
    }

    const [metaverseTypes, recordsTotal, recordsFiltered] = await Promise.all([
      metaverseTypeQuery,
      MetaverseType.countDocuments({}),
      MetaverseType.countDocuments(query),
    ]);

    const data = metaverseTypes.map((metaverseType, index) => ({
      checkbox: `<input type="checkbox" class="row-checkbox" value="${metaverseType._id}">`,
      sr_no: skip + index + 1,
      _id: metaverseType._id,
      slug: metaverseType.slug,
      label: metaverseType.label.en,
      action:
        req.ability && req.ability.can("update", "MetaverseType")
          ? `<a href="/edit-metaverse-type?id=${metaverseType._id}" class="btn btn-sm btn-info">Edit</a>`
          : "Permission denied",
    }));

    res.json({
      draw: Number(draw) || 1,
      recordsTotal,
      recordsFiltered,
      data,
    });
  } catch (err) {
    // console.error("Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
// Edit Metaverse Type
const editMetaverseType = async (req, res) => {
  try {
    authorize("update", "MetaverseType"); // Check if user has permission to update metaverse type
    const id = req.query.id;
    const editData = await MetaverseType.findById({ _id: id });
    if (editData) {
      res.render("metaverseType/editMetaverseType", {
        metaverseType: editData,
        languages,
      });
    } else {
      res.render("metaverseType/editMetaverseType", {
        message: "Metaverse Type not added..!!*",
      });
    }
  } catch (error) {
    console.log(error.message);
  }
};

// Update Metaverse Type
const updateMetaverseType = async (req, res, next) => {
  try {
    authorize("update", "MetaverseType"); // Check if user has permission to update metaverse type
    // Use AppError and sendSuccess for error and success responses
    const id = req.params.id;
    const { metaverseType } = req.body;

    if (!metaverseType || typeof metaverseType !== "object") {
      return next(new AppError("Invalid metaverse type data.", 400));
    }

    // Build the label and slug fields for the model
    const label = {};
    let mainSlug = null;

    // Use the first language with a slug as the main slug
    for (const lang of languages) {
      if (metaverseType[lang]) {
        if (metaverseType[lang].label) {
          label[lang] = metaverseType[lang].label.trim();
        }
        if (!mainSlug && metaverseType[lang].slug) {
          mainSlug = metaverseType[lang].slug.trim().toLowerCase();
        }
      }
    }

    if (!label.en || !mainSlug) {
      return next(
        new AppError("English label and at least one slug are required.", 400)
      );
    }

    // Check for duplicate slug (excluding current category)
    const existing = await MetaverseType.findOne({
      slug: mainSlug,
      _id: { $ne: id },
    });
    if (existing) {
      return next(
        new AppError("A category with this slug already exists.", 409)
      );
    }

    // Update the category
    const updatedMetaverseType = await MetaverseType.findByIdAndUpdate(
      id,
      { slug: mainSlug, label },
      { new: true }
    );

    if (!updatedMetaverseType) {
      return next(new AppError("Metaverse type not found.", 404));
    }

    // Success response
    return sendSuccess(
      res,
      updatedMetaverseType,
      `Metaverse type updated successfully.`
    );
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// Delete Metaverse Type
const deleteMetaverseType = async (req, res, next) => {
  try {
    authorize("delete", "MetaverseType"); // Check if user has permission to delete metaverse type
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      throw new AppError("Metaverse Type IDs are required", 400);
    }

    const result = await MetaverseType.deleteMany({ _id: { $in: ids } });

    if (result.deletedCount === 0) {
      throw new AppError("No metaverse types found to delete", 404);
    }

    return sendSuccess(res, "Metaverse types deleted successfully", {
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    next(err); // 🔁 Forward to error middleware
  }
};

module.exports = {
  metaverseTypeLoad,
  addMetaverseType,
  viewMetaverseType,
  editMetaverseType,
  updateMetaverseType,
  deleteMetaverseType,
  fetchMetaverseTypeList,
};
