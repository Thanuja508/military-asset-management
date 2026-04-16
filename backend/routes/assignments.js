const express = require("express");
const router = express.Router();
const Asset = require("../models/asset");

// ASSIGN
router.post("/", async (req, res) => {
  const { name, quantity, base } = req.body;

  try {
    const asset = await Asset.findOne({ name, base });

    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }

    if (asset.quantity < quantity) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    asset.quantity -= quantity;
    await asset.save();

    res.json({ message: "Assigned successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;