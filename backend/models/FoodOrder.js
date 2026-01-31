const mongoose = require("mongoose");

const foodOrderSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  food: String,
  drink: String,
  address: String,
  paymentMethod: {
    type: String,
    default: "Pay on Delivery"
  }
});

module.exports = mongoose.model("FoodOrder", foodOrderSchema);
