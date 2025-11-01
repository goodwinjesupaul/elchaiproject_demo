const { body, validationResult } = require("express-validator");

const validateAuthorFormAdd = [
  body("name[en]")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 3 })
    .withMessage("Name must be at least 3 characters"),
  body("since_year")
    .notEmpty()
    .withMessage("Since Year is required")
    .isNumeric()
    .withMessage("Since Year must be a number"),
  body("description[en]")
    .notEmpty()
    .withMessage("Description is required")
    .isLength({ min: 10 })
    .withMessage("Description must be at least 10 characters"),

  (req, res, next) => {
    const errors = validationResult(req).array();
    // if form is multipart/form-data start
    if (!req.file) {
      errors.push({
        type: "field",
        msg: "Image is required",
        path: "image",
        location: "body",
      });
    }
    // if form is multipart/form-data end
    if (errors.length > 0) {
      const error = new Error("Validation Failed");
      error.errors = errors;
      error.statusCode = 400;
      return next(error);
    }

    next();
  },
];
const validateAuthorFormEdit = [
  body("name[en]")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 3 })
    .withMessage("Name must be at least 3 characters"),
  body("since_year")
    .notEmpty()
    .withMessage("Since Year is required")
    .isNumeric()
    .withMessage("Since Year must be a number"),
  body("description[en]")
    .notEmpty()
    .withMessage("Description is required")
    .isLength({ min: 10 })
    .withMessage("Description must be at least 10 characters"),

  // Custom middleware for image check
  (req, res, next) => {
    const errors = validationResult(req).array();

    const hasNewFile = req.file;
    const hasOldImage =
      req.body.existingImage && req.body.existingImage.trim() !== "";

    if (!hasNewFile && !hasOldImage) {
      errors.push({
        type: "field",
        msg: "Image is required",
        path: "image",
        location: "body",
      });
    }

    if (errors.length > 0) {
      const error = new Error("Validation Failed");
      error.errors = errors;
      error.statusCode = 400;
      return next(error);
    }

    next();
  },
];

module.exports = {
  validateAuthorFormAdd,
  validateAuthorFormEdit,
};
