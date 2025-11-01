const MetaverseCategory = require("../models/metaverseCategoryModel");
const AppError = require("../utils/AppError");
const sendSuccess = require("../utils/sendSuccess");
const authorize = require("../middleware/authorize");
const languages = require("../config/languages");
// Load Metaverse Category
const metaverseCategoryLoad = async (req, res) => {
  authorize("read", "MetaverseCategory");
  try {
    res.render("metaverseCategory/addMetaverseCategory", { languages });
  } catch (error) {
    console.log(error.message);
  }
};

// Add Metaverse Category
const addMetaverseCategory = async (req, res, next) => {
  try {
    authorize("create", "MetaverseCategory"); // Check if user has permission to create metaverse category
    // Destructure validated fields from request
    // Expecting req.body.metaverseCategory to be an object with language keys
    // e.g. { en: { label: "Art", slug: "art" }, it: { label: "Arte", slug: "arte" }, ... }
    const { metaverseCategory } = req.body;

    if (!metaverseCategory || typeof metaverseCategory !== "object") {
      return res
        .status(400)
        .json({ message: "Invalid metaverse category data." });
    }

    // Build the label and slug fields for the model
    const label = {};
    let mainSlug = null;

    // Use the first language with a slug as the main slug
    for (const lang of languages) {
      if (metaverseCategory[lang]) {
        if (metaverseCategory[lang].label) {
          label[lang] = metaverseCategory[lang].label.trim();
        }
        if (!mainSlug && metaverseCategory[lang].slug) {
          mainSlug = metaverseCategory[lang].slug.trim().toLowerCase();
        }
      }
    }

    if (!label.en || !mainSlug) {
      return res
        .status(400)
        .json({ message: "English label and at least one slug are required." });
    }

    // Check for duplicate slug
    const existing = await MetaverseCategory.findOne({ slug: mainSlug });
    if (existing) {
      return res
        .status(409)
        .json({ message: "A category with this slug already exists." });
    }

    // Create and save the new category
    const newCategory = new MetaverseCategory({
      slug: mainSlug,
      label,
    });

    await newCategory.save();

    return sendSuccess(
      res,
      newCategory,
      `Metaverse category successfully added.`,
      201
    );
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// View Metaverse Category
const viewMetaverseCategory = async (req, res) => {
  authorize("read", "MetaverseCategory"); // Check if user has permission to view metaverse category
  res.render("metaverseCategory/metaverseCategory");
};

// Controller Metaverse Category List
const fetchMetaverseCategoryList = async (req, res) => {
  try {
    authorize("read", "MetaverseCategory"); // Check if user has permission to view metaverse category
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
    let metaverseCategoryQuery = MetaverseCategory.find(query)
      .skip(skip)
      .sort(sort);
    if (limit !== -1) {
      metaverseCategoryQuery = metaverseCategoryQuery.limit(limit);
    }

    const [metaverseCategories, recordsTotal, recordsFiltered] =
      await Promise.all([
        metaverseCategoryQuery,
        MetaverseCategory.countDocuments({}),
        MetaverseCategory.countDocuments(query),
      ]);

    const data = metaverseCategories.map((metaverseCategory, index) => ({
      checkbox: `<input type="checkbox" class="row-checkbox" value="${metaverseCategory._id}">`,
      sr_no: skip + index + 1,
      _id: metaverseCategory._id,
      slug: metaverseCategory.slug,
      label: metaverseCategory.label.en,
      action:
        req.ability && req.ability.can("update", "MetaverseCategory")
          ? `<a href="/edit-metaverse-category?id=${metaverseCategory._id}" class="btn btn-sm btn-info">Edit</a>`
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
// Edit Metaverse Category
const editMetaverseCategory = async (req, res) => {
  try {
    authorize("update", "MetaverseCategory"); // Check if user has permission to update metaverse category
    const id = req.query.id;
    const editData = await MetaverseCategory.findById({ _id: id });
    if (editData) {
      res.render("metaverseCategory/editMetaverseCategory", {
        metaverseCategory: editData,
        languages,
      });
    } else {
      res.render("metaverseCategory/editMetaverseCategory", {
        message: "Metaverse Category not added..!!*",
      });
    }
  } catch (error) {
    console.log(error.message);
  }
};

// Update Metaverse Category
const updateMetaverseCategory = async (req, res, next) => {
  try {
    authorize("update", "MetaverseCategory"); // Check if user has permission to update metaverse category
    // Use AppError and sendSuccess for error and success responses
    const id = req.params.id;
    const { metaverseCategory } = req.body;

    if (!metaverseCategory || typeof metaverseCategory !== "object") {
      return next(new AppError("Invalid metaverse category data.", 400));
    }

    // Build the label and slug fields for the model
    const label = {};
    let mainSlug = null;

    // Use the first language with a slug as the main slug
    for (const lang of languages) {
      if (metaverseCategory[lang]) {
        if (metaverseCategory[lang].label) {
          label[lang] = metaverseCategory[lang].label.trim();
        }
        if (!mainSlug && metaverseCategory[lang].slug) {
          mainSlug = metaverseCategory[lang].slug.trim().toLowerCase();
        }
      }
    }

    if (!label.en || !mainSlug) {
      return next(
        new AppError("English label and at least one slug are required.", 400)
      );
    }

    // Check for duplicate slug (excluding current category)
    const existing = await MetaverseCategory.findOne({
      slug: mainSlug,
      _id: { $ne: id },
    });
    if (existing) {
      return next(
        new AppError("A category with this slug already exists.", 409)
      );
    }

    // Update the category
    const updatedMetaverseCategory = await MetaverseCategory.findByIdAndUpdate(
      id,
      { slug: mainSlug, label },
      { new: true }
    );

    if (!updatedMetaverseCategory) {
      return next(new AppError("Metaverse category not found.", 404));
    }

    // Success response
    return sendSuccess(
      res,
      updatedMetaverseCategory,
      `Metaverse category updated successfully.`
    );
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// Delete Metaverse Category
const deleteMetaverseCategory = async (req, res, next) => {
  try {
    authorize("delete", "MetaverseCategory"); // Check if user has permission to delete metaverse category
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      throw new AppError("Metaverse Category IDs are required", 400);
    }

    const result = await MetaverseCategory.deleteMany({ _id: { $in: ids } });

    if (result.deletedCount === 0) {
      throw new AppError("No metaverse categories found to delete", 404);
    }

    return sendSuccess(res, "Metaverse categories deleted successfully", {
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    next(err); // 🔁 Forward to error middleware
  }
};

module.exports = {
  metaverseCategoryLoad,
  addMetaverseCategory,
  viewMetaverseCategory,
  editMetaverseCategory,
  updateMetaverseCategory,
  deleteMetaverseCategory,
  fetchMetaverseCategoryList,
};
