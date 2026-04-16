const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// ✅ MIDDLEWARE FIRST
app.use(cors());
app.use(express.json());

// ✅ ROUTES (ONLY ONCE)
app.use("/api/assets", require("./routes/assets"));
app.use("/api/assignments", require("./routes/assignments"));
app.use("/api/transfers", require("./routes/transfers"));

// ✅ TEST
app.get("/api/test", (req, res) => {
  res.json({ message: "API working" });
});

// ✅ DB
mongoose.connect("mongodb://127.0.0.1:27017/militaryDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ✅ SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});