const BlogPostTag = require("../models/blogPostTagModel");
const AppError = require("../utils/AppError");
const sendSuccess = require("../utils/sendSuccess");
const authorize = require("../middleware/authorize");
const languages = require("../config/languages");
// Load Tag
const blogTagLoad = async (req, res) => {
  authorize("read", "BlogTag");
  try {
    res.render("blogTag/addBlogTag", { languages });
  } catch (error) {
    console.log(error.message);
  }
};

// Add Tag
const addBlogTag = async (req, res, next) => {
  try {
    authorize("create", "BlogTag"); // Check if user has permission to create blog tag
    // Destructure validated fields from request
    // Expecting req.body.blogCategory to be an object with language keys
    // e.g. { en: { label: "Art", slug: "art" }, it: { label: "Arte", slug: "arte" }, ... }
    const { blogTag } = req.body;

    if (!blogTag || typeof blogTag !== "object") {
      return res.status(400).json({ message: "Invalid blog tag data." });
    }

    // Build the label and slug fields for the model
    const label = {};
    let mainSlug = null;

    // Use the first language with a slug as the main slug
    for (const lang of languages) {
      if (blogTag[lang]) {
        if (blogTag[lang].label) {
          label[lang] = blogTag[lang].label.trim();
        }
        if (!mainSlug && blogTag[lang].slug) {
          mainSlug = blogTag[lang].slug.trim().toLowerCase();
        }
      }
    }

    if (!label.en || !mainSlug) {
      return res
        .status(400)
        .json({ message: "English label and at least one slug are required." });
    }

    // Check for duplicate slug
    const existing = await BlogPostTag.findOne({ slug: mainSlug });
    if (existing) {
      return res
        .status(409)
        .json({ message: "A tag with this slug already exists." });
    }

    // Create and save the new category
    const newTag = new BlogPostTag({
      slug: mainSlug,
      label,
    });

    await newTag.save();

    return sendSuccess(res, newTag, `Blog tag successfully added.`, 201);
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// View Blog Tag
const viewBlogTag = async (req, res) => {
  authorize("read", "BlogTag"); // Check if user has permission to view blog tag
  res.render("blogTag/blogTag");
};

// Controller Blog Tag List
const fetchBlogTagList = async (req, res) => {
  try {
    authorize("read", "BlogTag"); // Check if user has permission to view blog tag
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
    let blogTagQuery = BlogPostTag.find(query).skip(skip).sort(sort);
    if (limit !== -1) {
      blogTagQuery = blogTagQuery.limit(limit);
    }

    const [blogTags, recordsTotal, recordsFiltered] = await Promise.all([
      blogTagQuery,
      BlogPostTag.countDocuments({}),
      BlogPostTag.countDocuments(query),
    ]);

    const data = blogTags.map((blogTag, index) => ({
      checkbox: `<input type="checkbox" class="row-checkbox" value="${blogTag._id}">`,
      sr_no: skip + index + 1,
      _id: blogTag._id,
      slug: blogTag.slug,
      label: blogTag.label.en,
      action:
        req.ability && req.ability.can("update", "BlogTag")
          ? `<a href="/edit-blog-tag?id=${blogTag._id}" class="btn btn-sm btn-info">Edit</a>`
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
// Edit Blog Tag
const editBlogTag = async (req, res) => {
  try {
    authorize("update", "BlogTag"); // Check if user has permission to update blog tag
    const id = req.query.id;
    const editData = await BlogPostTag.findById({ _id: id });
    if (editData) {
      res.render("blogTag/editBlogTag", {
        blogTag: editData,
        languages,
      });
    } else {
      res.render("blogTag/editBlogTag", {
        message: "Blog Tag not added..!!*",
      });
    }
  } catch (error) {
    console.log(error.message);
  }
};

// Update Blog Tag
const updateBlogTag = async (req, res, next) => {
  try {
    authorize("update", "BlogTag"); // Check if user has permission to update blog tag
    // Use AppError and sendSuccess for error and success responses
    const id = req.params.id;
    const { blogTag } = req.body;

    if (!blogTag || typeof blogTag !== "object") {
      return next(new AppError("Invalid blog tag data.", 400));
    }

    // Build the label and slug fields for the model
    const label = {};
    let mainSlug = null;

    // Use the first language with a slug as the main slug
    for (const lang of languages) {
      if (blogTag[lang]) {
        if (blogTag[lang].label) {
          label[lang] = blogTag[lang].label.trim();
        }
        if (!mainSlug && blogTag[lang].slug) {
          mainSlug = blogTag[lang].slug.trim().toLowerCase();
        }
      }
    }

    if (!label.en || !mainSlug) {
      return next(
        new AppError("English label and at least one slug are required.", 400)
      );
    }

    // Check for duplicate slug (excluding current category)
    const existing = await BlogPostTag.findOne({
      slug: mainSlug,
      _id: { $ne: id },
    });
    if (existing) {
      return next(new AppError("A tag with this slug already exists.", 409));
    }

    // Update the category
    const updatedBlogTag = await BlogPostTag.findByIdAndUpdate(
      id,
      { slug: mainSlug, label },
      { new: true }
    );

    if (!updatedBlogTag) {
      return next(new AppError("Blog tag not found.", 404));
    }

    // Success response
    return sendSuccess(res, updatedBlogTag, `Blog tag updated successfully.`);
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// Delete Blog Tag
const deleteBlogTag = async (req, res, next) => {
  try {
    authorize("delete", "BlogTag"); // Check if user has permission to delete blog tag
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      throw new AppError("Blog Tag IDs are required", 400);
    }

    const result = await BlogPostTag.deleteMany({ _id: { $in: ids } });

    if (result.deletedCount === 0) {
      throw new AppError("No blog tags found to delete", 404);
    }

    return sendSuccess(res, "Blog tags deleted successfully", {
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    next(err); // 🔁 Forward to error middleware
  }
};

module.exports = {
  blogTagLoad,
  addBlogTag,
  viewBlogTag,
  editBlogTag,
  updateBlogTag,
  deleteBlogTag,
  fetchBlogTagList,
};
