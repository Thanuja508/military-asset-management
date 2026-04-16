const express = require("express");
const router = express.Router();
const Asset = require("../models/asset");

router.post("/", async (req, res) => {
  const { name, quantity, base } = req.body;

  let asset = await Asset.findOne({ name, base });

  if (asset) {
    asset.quantity += quantity;
    await asset.save();
  } else {
    asset = new Asset({ name, quantity, base });
    await asset.save();
  }

  res.json(asset);
});

module.exports = router;