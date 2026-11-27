const Sale = require("../models/Sale");
const Product = require("../models/Product");
const StockTransaction = require("../models/StockTransaction");

// Create sale
const createSale = async (req, res, next) => {
    try {
        const {
            product,
            quantity,
            sellingPrice,
            saleDate,
            customerName,
            notes
        } = req.body;

        if (
            !product ||
            quantity === undefined ||
            sellingPrice === undefined
        ) {
            res.status(400);
            throw new Error(
                "Product, quantity and selling price are required"
            );
        }

        const saleQuantity = Number(quantity);
        const price = Number(sellingPrice);

        if (saleQuantity <= 0) {
            res.status(400);
            throw new Error("Quantity must be greater than 0");
        }

        if (price < 0) {
            res.status(400);
            throw new Error(
                "Selling price cannot be negative"
            );
        }

        const productData = await Product.findById(product);

        if (!productData) {
            res.status(404);
            throw new Error("Product not found");
        }

        // Prevent overselling
        if (saleQuantity > productData.quantity) {
            res.status(400);
            throw new Error(
                `Insufficient stock. Available stock: ${productData.quantity}`
            );
        }

        const previousQuantity = productData.quantity;

        const newQuantity =
            previousQuantity - saleQuantity;

        const totalAmount =
            saleQuantity * price;

        const sale = await Sale.create({
            product: productData._id,
            quantity: saleQuantity,
            sellingPrice: price,
            totalAmount,
            saleDate,
            customerName,
            notes,
            createdBy: req.user._id
        });

        productData.quantity = newQuantity;

        await productData.save();

        await StockTransaction.create({
            product: productData._id,
            type: "Sale",
            quantity: saleQuantity,
            previousQuantity,
            newQuantity,
            referenceId: sale._id,
            note: customerName
                ? `Sale to ${customerName}`
                : "Product sale",
            performedBy: req.user._id
        });

        const populatedSale =
            await Sale.findById(sale._id)
                .populate("product", "productName sku")
                .populate("createdBy", "name email");

        res.status(201).json({
            message: "Sale recorded successfully",
            sale: populatedSale
        });
    } catch (error) {
        next(error);
    }
};

// Get all sales
const getSales = async (req, res, next) => {
    try {
        const sales = await Sale.find()
            .populate("product", "productName sku")
            .populate("createdBy", "name email")
            .sort({ saleDate: -1 });

        res.status(200).json(sales);
    } catch (error) {
        next(error);
    }
};

// Get sale by ID
const getSaleById = async (req, res, next) => {
    try {
        const sale = await Sale.findById(req.params.id)
            .populate("product", "productName sku")
            .populate("createdBy", "name email");

        if (!sale) {
            res.status(404);
            throw new Error("Sale not found");
        }

        res.status(200).json(sale);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createSale,
    getSales,
    getSaleById
};