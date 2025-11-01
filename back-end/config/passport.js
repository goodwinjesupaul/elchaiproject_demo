require("dotenv").config();
const User = require("../models/userModel");
const passport = require("passport");
const JwtStrategy = require("passport-jwt").Strategy;
const ExtractJwt = require("passport-jwt").ExtractJwt;

let opts = {};
opts.jwtFromRequest = function (req) {
  let token = null;
  if (req && req.cookies) {
    token = req.cookies["token"]; // get from HTTP-only cookie
  }
  return token;
};
opts.secretOrKey = process.env.SESSION_SECRET;

passport.use(
  new JwtStrategy(opts, function (jwt_payload, done) {
    User.findOne({ _id: jwt_payload._id }) // fixed here
      .then((user) => {
        if (user) return done(null, user);
        return done(null, false);
      })
      .catch((err) => done(err, false));
  })
);
