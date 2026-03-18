
const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/User");

router.get("/register", (req, res) => res.render("register"));

router.post("/register", async (req, res) => {
  const user = new User({ username: req.body.username, email: req.body.email });
  await User.register(user, req.body.password);
  res.redirect("/login");
});

router.get("/login", (req, res) => res.render("login"));

router.post("/login", passport.authenticate("local", {
  successRedirect: "/dashboard",
  failureRedirect: "/login"
}));

router.get("/logout", (req, res) => {
  req.logout(() => res.redirect("/login"));
});

module.exports = router;
