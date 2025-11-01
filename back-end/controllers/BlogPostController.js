const BlogPost = require("../models/blogPostModel");
const AppError = require("../utils/AppError");
const sendSuccess = require("../utils/sendSuccess");
const authorize = require("../middleware/authorize");
const languages = require("../config/languages");
const BlogPostCategory = require("../models/blogPostCategoryModel");
const Author = require("../models/authorModel");
const BlogTag = require("../models/blogPostTagModel");
const dayjs = require("dayjs");
// Load Blog Post
const blogPostLoad = async (req, res) => {
  authorize("read", "BlogPost");
  try {
    // Fetch all blog categories, authors, and tags
    const [categories, authors, tags] = await Promise.all([
      BlogPostCategory.find({}),
      Author.find({}),
      BlogTag.find({}),
    ]);
    res.render("blogPost/addBlogPost", {
      languages,
      categories,
      authors,
      tags,
    });
  } catch (error) {
    console.log(error.message);
  }
};

// Add Blog Post
const addBlogPost = async (req, res, next) => {
  try {
    authorize("create", "BlogPost"); // Check if user has permission to create blog post
    // Extract blog post data from request body
    const { blogPost } = req.body;

    if (!blogPost || typeof blogPost !== "object") {
      return next(new AppError("Invalid blog post data.", 400));
    }

    // Build the localized fields for title, content, and short_description
    // Store all language keys and whether they are empty or not
    const title = {};
    for (const lang of languages) {
      title[lang] = blogPost[lang]["title"];
    }
    const short_description = {};
    for (const lang of languages) {
      short_description[lang] = blogPost[lang]["shortDescription"];
    }
    const content = {};
    for (const lang of languages) {
      content[lang] = blogPost[lang]["content"];
    }

    if (!title.en) {
      return next(new AppError("English title is required.", 400));
    }

    // Slug is required and must be unique
    let mainSlug = blogPost["slug"]
      ? blogPost["slug"].trim().toLowerCase()
      : null;

    if (!mainSlug) {
      return next(new AppError("Slug is required.", 400));
    }

    // Check for duplicate slug
    const existing = await BlogPost.findOne({ slug: mainSlug });
    if (existing) {
      return next(
        new AppError("A blog post with this slug already exists.", 409)
      );
    }

    // Prepare the new blog post object
    const newBlogPost = new BlogPost({
      title,
      slug: mainSlug,
      content,
      short_description,
      author: blogPost["author"] || null,
      published_at: blogPost["published_at"] || Date.now(),
      category: blogPost["category"] || null,
      tags: Array.isArray(blogPost["tags"]) ? blogPost["tags"] : [],
      views: blogPost["views"] || 0,
    });

    const sections = ["sectionSeo"];
    sections.forEach((section) => {
      newBlogPost[section] = {};
      languages.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          newBlogPost[section][lang] = req.body[section][lang];
        }
      });
    });
    if (req?.files?.blogPostthumbnailImage) {
      newBlogPost.thumbnail = req?.files?.blogPostthumbnailImage[0]?.location;
    }
    newBlogPost.sectionSeo.linkCanonical = req.body.sectionSeo.linkCanonical;
    // Save the blog post
    await newBlogPost.save();
    // Success response
    return sendSuccess(res, newBlogPost, "Blog post added successfully.");
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// View Blog Post
const viewBlogPost = async (req, res) => {
  authorize("read", "BlogPost"); // Check if user has permission to view blog post
  res.render("blogPost/blogPost");
};

