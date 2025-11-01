// middleware/authorize.js
const { ForbiddenError } = require("@casl/ability");

const authorize = (action, subject) => {
  return (req, res, next) => {
    try {
      ForbiddenError.from(req.ability).throwUnlessCan(action, subject);
      next();
    } catch (error) {
      return res.status(403).json({ message: "Forbidden: " + error.message });
    }
  };
};

module.exports = authorize;
