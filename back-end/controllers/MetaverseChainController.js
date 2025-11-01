const MetaverseChain = require("../models/metaverseChainModel");
const AppError = require("../utils/AppError");
const sendSuccess = require("../utils/sendSuccess");
const authorize = require("../middleware/authorize");
const languages = require("../config/languages");
// Load Metaverse Chain
const metaverseChainLoad = async (req, res) => {
  authorize("read", "MetaverseChain");
  try {
    res.render("metaverseChain/addMetaverseChain", { languages });
  } catch (error) {
    console.log(error.message);
  }
};

// Add Metaverse Chain
const addMetaverseChain = async (req, res, next) => {
  try {
    authorize("create", "MetaverseChain"); // Check if user has permission to create metaverse chain
    // Destructure validated fields from request
    // Expecting req.body.metaverseChain to be an object with language keys
    // e.g. { en: { label: "Art", slug: "art" }, it: { label: "Arte", slug: "arte" }, ... }
    const { metaverseChain } = req.body;

    if (!metaverseChain || typeof metaverseChain !== "object") {
      return res.status(400).json({ message: "Invalid metaverse chain data." });
    }

    // Build the label and slug fields for the model
    const label = {};
    let mainSlug = null;

    // Use the first language with a slug as the main slug
    for (const lang of languages) {
      if (metaverseChain[lang]) {
        if (metaverseChain[lang].label) {
          label[lang] = metaverseChain[lang].label.trim();
        }
        if (!mainSlug && metaverseChain[lang].slug) {
          mainSlug = metaverseChain[lang].slug.trim().toLowerCase();
        }
      }
    }

    if (!label.en || !mainSlug) {
      return res
        .status(400)
        .json({ message: "English label and at least one slug are required." });
    }

    // Check for duplicate slug
    const existing = await MetaverseChain.findOne({ slug: mainSlug });
    if (existing) {
      return res
        .status(409)
        .json({ message: "A category with this slug already exists." });
    }

    // Create and save the new category
    const newCategory = new MetaverseChain({
      slug: mainSlug,
      label,
    });

    await newCategory.save();

    return sendSuccess(
      res,
      newCategory,
      `Metaverse chain successfully added.`,
      201
    );
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// View Metaverse Chain
const viewMetaverseChain = async (req, res) => {
  authorize("read", "MetaverseChain"); // Check if user has permission to view metaverse chain
  res.render("metaverseChain/metaverseChain");
};

// Controller Metaverse Chain List
const fetchMetaverseChainList = async (req, res) => {
  try {
    authorize("read", "MetaverseChain"); // Check if user has permission to view metaverse chain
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
    let metaverseChainQuery = MetaverseChain.find(query).skip(skip).sort(sort);
    if (limit !== -1) {
      metaverseChainQuery = metaverseChainQuery.limit(limit);
    }

    const [metaverseChains, recordsTotal, recordsFiltered] = await Promise.all([
      metaverseChainQuery,
      MetaverseChain.countDocuments({}),
      MetaverseChain.countDocuments(query),
    ]);

    const data = metaverseChains.map((metaverseChain, index) => ({
      checkbox: `<input type="checkbox" class="row-checkbox" value="${metaverseChain._id}">`,
      sr_no: skip + index + 1,
      _id: metaverseChain._id,
      slug: metaverseChain.slug,
      label: metaverseChain.label.en,
      action:
        req.ability && req.ability.can("update", "MetaverseChain")
          ? `<a href="/edit-metaverse-chain?id=${metaverseChain._id}" class="btn btn-sm btn-info">Edit</a>`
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
// Edit Metaverse Chain
const editMetaverseChain = async (req, res) => {
  try {
    authorize("update", "MetaverseChain"); // Check if user has permission to update metaverse chain
    const id = req.query.id;
    const editData = await MetaverseChain.findById({ _id: id });
    if (editData) {
      res.render("metaverseChain/editMetaverseChain", {
        metaverseChain: editData,
        languages,
      });
    } else {
      res.render("metaverseChain/editMetaverseChain", {
        message: "Metaverse Chain not added..!!*",
      });
    }
  } catch (error) {
    console.log(error.message);
  }
};

// Update Metaverse Chain
const updateMetaverseChain = async (req, res, next) => {
  try {
    authorize("update", "MetaverseChain"); // Check if user has permission to update metaverse chain
    // Use AppError and sendSuccess for error and success responses
    const id = req.params.id;
    const { metaverseChain } = req.body;

    if (!metaverseChain || typeof metaverseChain !== "object") {
      return next(new AppError("Invalid metaverse chain data.", 400));
    }

    // Build the label and slug fields for the model
    const label = {};
    let mainSlug = null;

    // Use the first language with a slug as the main slug
    for (const lang of languages) {
      if (metaverseChain[lang]) {
        if (metaverseChain[lang].label) {
          label[lang] = metaverseChain[lang].label.trim();
        }
        if (!mainSlug && metaverseChain[lang].slug) {
          mainSlug = metaverseChain[lang].slug.trim().toLowerCase();
        }
      }
    }

    if (!label.en || !mainSlug) {
      return next(
        new AppError("English label and at least one slug are required.", 400)
      );
    }

    // Check for duplicate slug (excluding current category)
    const existing = await MetaverseChain.findOne({
      slug: mainSlug,
      _id: { $ne: id },
    });
    if (existing) {
      return next(
        new AppError("A category with this slug already exists.", 409)
      );
    }

    // Update the category
    const updatedMetaverseChain = await MetaverseChain.findByIdAndUpdate(
      id,
      { slug: mainSlug, label },
      { new: true }
    );

    if (!updatedMetaverseChain) {
      return next(new AppError("Metaverse chain not found.", 404));
    }

    // Success response
    return sendSuccess(
      res,
      updatedMetaverseChain,
      `Metaverse chain updated successfully.`
    );
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// Delete Metaverse Chain
const deleteMetaverseChain = async (req, res, next) => {
  try {
    authorize("delete", "MetaverseChain"); // Check if user has permission to delete metaverse chain
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      throw new AppError("Metaverse Chain IDs are required", 400);
    }

    const result = await MetaverseChain.deleteMany({ _id: { $in: ids } });

    if (result.deletedCount === 0) {
      throw new AppError("No metaverse chains found to delete", 404);
    }

    return sendSuccess(res, "Metaverse chains deleted successfully", {
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    next(err); // 🔁 Forward to error middleware
  }
};

module.exports = {
  metaverseChainLoad,
  addMetaverseChain,
  viewMetaverseChain,
  editMetaverseChain,
  updateMetaverseChain,
  deleteMetaverseChain,
  fetchMetaverseChainList,
};
