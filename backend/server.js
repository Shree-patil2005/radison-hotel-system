require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Radison Hotel Backend Running");
});

// ROUTES
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/room", require("./routes/roomRoutes"));
app.use("/api/food", require("./routes/foodRoutes"));
app.use("/api/event", require("./routes/eventRoutes"));
app.use("/api/feedback", require("./routes/feedbackRoutes"));

// MONGODB CONNECTION
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
