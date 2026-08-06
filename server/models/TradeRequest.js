const mongoose = require("mongoose");

const tradeRequestSchema = new mongoose.Schema({
  targetProduct: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },

  offeredProduct: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },

  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  receiver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  message: {
    type: String,
    default: ""
  },

  status: {
    type: String,
    enum: ["pending", "accepted", "rejected"],
    default: "pending"
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("TradeRequest", tradeRequestSchema);