const express = require("express");
const FoodOrder = require("../models/FoodOrder");
const router = express.Router();

router.post("/", async (req, res) => {
  const order = new FoodOrder(req.body);
  await order.save();
  res.json({ message: "Food order placed" });
});

module.exports = router;
