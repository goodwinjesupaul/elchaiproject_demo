const { body, validationResult } = require("express-validator");

const validateRoleFormAdd = [
  body("name")
    .notEmpty()
    .withMessage("Module is required")
    .isLength({ min: 3 })
    .withMessage("Module must be at least 3 characters"),

  body("permissions").custom((value, { req }) => {
    // Handles both array and string (single select or multi-select)
    if (
      (Array.isArray(req.body.permissions) &&
        req.body.permissions.length === 0) ||
      (!Array.isArray(req.body.permissions) && !req.body.permissions)
    ) {
      throw new Error(
        "Please select at least one permission across all modules."
      );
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
const validateRoleFormEdit = [
  body("name")
    .notEmpty()
    .withMessage("Module is required")
    .isLength({ min: 3 })
    .withMessage("Module must be at least 3 characters"),

  body("permissions").custom((value, { req }) => {
    // Handles both array and string (single select or multi-select)
    if (
      (Array.isArray(req.body.permissions) &&
        req.body.permissions.length === 0) ||
      (!Array.isArray(req.body.permissions) && !req.body.permissions)
    ) {
      throw new Error(
        "Please select at least one permission across all modules."
      );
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
  validateRoleFormAdd,
  validateRoleFormEdit,
};
