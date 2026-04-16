onst mongoose = require("mongoose");

const movementSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    enum: ["PURCHASE", "ASSIGN", "TRANSFER"],
    required: true
  },
  fromBase: {
    type: String,
    default: null
  },
  toBase: {
    type: String,
    default: null
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Movement", movementSchema);