const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const productRoutes = require("./routes/products");
const userRoutes = require("./routes/users");
const tradeRoutes = require("./routes/trades");

const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/trades", tradeRoutes);


// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB connected ✅");
})
.catch((error) => {
    console.log("MongoDB error:", error);
});


// Home Route
app.get("/", (req, res) => {
    res.send("Trade.mn Server ажиллаж байна 🚀");
});


// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});