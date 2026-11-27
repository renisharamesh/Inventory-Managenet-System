const mongoose = require("mongoose");

const stockTransactionSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },

        type: {
            type: String,
            enum: ["Purchase", "Sale", "Adjustment"],
            required: true
        },

        quantity: {
            type: Number,
            required: true,
            min: [1, "Quantity must be at least 1"]
        },

        adjustmentType: {
            type: String,
            enum: ["Increase", "Decrease", null],
            default: null
        },

        previousQuantity: {
            type: Number,
            required: true,
            min: 0
        },

        newQuantity: {
            type: Number,
            required: true,
            min: 0
        },

        referenceId: {
            type: mongoose.Schema.Types.ObjectId
        },

        note: {
            type: String,
            trim: true
        },

        performedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "StockTransaction",
    stockTransactionSchema
);