
const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema({
  title: String,
  videoId: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

module.exports = mongoose.model("Video", videoSchema);
