const express = require("express");
const RoomBooking = require("../models/RoomBooking");
const router = express.Router();

router.post("/", async (req, res) => {
  const booking = new RoomBooking(req.body);
  await booking.save();
  res.json({ message: "Room booked successfully" });
});

module.exports = router;
