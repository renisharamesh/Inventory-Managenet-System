const express = require("express");

const {
    createPurchase,
    getPurchases,
    getPurchaseById
} = require("../controllers/purchaseController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

// Logged-in users can view purchases
router.get("/", protect, getPurchases);

router.get("/:id", protect, getPurchaseById);

// Admin and Staff can record purchases
router.post(
    "/",
    protect,
    authorizeRoles("Admin", "Staff"),
    createPurchase
);

module.exports = router;