// Controller Blog Post List
const fetchBlogPostList = async (req, res) => {
  try {
    authorize("read", "BlogPost"); // Check if user has permission to view blog post
    const { draw, start, length, search, order, columns } = req.query;

    const skip = Number(start) || 0;
    const limit = parseInt(length);
    const searchValue = search?.value?.trim() || "";

    const query = searchValue
      ? {
          $or: [
            { slug: { $regex: searchValue, $options: "i" } },
            { "title.en": { $regex: searchValue, $options: "i" } },
            { "title.it": { $regex: searchValue, $options: "i" } },
            { "title.zh": { $regex: searchValue, $options: "i" } },
            { "title.ru": { $regex: searchValue, $options: "i" } },
            { "title.ar": { $regex: searchValue, $options: "i" } },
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
    let blogPostQuery = BlogPost.find(query)
      .populate("author", "name")
      .populate("category", "label")
      .populate("tags", "label")
      .skip(skip)
      .sort(sort);

    if (limit !== -1) {
      blogPostQuery = blogPostQuery.limit(limit);
    }

    const [blogPosts, recordsTotal, recordsFiltered] = await Promise.all([
      blogPostQuery,
      BlogPost.countDocuments({}),
      BlogPost.countDocuments(query),
    ]);

    const data = blogPosts.map((blogPost, index) => ({
      checkbox: `<input type="checkbox" class="row-checkbox" value="${blogPost._id}">`,
      sr_no: skip + index + 1,
      _id: blogPost._id,
      slug: blogPost.slug,
      thumbnail: `<img src="${blogPost.thumbnail}" width="60" height="60">`,
      title: blogPost.title.en,
      author: blogPost.author.name.en,
      category: blogPost.category.label.en,
      published_at: dayjs(blogPost.published_at).format("DD-MMM-YYYY"),
      action:
        req.ability && req.ability.can("update", "BlogPost")
          ? `<a href="/edit-blog-post?id=${blogPost._id}" class="btn btn-sm btn-info">Edit</a>`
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
// Edit Blog Post
const editBlogPost = async (req, res) => {
  try {
    authorize("update", "BlogPost"); // Check if user has permission to update blog post
    const id = req.query.id;
    const editData = await BlogPost.findById({ _id: id })
      .populate("author", "name")
      .populate("category", "label")
      .populate("tags", "label");
    console.log(editData);
    const [categories, authors, tags] = await Promise.all([
      BlogPostCategory.find({}),
      Author.find({}),
      BlogTag.find({}),
    ]);

    if (editData) {
      res.render("blogPost/editBlogPost", {
        blogPost: editData,
        languages,
        categories,
        authors,
        tags,
      });
    } else {
      res.render("blogPost/editBlogPost", {
        message: "Blog Post not added..!!*",
        categories,
        authors,
        tags,
      });
    }
  } catch (error) {
    console.log(error.message);
  }
};

// Update Blog Tag
const updateBlogPost = async (req, res, next) => {
  try {
    authorize("update", "BlogPost"); // Check if user has permission to update blog post

    const { blogPost } = req.body;
    const id = req.params.id;
    // const oldblogPost = await BlogPost.findById({ _id: id });
    if (!id) {
      return next(new AppError("Blog post ID is required.", 400));
    }

    if (!blogPost || typeof blogPost !== "object") {
      return next(new AppError("Invalid blog post data.", 400));
    }

    // Build the localized fields for title, content, and short_description
    const title = {};
    for (const lang of languages) {
      title[lang] = blogPost[lang]?.["title"];
    }
    const short_description = {};
    for (const lang of languages) {
      short_description[lang] = blogPost[lang]?.["shortDescription"];
    }
    const content = {};
    for (const lang of languages) {
      content[lang] = blogPost[lang]?.["content"];
    }

    if (!title.en) {
      return next(new AppError("English title is required.", 400));
    }

    // Slug is required and must be unique (except for this post)
    let mainSlug = blogPost["slug"]
      ? blogPost["slug"].trim().toLowerCase()
      : null;

    if (!mainSlug) {
      return next(new AppError("Slug is required.", 400));
    }

    // Check for duplicate slug (exclude current post)
    const existing = await BlogPost.findOne({
      slug: mainSlug,
      _id: { $ne: id },
    });
    if (existing) {
      return next(
        new AppError("A blog post with this slug already exists.", 409)
      );
    }

    // Prepare the update object
    const updateObj = {
      title,
      slug: mainSlug,
      content,
      short_description,
      author: blogPost["author"] || null,
      published_at: blogPost["published_at"] || Date.now(),
      category: blogPost["category"] || null,
      tags: Array.isArray(blogPost["tags"]) ? blogPost["tags"] : [],
      views: blogPost["views"] || 0,
    };

    // Handle sectionSeo and other sections
    const sections = ["sectionSeo"];
    sections.forEach((section) => {
      updateObj[section] = {};
      languages.forEach((lang) => {
        if (req.body?.[section]?.[lang]) {
          updateObj[section][lang] = req.body[section][lang];
        }
      });
    });

    // Handle thumbnail image update if provided
    if (req?.files?.blogPostthumbnailImage) {
      updateObj.thumbnail = req?.files?.blogPostthumbnailImage[0]?.location;
    }
    // Handle linkCanonical for sectionSeo
    if (
      req.body.sectionSeo &&
      req.body.sectionSeo.linkCanonical !== undefined
    ) {
      if (!updateObj.sectionSeo) updateObj.sectionSeo = {};
      updateObj.sectionSeo.linkCanonical = req.body.sectionSeo.linkCanonical;
    }

    // Update the blog post
    const updatedBlogPost = await BlogPost.findByIdAndUpdate(
      id,
      { $set: updateObj },
      { new: true }
    );

    if (!updatedBlogPost) {
      return next(new AppError("Blog post not found.", 404));
    }

    return sendSuccess(res, updatedBlogPost, "Blog post updated successfully.");
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// Delete Blog Post
const deleteBlogPost = async (req, res, next) => {
  try {
    authorize("delete", "BlogPost"); // Check if user has permission to delete blog post
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      throw new AppError("Blog Post IDs are required", 400);
    }

    const result = await BlogPost.deleteMany({ _id: { $in: ids } });

    if (result.deletedCount === 0) {
      throw new AppError("No blog posts found to delete", 404);
    }

    return sendSuccess(res, "Blog posts deleted successfully", {
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    next(err); // 🔁 Forward to error middleware
  }
};

module.exports = {
  blogPostLoad,
  addBlogPost,
  viewBlogPost,
  editBlogPost,
  updateBlogPost,
  deleteBlogPost,
  fetchBlogPostList,
};
