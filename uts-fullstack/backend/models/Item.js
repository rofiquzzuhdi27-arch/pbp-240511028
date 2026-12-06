
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    nama: {
      type: String,
      required: true,
    },
    kategori: {
      type: String,
      required: true,
    },
    harga: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
