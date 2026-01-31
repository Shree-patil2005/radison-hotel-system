const express = require("express");
const EventBooking = require("../models/EventBooking");
const router = express.Router();

router.post("/", async (req, res) => {
  const event = new EventBooking(req.body);
  await event.save();
  res.json({ message: "Event booked successfully" });
});

module.exports = router;
