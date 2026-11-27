const Product = require("../models/Product");
const StockTransaction = require("../models/StockTransaction");

// Get stock summary
const getStockSummary = async (req, res, next) => {
    try {
        const products = await Product.find()
            .select(
                "productName sku category quantity minimumStockLevel supplier"
            )
            .sort({ productName: 1 });

        const summary = products.map((product) => {
            let status = "Available";

            if (product.quantity === 0) {
                status = "Out of Stock";
            } else if (
                product.quantity <= product.minimumStockLevel
            ) {
                status = "Low Stock";
            }

            return {
                ...product.toObject(),
                status
            };
        });

        res.status(200).json(summary);
    } catch (error) {
        next(error);
    }
};

// Get transaction history
const getStockTransactions = async (req, res, next) => {
    try {
        const { type } = req.query;

        const filter = {};

        if (
            type &&
            ["Purchase", "Sale", "Adjustment"].includes(type)
        ) {
            filter.type = type;
        }

        const transactions =
            await StockTransaction.find(filter)
                .populate(
                    "product",
                    "productName sku"
                )
                .populate(
                    "performedBy",
                    "name email role"
                )
                .sort({ createdAt: -1 });

        res.status(200).json(transactions);
    } catch (error) {
        next(error);
    }
};

// Create stock adjustment
const adjustStock = async (req, res, next) => {
    try {
        const {
            product,
            adjustmentType,
            quantity,
            note
        } = req.body;

        if (
            !product ||
            !adjustmentType ||
            quantity === undefined
        ) {
            res.status(400);
            throw new Error(
                "Product, adjustment type and quantity are required"
            );
        }

        if (
            !["Increase", "Decrease"].includes(
                adjustmentType
            )
        ) {
            res.status(400);
            throw new Error(
                "Adjustment type must be Increase or Decrease"
            );
        }

        const adjustmentQuantity = Number(quantity);

        if (adjustmentQuantity <= 0) {
            res.status(400);
            throw new Error(
                "Adjustment quantity must be greater than 0"
            );
        }

        const productData = await Product.findById(product);

        if (!productData) {
            res.status(404);
            throw new Error("Product not found");
        }

        const previousQuantity = productData.quantity;

        let newQuantity;

        if (adjustmentType === "Increase") {
            newQuantity =
                previousQuantity + adjustmentQuantity;
        } else {
            if (adjustmentQuantity > previousQuantity) {
                res.status(400);
                throw new Error(
                    `Cannot decrease stock by ${adjustmentQuantity}. Available stock: ${previousQuantity}`
                );
            }

            newQuantity =
                previousQuantity - adjustmentQuantity;
        }

        productData.quantity = newQuantity;

        await productData.save();

        const transaction =
            await StockTransaction.create({
                product: productData._id,
                type: "Adjustment",
                quantity: adjustmentQuantity,
                adjustmentType,
                previousQuantity,
                newQuantity,
                note,
                performedBy: req.user._id
            });

        const populatedTransaction =
            await StockTransaction.findById(
                transaction._id
            )
                .populate(
                    "product",
                    "productName sku"
                )
                .populate(
                    "performedBy",
                    "name email role"
                );

        res.status(201).json({
            message: "Stock adjusted successfully",
            transaction: populatedTransaction
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getStockSummary,
    getStockTransactions,
    adjustStock
};