require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const usersRouter = require("./routes/users");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "COMP3133 Lab 04 Users API is running"
  });
});

app.use("/users", usersRouter);

const PORT = process.env.PORT || 8081;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB Atlas Connected");
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });
