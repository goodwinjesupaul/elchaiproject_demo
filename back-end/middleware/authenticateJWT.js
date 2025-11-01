const passport = require("passport");
const AppError = require("../utils/AppError"); // <-- your custom error class path

const authenticateJWT = (req, res, next) => {
  passport.authenticate("jwt", { session: false }, (err, user, info) => {
    if (err) {
      return next(new AppError("Authentication failed", 500));
    }

    if (!user) {
      return next(new AppError("Unauthorized: Invalid or expired token", 401));
    }

    req.user = user;
    next();
  })(req, res, next);
};

module.exports = authenticateJWT;
