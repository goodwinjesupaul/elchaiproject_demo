const { body, validationResult } = require("express-validator");
const rules = require("./rules");
// ✅ Bracket path formatter (100% accurate)
const bracketPathFormatter = ({ msg, path }) => {
  const parts = path.split(".");
  let formattedPath = parts[0];
  for (let i = 1; i < parts.length; i++) {
    const subParts = parts[i].match(/([^\[\]]+)/g); // e.g. steps[0] → steps, 0
    subParts.forEach((sub) => {
      formattedPath += `[${sub}]`;
    });
  }
  return { msg, path: formattedPath };
};

// ✅ Title case converter for human-readable messages
const toTitleCase = (str) => {
  return str
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());
};

// ✅ Build validation rules only for fields in `rules`
const requiredFields = [];

for (const fieldName in rules) {
  const fieldRule = rules[fieldName];
  if (fieldRule.required) {
    const parts = fieldName.split("[");
    const readableSection = toTitleCase(parts[0]);
    const readableField = toTitleCase(parts.at(-1).replace("]", ""));

    requiredFields.push(
      body(fieldName)
        .notEmpty()
        .withMessage(`${readableSection} ${readableField} is required`)
    );
  }
}

// ✅ Final middleware handler to return errors
requiredFields.push((req, res, next) => {
  const errors = validationResult(req).formatWith(bracketPathFormatter).array();
  if (errors.length > 0) {
    const error = new Error("Validation Failed");
    error.errors = errors;
    error.statusCode = 400;
    return next(error);
  }
  next();
});

module.exports = {
  validateMetaverseCategoryForm: requiredFields,
};
