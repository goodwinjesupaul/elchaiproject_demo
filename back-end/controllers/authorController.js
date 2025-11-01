const Author = require("../models/authorModel");
const AppError = require("../utils/AppError");
const sendSuccess = require("../utils/sendSuccess");
const authorize = require("../middleware/authorize");
const languages = require("../config/languages");
// Load Author
const authorLoad = async (req, res) => {
  authorize("read", "Authors");
  try {
    res.render("author/addAuthor", { languages: languages });
  } catch (error) {
    console.log(error.message);
  }
};

// Add Author
const addAuthor = async (req, res, next) => {
  try {
    authorize("create", "Authors"); // Check if user has permission to create author
    // Destructure validated fields from request
    // Get name and description according to languages
    const name = {};
    const description = {};
    languages.forEach((lang) => {
      if (req.body.name && req.body.name[lang]) {
        name[lang] = req.body.name[lang];
      }
      if (req.body.description && req.body.description[lang]) {
        description[lang] = req.body.description[lang];
      }
    });
    const { since_year, fb_url, ig_url, yt_url, website_url, is_active } =
      req.body;

    // Create new author
    const authorData = new Author({
      name,
      since_year,
      image: req.file?.location, // optional chaining
      description,
      facebook_url: fb_url,
      instagram_url: ig_url,
      youtube_url: yt_url,
      website_url,
      is_active: is_active === "on" ? 1 : 0,
    });

    // Save to DB
    const savedAuthor = await authorData.save();

    // Return success
    return sendSuccess(
      res,
      savedAuthor,
      `Author "${name}" successfully added.`,
      201
    );
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// View Author
const viewAuthor = async (req, res) => {
  authorize("read", "Authors"); // Check if user has permission to view author
  res.render("author/author");
};

// Controller Author List
const fetchAuthorList = async (req, res) => {
  try {
    authorize("read", "Authors"); // Check if user has permission to view author
    const { draw, start, length, search, order, columns } = req.query;

    const skip = Number(start) || 0;
    const limit = parseInt(length);
    const searchValue = search?.value?.trim() || "";

    const query = searchValue
      ? {
          $or: [
            { "name.en": { $regex: searchValue, $options: "i" } },
            { "description.en": { $regex: searchValue, $options: "i" } },
            { "name.it": { $regex: searchValue, $options: "i" } },
            { "description.it": { $regex: searchValue, $options: "i" } },
            { "name.zh": { $regex: searchValue, $options: "i" } },
            { "description.zh": { $regex: searchValue, $options: "i" } },
            { "name.ru": { $regex: searchValue, $options: "i" } },
            { "description.ru": { $regex: searchValue, $options: "i" } },
            { "name.ar": { $regex: searchValue, $options: "i" } },
            { "description.ar": { $regex: searchValue, $options: "i" } },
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
    let authorQuery = Author.find(query).skip(skip).sort(sort);
    if (limit !== -1) {
      authorQuery = authorQuery.limit(limit);
    }

    const [authors, recordsTotal, recordsFiltered] = await Promise.all([
      authorQuery,
      Author.countDocuments({}),
      Author.countDocuments(query),
    ]);

    const data = authors.map((author, index) => ({
      checkbox: `<input type="checkbox" class="row-checkbox" value="${author._id}">`,
      sr_no: skip + index + 1,
      _id: author._id,
      image: `<img src="${author.image}" width="60" height="60">`,
      name: author.name.en,
      description: author.description.en?.split(" ").slice(0, 100).join(" "),
      since_year: `<span class="badge badge-danger">${author.since_year}</span>`,
      status: author.is_active,
      action:
        req.ability && req.ability.can("update", "Authors")
          ? `<a href="/edit-author?id=${author._id}" class="btn btn-sm btn-info">Edit</a>`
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
// Edit Author
const editAuthor = async (req, res) => {
  try {
    authorize("update", "Authors"); // Check if user has permission to update author
    const id = req.query.id;
    const editData = await Author.findById({ _id: id });
    if (editData) {
      res.render("author/editAuthor", {
        author: editData,
        languages: languages,
      });
    } else {
      res.render("author/editAuthor", { message: "Author not added..!!*" });
    }
  } catch (error) {
    console.log(error.message);
  }
};

// Update Author
const updateAuthor = async (req, res, next) => {
  try {
    authorize("update", "Authors"); // Check if user has permission to update author
    const id = req.body.id;
    const currentAuthor = await Author.findById(id);

    if (!currentAuthor) {
      return next(new AppError("Author not found", 404));
    }
    // update name and description according to lang
    // Ensure name and description are objects with all language keys
    const name = { ...currentAuthor.name };
    const description = { ...currentAuthor.description };

    if (req.body.name) {
      Object.keys(req.body.name).forEach((lang) => {
        name[lang] = req.body.name[lang];
      });
    }
    if (req.body.description) {
      Object.keys(req.body.description).forEach((lang) => {
        description[lang] = req.body.description[lang];
      });
    }

    // Prepare update object
    const updateData = {
      name,
      since_year: req.body.since_year,
      description,
      facebook_url: req.body.fb_url || "",
      instagram_url: req.body.ig_url || "",
      youtube_url: req.body.yt_url || "",
      website_url: req.body.website_url || "",
      is_active: req.body.is_active === "on" ? 1 : 0,
    };

    // Just replace the URL directly from multer (S3/Spaces)
    if (req.file?.location) {
      updateData.image = req.file.location;
    }

    const updatedAuthor = await Author.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    return sendSuccess(
      res,
      updatedAuthor,
      `Author "${updatedAuthor.name}" successfully updated.`,
      200
    );
  } catch (err) {
    return next(err);
  }
};

// Set Author Status

const toggleAuthorStatus = async (req, res, next) => {
  try {
    authorize("update", "Authors"); // Check if user has permission to update author
    const { is_active } = req.body;
    const authorId = req.params.id;

    const author = await Author.findByIdAndUpdate(
      authorId,
      { is_active: is_active == 1 ? 1 : 0 },
      { new: true }
    );

    if (!author) {
      return next(new AppError("Author not found", 404)); // 🔁 Send to error handler
    }

    const statusText = author.is_active == 1 ? "enabled" : "disabled";

    return sendSuccess(
      res,
      null,
      `Author "${author.name}" is now ${statusText}.`
    );
  } catch (error) {
    next(error); // 🔁 Forward to errorHandler
  }
};

// Delete Author
const deleteAuthor = async (req, res, next) => {
  try {
    authorize("delete", "Authors"); // Check if user has permission to delete author
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      throw new AppError("Author IDs are required", 400);
    }

    const result = await Author.deleteMany({ _id: { $in: ids } });

    if (result.deletedCount === 0) {
      throw new AppError("No authors found to delete", 404);
    }

    return sendSuccess(res, "Authors deleted successfully", {
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    next(err); // 🔁 Forward to error middleware
  }
};

module.exports = {
  authorLoad,
  addAuthor,
  viewAuthor,
  editAuthor,
  updateAuthor,
  toggleAuthorStatus,
  deleteAuthor,
  fetchAuthorList,
};
