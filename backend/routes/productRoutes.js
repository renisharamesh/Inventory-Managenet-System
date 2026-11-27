const express = require("express");

const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

// Anyone logged in can view products
router.get("/", protect, getProducts);

router.get("/:id", protect, getProductById);

// Admin only
router.post(
    "/",
    protect,
    authorizeRoles("Admin"),
    createProduct
);

router.put(
    "/:id",
    protect,
    authorizeRoles("Admin"),
    updateProduct
);

router.delete(
    "/:id",
    protect,
    authorizeRoles("Admin"),
    deleteProduct
);

module.exports = router;