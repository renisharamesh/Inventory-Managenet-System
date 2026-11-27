const express = require("express");

const {
    createSale,
    getSales,
    getSaleById
} = require("../controllers/saleController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

// Logged-in users can view sales
router.get("/", protect, getSales);

router.get("/:id", protect, getSaleById);

// Admin and Staff can record sales
router.post(
    "/",
    protect,
    authorizeRoles("Admin", "Staff"),
    createSale
);

module.exports = router;