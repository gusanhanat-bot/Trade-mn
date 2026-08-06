const express = require("express");
const router = express.Router();

const TradeRequest = require("../models/TradeRequest");

// Бүх trade request харах
router.get("/", async (req, res) => {
  try {
    const trades = await TradeRequest.find()
      .populate("sender")
      .populate("receiver")
      .populate("targetProduct")
      .populate("offeredProduct");

    res.json(trades);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Шинэ trade request
router.post("/", async (req, res) => {
  try {
    const trade = new TradeRequest(req.body);

    const savedTrade = await trade.save();

    res.status(201).json(savedTrade);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Trade зөвшөөрөх
router.patch("/:id/accept", async (req, res) => {
  try {
    const trade = await TradeRequest.findByIdAndUpdate(
      req.params.id,
      { status: "accepted" },
      { new: true }
    );

    res.json(trade);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Trade татгалзах
router.patch("/:id/reject", async (req, res) => {
  try {
    const trade = await TradeRequest.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );

    res.json(trade);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;