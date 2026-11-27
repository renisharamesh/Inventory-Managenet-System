const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        productName: {
            type: String,
            required: [true, "Product name is required"],
            trim: true,
            minlength: [2, "Product name must contain at least 2 characters"]
        },

        sku: {
            type: String,
            required: [true, "SKU is required"],
            unique: true,
            trim: true,
            uppercase: true
        },

        category: {
            type: String,
            required: [true, "Category is required"],
            trim: true
        },

        price: {
            type: Number,
            required: [true, "Price is required"],
            min: [0, "Price cannot be negative"]
        },

        quantity: {
            type: Number,
            required: [true, "Quantity is required"],
            default: 0,
            min: [0, "Quantity cannot be negative"]
        },

        supplier: {
            type: String,
            required: [true, "Supplier is required"],
            trim: true
        },

        minimumStockLevel: {
            type: Number,
            required: [true, "Minimum stock level is required"],
            default: 5,
            min: [0, "Minimum stock level cannot be negative"]
        },

        dateAdded: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Product", productSchema);