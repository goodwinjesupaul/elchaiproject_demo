const { body, validationResult } = require("express-validator");

const validatePermissionFormAdd = [
  body("name")
    .notEmpty()
    .withMessage("Module is required")
    .isLength({ min: 3 })
    .withMessage("Module must be at least 3 characters"),

  body("actions").custom((value, { req }) => {
    // Handles both array and string (single select or multi-select)
    if (
      (Array.isArray(req.body.actions) && req.body.actions.length === 0) ||
      (!Array.isArray(req.body.actions) && !req.body.actions)
    ) {
      throw new Error("At least one action is required");
    }
    return true;
  }),

  (req, res, next) => {
    const errors = validationResult(req).array();

    if (errors.length > 0) {
      const error = new Error("Validation Failed");
      error.errors = errors;
      error.statusCode = 400;
      return next(error);
    }
    next();
  },
];
const validatePermissionFormEdit = [
  body("name")
    .notEmpty()
    .withMessage("Module is required")
    .isLength({ min: 3 })
    .withMessage("Module must be at least 3 characters"),

  body("actions").custom((value, { req }) => {
    // Handles both array and string (single select or multi-select)
    if (
      (Array.isArray(req.body.actions) && req.body.actions.length === 0) ||
      (!Array.isArray(req.body.actions) && !req.body.actions)
    ) {
      throw new Error("At least one action is required");
    }
    return true;
  }),

  (req, res, next) => {
    const errors = validationResult(req).array();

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
  validatePermissionFormAdd,
  validatePermissionFormEdit,
};
