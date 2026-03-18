
const express = require("express");
const router = express.Router();
const Video = require("../models/Video");

function isLoggedIn(req, res, next) {
  if (!req.isAuthenticated()) return res.redirect("/login");
  next();
}

router.get("/dashboard", isLoggedIn, async (req, res) => {
  const videos = await Video.find({ user: req.user._id });
  res.render("dashboard", { videos });
});

router.post("/video", isLoggedIn, async (req, res) => {
  const { title, videoId } = req.body;
  await Video.create({ title, videoId, user: req.user._id });
  res.redirect("/dashboard");
});

module.exports = router;
