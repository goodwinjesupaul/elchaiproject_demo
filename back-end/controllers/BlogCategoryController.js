const BlogPostCategory = require("../models/blogPostCategoryModel");
const AppError = require("../utils/AppError");
const sendSuccess = require("../utils/sendSuccess");
const authorize = require("../middleware/authorize");
const languages = require("../config/languages");
// Load Blog Category
const blogCategoryLoad = async (req, res) => {
  authorize("read", "BlogCategory");
  try {
    res.render("blogCategory/addBlogCategory", { languages });
  } catch (error) {
    console.log(error.message);
  }
};

// Add Blog Category
const addBlogCategory = async (req, res, next) => {
  try {
    authorize("create", "BlogCategory"); // Check if user has permission to create blog category
    // Destructure validated fields from request
    // Expecting req.body.blogCategory to be an object with language keys
    // e.g. { en: { label: "Art", slug: "art" }, it: { label: "Arte", slug: "arte" }, ... }
    const { blogCategory } = req.body;

    if (!blogCategory || typeof blogCategory !== "object") {
      return res.status(400).json({ message: "Invalid blog category data." });
    }

    // Build the label and slug fields for the model
    const label = {};
    let mainSlug = null;

    // Use the first language with a slug as the main slug
    for (const lang of languages) {
      if (blogCategory[lang]) {
        if (blogCategory[lang].label) {
          label[lang] = blogCategory[lang].label.trim();
        }
        if (!mainSlug && blogCategory[lang].slug) {
          mainSlug = blogCategory[lang].slug.trim().toLowerCase();
        }
      }
    }

    if (!label.en || !mainSlug) {
      return res
        .status(400)
        .json({ message: "English label and at least one slug are required." });
    }

    // Check for duplicate slug
    const existing = await BlogPostCategory.findOne({ slug: mainSlug });
    if (existing) {
      return res
        .status(409)
        .json({ message: "A category with this slug already exists." });
    }

    // Create and save the new category
    const newCategory = new BlogPostCategory({
      slug: mainSlug,
      label,
    });

    await newCategory.save();

    return sendSuccess(
      res,
      newCategory,
      `Blog category successfully added.`,
      201
    );
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// View Blog Category
const viewBlogCategory = async (req, res) => {
  authorize("read", "BlogCategory"); // Check if user has permission to view blog category
  res.render("blogCategory/blogCategory");
};

// Controller Blog Category List
const fetchBlogCategoryList = async (req, res) => {
  try {
    authorize("read", "BlogCategory"); // Check if user has permission to view blog category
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
    let blogCategoryQuery = BlogPostCategory.find(query).skip(skip).sort(sort);
    if (limit !== -1) {
      blogCategoryQuery = blogCategoryQuery.limit(limit);
    }

    const [blogCategories, recordsTotal, recordsFiltered] = await Promise.all([
      blogCategoryQuery,
      BlogPostCategory.countDocuments({}),
      BlogPostCategory.countDocuments(query),
    ]);

    const data = blogCategories.map((blogCategory, index) => ({
      checkbox: `<input type="checkbox" class="row-checkbox" value="${blogCategory._id}">`,
      sr_no: skip + index + 1,
      _id: blogCategory._id,
      slug: blogCategory.slug,
      label: blogCategory.label.en,
      action:
        req.ability && req.ability.can("update", "BlogCategory")
          ? `<a href="/edit-blog-category?id=${blogCategory._id}" class="btn btn-sm btn-info">Edit</a>`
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
// Edit Blog Category
const editBlogCategory = async (req, res) => {
  try {
    authorize("update", "BlogCategory"); // Check if user has permission to update blog category
    const id = req.query.id;
    const editData = await BlogPostCategory.findById({ _id: id });
    if (editData) {
      res.render("blogCategory/editBlogCategory", {
        blogCategory: editData,
        languages,
      });
    } else {
      res.render("blogCategory/editBlogCategory", {
        message: "Blog Category not added..!!*",
      });
    }
  } catch (error) {
    console.log(error.message);
  }
};

// Update Blog Category
const updateBlogCategory = async (req, res, next) => {
  try {
    authorize("update", "BlogCategory"); // Check if user has permission to update blog category
    // Use AppError and sendSuccess for error and success responses
    const id = req.params.id;
    const { blogCategory } = req.body;

    if (!blogCategory || typeof blogCategory !== "object") {
      return next(new AppError("Invalid blog category data.", 400));
    }

    // Build the label and slug fields for the model
    const label = {};
    let mainSlug = null;

    // Use the first language with a slug as the main slug
    for (const lang of languages) {
      if (blogCategory[lang]) {
        if (blogCategory[lang].label) {
          label[lang] = blogCategory[lang].label.trim();
        }
        if (!mainSlug && blogCategory[lang].slug) {
          mainSlug = blogCategory[lang].slug.trim().toLowerCase();
        }
      }
    }

    if (!label.en || !mainSlug) {
      return next(
        new AppError("English label and at least one slug are required.", 400)
      );
    }

    // Check for duplicate slug (excluding current category)
    const existing = await BlogPostCategory.findOne({
      slug: mainSlug,
      _id: { $ne: id },
    });
    if (existing) {
      return next(
        new AppError("A category with this slug already exists.", 409)
      );
    }

    // Update the category
    const updatedBlogCategory = await BlogPostCategory.findByIdAndUpdate(
      id,
      { slug: mainSlug, label },
      { new: true }
    );

    if (!updatedBlogCategory) {
      return next(new AppError("Blog category not found.", 404));
    }

    // Success response
    return sendSuccess(
      res,
      updatedBlogCategory,
      `Blog category updated successfully.`
    );
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// Delete Blog Category
const deleteBlogCategory = async (req, res, next) => {
  try {
    authorize("delete", "BlogCategory"); // Check if user has permission to delete blog category
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      throw new AppError("Blog Category IDs are required", 400);
    }

    const result = await BlogPostCategory.deleteMany({ _id: { $in: ids } });

    if (result.deletedCount === 0) {
      throw new AppError("No blog categories found to delete", 404);
    }

    return sendSuccess(res, "Blog categories deleted successfully", {
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    next(err); // 🔁 Forward to error middleware
  }
};

module.exports = {
  blogCategoryLoad,
  addBlogCategory,
  viewBlogCategory,
  editBlogCategory,
  updateBlogCategory,
  deleteBlogCategory,
  fetchBlogCategoryList,
};
