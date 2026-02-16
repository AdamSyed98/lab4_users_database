require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const usersRouter = require("./routes/users");

const app = express();

// Middleware
app.use(express.json());

/**
 * Health check route
 * http://localhost:8081/
 */
app.get("/", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "COMP3133 Lab 04 Users API is running"
  });
});

/**
 * Users API route
 * http://localhost:8081/users
 */
app.use("/users", usersRouter);


// Port from .env
const PORT = process.env.PORT || 8081;


// MongoDB Connection + Server Start
mongoose.connect(process.env.MONGODB_URI)
.then(() => {

  console.log("=================================");
  console.log("✅ MongoDB Atlas Connected");
  console.log("=================================");

  app.listen(PORT, () => {

    console.log("=================================");
    console.log(`✅ Server running on PORT ${PORT}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log("=================================");

  });

})
.catch(err => {

  console.error("=================================");
  console.error("❌ MongoDB Connection Error");
  console.error(err.message);
  console.error("=================================");

});
