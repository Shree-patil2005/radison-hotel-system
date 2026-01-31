const mongoose = require("mongoose");

const eventBookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  eventType: String,
  date: String
});

module.exports = mongoose.model("EventBooking", eventBookingSchema);
