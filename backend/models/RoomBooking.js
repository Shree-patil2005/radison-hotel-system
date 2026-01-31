const mongoose = require("mongoose");

const roomBookingSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  roomType: String,
  roomNumber: String,
  date: String
});

module.exports = mongoose.model("RoomBooking", roomBookingSchema);
