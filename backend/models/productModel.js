const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please enter product name"],
  },
  price: {
    type: Number,
    required: [true, "Please enter product price"],
  },
  description: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    default: 0,
  },
  images: [
    {
      image: {
        type: String,
        required: true,
      },
    },
  ],
  category: {
    type: String,
    required: [true, "Please enter product category"],
  },
  seller: {
    type: String,
    required: true,
  },
  stock: {
    type: Number,
    required: [true, "Please enter product stock"],
  },
  numOfReview: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("Product", productSchema);
