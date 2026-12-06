
const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// Menampilkan semua barang
router.get("/", async (req, res) => {
  try {
    const data = await Item.find().sort({ createdAt: -1 });
    res.json({ sukses: true, data });
  } catch (err) {
    res.status(500).json({ sukses: false, pesan: err.message });
  }
});

// Menambahkan barang
router.post("/", async (req, res) => {
  try {
    const item = await Item.create(req.body);
    res.status(201).json({ sukses: true, data: item });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

// Mengubah barang
router.put("/:id", async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({ sukses: false, pesan: "Barang tidak ditemukan" });
    }

    res.json({ sukses: true, data: item });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

// Menghapus barang
router.delete("/:id", async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({ sukses: false, pesan: "Barang tidak ditemukan" });
    }

    res.json({ sukses: true, pesan: "Barang berhasil dihapus" });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

module.exports = router;
