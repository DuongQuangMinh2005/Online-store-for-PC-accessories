const express = require("express");
const userRouter = express.Router();
const JWT = require("jsonwebtoken");
const passport = require("passport");
const passportConfig = require("../config/passport");
const User = require("../model/User");
//register
userRouter.post("/register", (req, res) => {
  const { username, password, role } = req.body;
  //kiem tra xem username co ton tai chua
  // Kiểm tra username có tồn tại không
  User.findOne({ username })
    .then((user) => {
      if (user) {
        res.status(400).json({
          message: { msgBody: "Ten dang nhap ton tai", msgError: true },
        });
      } else {
        const newUser = new User({ username, password, role });
        newUser
          .save()
          .then(() => {
            res.status(200).json({
              message: {
                msgBody: "tao tai khoang thanh cong",
                msgError: false,
              },
            });
          })
          .catch((err) => {
            res.status(500).json({
              message: { msgBody: "Error", msgError: true },
            });
          });
      }
    })
    .catch((err) => {
      res.status(500).json({
        message: { msgBody: "Lỗi server", msgError: true },
      });
    });
});
//login

const signToken = (userID) => {
  return JWT.sign(
    {
      iss: "hieuthinh",
      sub: userID,
    },
    "hieuthinh",
    {
      expiresIn: "1d",
    }
  );
};

userRouter.post(
  "/login",
  passport.authenticate("local", { session: false }),
  (req, res) => {
    if (req.isAuthenticated()) {
      const { _id, username, role } = req.user;
      const token = signToken(_id);
      res.cookie("access_token", token, { httpOnly: true, sameSite: true });
      res.status(200).json({
        isAuthenticated: true,
        user: { _id, username, role },
      });
    }
  }
);
module.exports = userRouter;
