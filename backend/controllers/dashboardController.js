const Product = require("../models/Product");
const Purchase = require("../models/Purchase");
const Sale = require("../models/Sale");

const getDashboard = async (req, res, next) => {
    try {
        const totalProducts = await Product.countDocuments();

        const stockResult = await Product.aggregate([
            {
                $group: {
                    _id: null,
                    totalStock: {
                        $sum: "$quantity"
                    }
                }
            }
        ]);

        const totalStock =
            stockResult.length > 0
                ? stockResult[0].totalStock
                : 0;

        const salesResult = await Sale.aggregate([
            {
                $group: {
                    _id: null,
                    totalSales: {
                        $sum: "$totalAmount"
                    }
                }
            }
        ]);

        const totalSales =
            salesResult.length > 0
                ? salesResult[0].totalSales
                : 0;

        const purchasesResult =
            await Purchase.aggregate([
                {
                    $group: {
                        _id: null,
                        totalPurchases: {
                            $sum: "$totalAmount"
                        }
                    }
                }
            ]);

        const totalPurchases =
            purchasesResult.length > 0
                ? purchasesResult[0].totalPurchases
                : 0;

        const lowStockProducts = await Product.find({
            $expr: {
                $and: [
                    {
                        $gt: ["$quantity", 0]
                    },
                    {
                        $lte: [
                            "$quantity",
                            "$minimumStockLevel"
                        ]
                    }
                ]
            }
        })
            .select(
                "productName sku quantity minimumStockLevel"
            )
            .sort({ quantity: 1 });

        const outOfStockProducts = await Product.find({
            quantity: 0
        })
            .select(
                "productName sku quantity minimumStockLevel"
            )
            .sort({ productName: 1 });

        const recentSales = await Sale.find()
            .populate(
                "product",
                "productName sku"
            )
            .sort({ saleDate: -1 })
            .limit(5);

        const recentPurchases =
            await Purchase.find()
                .populate(
                    "product",
                    "productName sku"
                )
                .sort({ purchaseDate: -1 })
                .limit(5);

        res.status(200).json({
            summary: {
                totalProducts,
                totalStock,
                totalSales,
                totalPurchases,
                lowStockCount:
                    lowStockProducts.length,
                outOfStockCount:
                    outOfStockProducts.length
            },

            lowStockProducts,

            outOfStockProducts,

            recentSales,

            recentPurchases
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getDashboard
};