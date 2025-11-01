// middleware/setAbilityLocals.js
module.exports = function (req, res, next) {
  res.locals.ability = req.ability || null;
  next();
};
