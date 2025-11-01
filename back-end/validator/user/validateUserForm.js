const { body, validationResult } = require("express-validator");

const validateUserFormAdd = [
  body("fullname")
    .notEmpty()
    .withMessage("Full Name is required")
    .isLength({ min: 3 })
    .withMessage("Full Name must be at least 3 characters"),
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Email must be a valid email address"),
  body("username")
    .notEmpty()
    .withMessage("Username is required")
    .isLength({ min: 3 })
    .withMessage("Username must be at least 3 characters"),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isStrongPassword({
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
    .withMessage(
      "Password must be at least 8 characters long and include at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 symbol"
    ),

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
const validateUserFormEdit = [
  body("fullname")
    .notEmpty()
    .withMessage("Full Name is required")
    .isLength({ min: 3 })
    .withMessage("Full Name must be at least 3 characters"),

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Email must be a valid email address"),
  body("username")
    .notEmpty()
    .withMessage("Username is required")
    .isLength({ min: 3 })
    .withMessage("Username must be at least 3 characters"),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isStrongPassword({
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
    .withMessage(
      "Password must be at least 8 characters long and include at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 symbol"
    ),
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
  validateUserFormAdd,
  validateUserFormEdit,
};
