const passport = require("passport");
const localStrategy = require("passport-local").Strategy;
const User = require("../model/User");
const JwtStrategy = require("passport-jwt").Strategy;
// authentication with username,password

passport.use(
  new localStrategy(async (username, password, done) => {
    try {
      const user = await User.findOne({ username });
      if (!user) {
        return done(null, false, { message: "User not found" });
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return done(null, false, { message: "Incorrect password" });
      }

      // Đúng mật khẩu → xác thực thành công
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  })
);
const cookieExtractor = (req) => {
  let token = null;
  if (req && req.cookies) {
    token = req.cookies["access_token"];
  }
  return token;
};
passport.use(
  new JwtStrategy(
    {
      jwtFromRequest: cookieExtractor,
      secretOrKey: "hieuthinh",
    },
    (payload, done) => {
      User.findById({ _id: payload.sub }, (err, user) => {
        if (err) return done(err, false);
        if (user) return done(null, user);
        else return done(null, false);
      });
    }
  )
);
