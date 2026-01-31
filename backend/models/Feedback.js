const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  feedback: String
});

module.exports = mongoose.model("Feedback", feedbackSchema);
