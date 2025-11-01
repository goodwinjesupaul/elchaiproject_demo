const { body, validationResult } = require("express-validator");

const validateChangePassword = [
  body("oldpassword").notEmpty().withMessage("Old password is required"),
  body("newpassword")
    .notEmpty()
    .withMessage("New password is required")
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
  body("cpassword")
    .notEmpty()
    .withMessage("Confirm password is required")
    .custom((value, { req }) => {
      if (value !== req.body.newpassword) {
        throw new Error("Passwords do not match");
      }
      return true; // ✅ this line is required to stop 'Invalid value'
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
  validateChangePassword,
};
