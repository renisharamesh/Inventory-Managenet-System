const express = require("express");

const {
    getStockSummary,
    getStockTransactions,
    adjustStock
} = require("../controllers/stockController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

// Stock summary
router.get(
    "/",
    protect,
    getStockSummary
);

// Transaction history
router.get(
    "/transactions",
    protect,
    getStockTransactions
);

// Only Admin can manually adjust stock
router.post(
    "/adjust",
    protect,
    authorizeRoles("Admin"),
    adjustStock
);

module.exports = router;