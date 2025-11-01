const axios = require("axios");
const FormData = require("form-data");
const { decrypt } = require("../utils/encryption");

// Verify Access
const verifyAccess = async (req, res, next) => {
  next();
};

// Verify Admin Access
const verifyAdminAccess = async (req, res, next) => {
  return next();
};

module.exports = {
  verifyAccess,
  verifyAdminAccess,
};
