const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  brandName: String,
  productId: String,
  storeName: String
});

const mallSchema = new mongoose.Schema({
  mallName: String,
  city: String,
  state: String,
  products: [productSchema]
});

module.exports = mongoose.model("Mall", mallSchema);
