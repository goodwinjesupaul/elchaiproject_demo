const User = require("../models/userModel");
const isLogin = async (req, res, next) => {
  try {
    if (req.session.user_id) {
      const admin = await User.findById(req.session.user_id);
      if (admin) {
        res.locals.user = admin;
        next(); // Move next() inside the if block
      } else {
        res.redirect("/");
      }
    } else {
      res.redirect("/");
    }
  } catch (error) {
    console.log(error.message);
    res.redirect("/"); // Redirect in case of an error
  }
};

const isLogout = async (req, res, next) => {
  try {
    if (req.session.user_id) {
      res.redirect("/dashboard");
    } else {
      next(); // Move next() inside the else block
    }
  } catch (error) {
    console.log(error.message);
    res.redirect("/"); // Redirect in case of an error
  }
};

module.exports = { isLogin, isLogout };
