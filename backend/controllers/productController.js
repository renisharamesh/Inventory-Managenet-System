const Product = require("../models/Product");

// Create product
const createProduct = async (req, res, next) => {
    try {
        const {
            productName,
            sku,
            category,
            price,
            quantity,
            supplier,
            minimumStockLevel
        } = req.body;

        // Basic validation
        if (
            !productName ||
            !sku ||
            !category ||
            price === undefined ||
            quantity === undefined ||
            !supplier ||
            minimumStockLevel === undefined
        ) {
            res.status(400);

            throw new Error("All product fields are required");
        }

        const existingProduct = await Product.findOne({
            sku: sku.toUpperCase()
        });

        if (existingProduct) {
            res.status(400);

            throw new Error("A product with this SKU already exists");
        }

        const product = await Product.create({
            productName,
            sku,
            category,
            price,
            quantity,
            supplier,
            minimumStockLevel
        });

        res.status(201).json({
            message: "Product created successfully",
            product
        });
    } catch (error) {
        next(error);
    }
};

// Get all products
const getProducts = async (req, res, next) => {
    try {
        const products = await Product.find().sort({
            createdAt: -1
        });

        res.status(200).json(products);
    } catch (error) {
        next(error);
    }
};

// Get product by ID
const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            res.status(404);

            throw new Error("Product not found");
        }

        res.status(200).json(product);
    } catch (error) {
        next(error);
    }
};

// Update product
const updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            res.status(404);

            throw new Error("Product not found");
        }

        const {
            productName,
            sku,
            category,
            price,
            quantity,
            supplier,
            minimumStockLevel
        } = req.body;

        if (sku && sku.toUpperCase() !== product.sku) {
            const existingProduct = await Product.findOne({
                sku: sku.toUpperCase()
            });

            if (existingProduct) {
                res.status(400);

                throw new Error(
                    "A product with this SKU already exists"
                );
            }
        }

        product.productName = productName ?? product.productName;
        product.sku = sku ?? product.sku;
        product.category = category ?? product.category;
        product.price = price ?? product.price;
        product.quantity = quantity ?? product.quantity;
        product.supplier = supplier ?? product.supplier;

        product.minimumStockLevel =
            minimumStockLevel ?? product.minimumStockLevel;

        const updatedProduct = await product.save();

        res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct
        });
    } catch (error) {
        next(error);
    }
};

// Delete product
const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            res.status(404);

            throw new Error("Product not found");
        }

        await product.deleteOne();

        res.status(200).json({
            message: "Product deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
};