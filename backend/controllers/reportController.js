const Product = require("../models/Product");
const Purchase = require("../models/Purchase");
const Sale = require("../models/Sale");
const StockTransaction = require("../models/StockTransaction");

const getReports = async (req, res, next) => {
    try {
        const { fromDate, toDate } = req.query;

        let dateFilter = {};

        if (fromDate || toDate) {
            dateFilter = {};

            if (fromDate) {
                dateFilter.$gte = new Date(
                    `${fromDate}T00:00:00`
                );
            }

            if (toDate) {
                const endDate = new Date(
                    `${toDate}T23:59:59.999`
                );

                dateFilter.$lte = endDate;
            }
        }

        const purchaseFilter =
            Object.keys(dateFilter).length > 0
                ? { purchaseDate: dateFilter }
                : {};

        const saleFilter =
            Object.keys(dateFilter).length > 0
                ? { saleDate: dateFilter }
                : {};

        const transactionFilter =
            Object.keys(dateFilter).length > 0
                ? { createdAt: dateFilter }
                : {};

        const products = await Product.find()
            .sort({ productName: 1 });

        const purchases = await Purchase.find(
            purchaseFilter
        )
            .populate(
                "product",
                "productName sku"
            )
            .populate(
                "createdBy",
                "name email"
            )
            .sort({ purchaseDate: -1 });

        const sales = await Sale.find(saleFilter)
            .populate(
                "product",
                "productName sku"
            )
            .populate(
                "createdBy",
                "name email"
            )
            .sort({ saleDate: -1 });

        const transactions =
            await StockTransaction.find(
                transactionFilter
            )
                .populate(
                    "product",
                    "productName sku"
                )
                .populate(
                    "performedBy",
                    "name email role"
                )
                .sort({ createdAt: -1 });

        const lowStockProducts =
            products.filter(
                (product) =>
                    product.quantity > 0 &&
                    product.quantity <=
                        product.minimumStockLevel
            );

        const outOfStockProducts =
            products.filter(
                (product) =>
                    product.quantity === 0
            );

        const totalStock =
            products.reduce(
                (total, product) =>
                    total + product.quantity,
                0
            );

        const totalSales =
            sales.reduce(
                (total, sale) =>
                    total + sale.totalAmount,
                0
            );

        const totalPurchases =
            purchases.reduce(
                (total, purchase) =>
                    total + purchase.totalAmount,
                0
            );

        const totalItemsSold =
            sales.reduce(
                (total, sale) =>
                    total + sale.quantity,
                0
            );

        const totalItemsPurchased =
            purchases.reduce(
                (total, purchase) =>
                    total + purchase.quantity,
                0
            );

        res.status(200).json({
            summary: {
                totalProducts: products.length,
                totalStock,
                totalSales,
                totalPurchases,
                totalItemsSold,
                totalItemsPurchased,
                lowStockCount:
                    lowStockProducts.length,
                outOfStockCount:
                    outOfStockProducts.length
            },

            inventory: products,

            lowStockProducts,

            outOfStockProducts,

            purchases,

            sales,

            transactions
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getReports
};