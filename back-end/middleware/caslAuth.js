// middleware/caslAuth.js
const { ForbiddenError } = require("@casl/ability");
const { defineAbilitiesFor } = require("../services/ability");
const User = require("../models/userModel");

module.exports = async function (req, res, next) {
  const user = await User.findById(req.session.user_id).populate({
    path: "role",
    populate: { path: "permissions" },
  });
  req.ability = defineAbilitiesFor(user);
  next();
};
