const Purchase = require("../models/Purchase");
const Product = require("../models/Product");
const StockTransaction = require("../models/StockTransaction");

// Create purchase
const createPurchase = async (req, res, next) => {
    try {
        const {
            product,
            supplier,
            quantity,
            purchasePrice,
            purchaseDate,
            notes
        } = req.body;

        if (
            !product ||
            !supplier ||
            quantity === undefined ||
            purchasePrice === undefined
        ) {
            res.status(400);
            throw new Error(
                "Product, supplier, quantity and purchase price are required"
            );
        }

        if (Number(quantity) <= 0) {
            res.status(400);
            throw new Error("Quantity must be greater than 0");
        }

        if (Number(purchasePrice) < 0) {
            res.status(400);
            throw new Error("Purchase price cannot be negative");
        }

        const productData = await Product.findById(product);

        if (!productData) {
            res.status(404);
            throw new Error("Product not found");
        }

        const purchaseQuantity = Number(quantity);
        const price = Number(purchasePrice);

        const previousQuantity = productData.quantity;
        const newQuantity =
            previousQuantity + purchaseQuantity;

        const totalAmount =
            purchaseQuantity * price;

        const purchase = await Purchase.create({
            product: productData._id,
            supplier,
            quantity: purchaseQuantity,
            purchasePrice: price,
            totalAmount,
            purchaseDate,
            notes,
            createdBy: req.user._id
        });

        productData.quantity = newQuantity;

        await productData.save();

        await StockTransaction.create({
            product: productData._id,
            type: "Purchase",
            quantity: purchaseQuantity,
            previousQuantity,
            newQuantity,
            referenceId: purchase._id,
            note: `Purchase from ${supplier}`,
            performedBy: req.user._id
        });

        const populatedPurchase =
            await Purchase.findById(purchase._id)
                .populate("product", "productName sku")
                .populate("createdBy", "name email");

        res.status(201).json({
            message: "Purchase recorded successfully",
            purchase: populatedPurchase
        });
    } catch (error) {
        next(error);
    }
};

// Get all purchases
const getPurchases = async (req, res, next) => {
    try {
        const purchases = await Purchase.find()
            .populate("product", "productName sku")
            .populate("createdBy", "name email")
            .sort({ purchaseDate: -1 });

        res.status(200).json(purchases);
    } catch (error) {
        next(error);
    }
};

// Get purchase by ID
const getPurchaseById = async (req, res, next) => {
    try {
        const purchase = await Purchase.findById(req.params.id)
            .populate("product", "productName sku")
            .populate("createdBy", "name email");

        if (!purchase) {
            res.status(404);
            throw new Error("Purchase not found");
        }

        res.status(200).json(purchase);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createPurchase,
    getPurchases,
    getPurchaseById
};