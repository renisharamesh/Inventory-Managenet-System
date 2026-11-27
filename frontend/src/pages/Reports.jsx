import { useState } from "react";
import api from "../services/api";

const Reports = () => {
    const [reports, setReports] = useState(null);

    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const generateReport = async () => {
        try {
            setLoading(true);
            setError("");

            const params = {};

            if (fromDate) {
                params.fromDate = fromDate;
            }

            if (toDate) {
                params.toDate = toDate;
            }

            if (
                fromDate &&
                toDate &&
                fromDate > toDate
            ) {
                setError(
                    "From date cannot be later than To date"
                );
                setLoading(false);
                return;
            }

            const response = await api.get(
                "/reports",
                { params }
            );

            setReports(response.data);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to generate report"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="mb-4">
                <h2  className="page-title">Reports</h2>

                <p className="text-muted">
                    Generate inventory, sales and purchase reports.
                </p>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* Date Filter */}
            <div className="card shadow-sm mb-4">
                <div className="card-body">
                    <div className="row g-3 align-items-end">

                        <div className="col-md-4">
                            <label className="form-label">
                                From Date
                            </label>

                            <input
                                type="date"
                                className="form-control"
                                value={fromDate}
                                onChange={(e) =>
                                    setFromDate(
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="col-md-4">
                            <label className="form-label">
                                To Date
                            </label>

                            <input
                                type="date"
                                className="form-control"
                                value={toDate}
                                onChange={(e) =>
                                    setToDate(
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="col-md-4">
                            <button
                                className="btn btn-primary w-100"
                                onClick={generateReport}
                                disabled={loading}
                            >
                                {loading
                                    ? "Generating..."
                                    : "Generate Report"}
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            {!reports && !loading && (
                <div className="alert alert-info">
                    Select a date range or click
                    Generate Report to view the reports.
                </div>
            )}

            {reports && (
                <>
                    {/* Summary */}
                    <div className="row g-4 mb-4">

                        <div className="col-md-4">
                            <div className="card shadow-sm h-100">
                                <div className="card-body">
                                    <h6 className="text-muted">
                                        Total Products
                                    </h6>

                                    <h3>
                                        {
                                            reports.summary
                                                .totalProducts
                                        }
                                    </h3>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card shadow-sm h-100">
                                <div className="card-body">
                                    <h6 className="text-muted">
                                        Current Stock
                                    </h6>

                                    <h3>
                                        {
                                            reports.summary
                                                .totalStock
                                        }
                                    </h3>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card shadow-sm h-100">
                                <div className="card-body">
                                    <h6 className="text-muted">
                                        Total Sales
                                    </h6>

                                    <h3>
                                        ₹
                                        {reports.summary.totalSales.toLocaleString(
                                            "en-IN"
                                        )}
                                    </h3>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card shadow-sm h-100">
                                <div className="card-body">
                                    <h6 className="text-muted">
                                        Total Purchases
                                    </h6>

                                    <h3>
                                        ₹
                                        {reports.summary.totalPurchases.toLocaleString(
                                            "en-IN"
                                        )}
                                    </h3>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card shadow-sm h-100">
                                <div className="card-body">
                                    <h6 className="text-muted">
                                        Items Sold
                                    </h6>

                                    <h3>
                                        {
                                            reports.summary
                                                .totalItemsSold
                                        }
                                    </h3>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card shadow-sm h-100">
                                <div className="card-body">
                                    <h6 className="text-muted">
                                        Items Purchased
                                    </h6>

                                    <h3>
                                        {
                                            reports.summary
                                                .totalItemsPurchased
                                        }
                                    </h3>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Inventory Report */}
                    <div className="card shadow-sm mb-4">
                        <div className="card-body">
                            <h5 className="mb-3">
                                Inventory Report
                            </h5>

                            <div className="table-responsive">
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>Product</th>
                                            <th>SKU</th>
                                            <th>Category</th>
                                            <th>Stock</th>
                                            <th>Minimum</th>
                                            <th>Supplier</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {reports.inventory.map(
                                            (product) => (
                                                <tr
                                                    key={
                                                        product._id
                                                    }
                                                >
                                                    <td>
                                                        {
                                                            product.productName
                                                        }
                                                    </td>

                                                    <td>
                                                        {
                                                            product.sku
                                                        }
                                                    </td>

                                                    <td>
                                                        {
                                                            product.category
                                                        }
                                                    </td>

                                                    <td>
                                                        {
                                                            product.quantity
                                                        }
                                                    </td>

                                                    <td>
                                                        {
                                                            product.minimumStockLevel
                                                        }
                                                    </td>

                                                    <td>
                                                        {
                                                            product.supplier
                                                        }
                                                    </td>
                                                </tr>
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Sales Report */}
                    <div className="card shadow-sm mb-4">
                        <div className="card-body">
                            <h5 className="mb-3">
                                Sales Report
                            </h5>

                            <div className="table-responsive">
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Product</th>
                                            <th>Quantity</th>
                                            <th>Price</th>
                                            <th>Total</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {reports.sales.length ===
                                        0 ? (
                                            <tr>
                                                <td
                                                    colSpan="5"
                                                    className="text-center"
                                                >
                                                    No sales found.
                                                </td>
                                            </tr>
                                        ) : (
                                            reports.sales.map(
                                                (sale) => (
                                                    <tr
                                                        key={
                                                            sale._id
                                                        }
                                                    >
                                                        <td>
                                                            {new Date(
                                                                sale.saleDate
                                                            ).toLocaleDateString()}
                                                        </td>

                                                        <td>
                                                            {
                                                                sale
                                                                    .product
                                                                    ?.productName
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                sale.quantity
                                                            }
                                                        </td>

                                                        <td>
                                                            ₹
                                                            {
                                                                sale.sellingPrice
                                                            }
                                                        </td>

                                                        <td>
                                                            ₹
                                                            {sale.totalAmount.toLocaleString(
                                                                "en-IN"
                                                            )}
                                                        </td>
                                                    </tr>
                                                )
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Purchase Report */}
                    <div className="card shadow-sm mb-4">
                        <div className="card-body">
                            <h5 className="mb-3">
                                Purchase Report
                            </h5>

                            <div className="table-responsive">
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Product</th>
                                            <th>Supplier</th>
                                            <th>Quantity</th>
                                            <th>Total</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {reports.purchases.length ===
                                        0 ? (
                                            <tr>
                                                <td
                                                    colSpan="5"
                                                    className="text-center"
                                                >
                                                    No purchases found.
                                                </td>
                                            </tr>
                                        ) : (
                                            reports.purchases.map(
                                                (purchase) => (
                                                    <tr
                                                        key={
                                                            purchase._id
                                                        }
                                                    >
                                                        <td>
                                                            {new Date(
                                                                purchase.purchaseDate
                                                            ).toLocaleDateString()}
                                                        </td>

                                                        <td>
                                                            {
                                                                purchase
                                                                    .product
                                                                    ?.productName
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                purchase.supplier
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                purchase.quantity
                                                            }
                                                        </td>

                                                        <td>
                                                            ₹
                                                            {purchase.totalAmount.toLocaleString(
                                                                "en-IN"
                                                            )}
                                                        </td>
                                                    </tr>
                                                )
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Low Stock Report */}
                    <div className="card shadow-sm mb-4">
                        <div className="card-body">
                            <h5 className="mb-3">
                                Low Stock Report
                            </h5>

                            {reports.lowStockProducts
                                .length === 0 ? (
                                <p className="text-muted mb-0">
                                    No low-stock products.
                                </p>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th>
                                                    Product
                                                </th>
                                                <th>
                                                    SKU
                                                </th>
                                                <th>
                                                    Current Stock
                                                </th>
                                                <th>
                                                    Minimum Level
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {reports.lowStockProducts.map(
                                                (product) => (
                                                    <tr
                                                        key={
                                                            product._id
                                                        }
                                                    >
                                                        <td>
                                                            {
                                                                product.productName
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                product.sku
                                                            }
                                                        </td>

                                                        <td>
                                                            <span className="badge bg-danger">
                                                                {
                                                                    product.quantity
                                                                }
                                                            </span>
                                                        </td>

                                                        <td>
                                                            {
                                                                product.minimumStockLevel
                                                            }
                                                        </td>
                                                    </tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Transactions */}
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5 className="mb-3">
                                Stock Transactions
                            </h5>

                            <div className="table-responsive">
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Product</th>
                                            <th>Type</th>
                                            <th>Quantity</th>
                                            <th>Stock Change</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {reports.transactions.length ===
                                        0 ? (
                                            <tr>
                                                <td
                                                    colSpan="5"
                                                    className="text-center"
                                                >
                                                    No transactions found.
                                                </td>
                                            </tr>
                                        ) : (
                                            reports.transactions.map(
                                                (
                                                    transaction
                                                ) => (
                                                    <tr
                                                        key={
                                                            transaction._id
                                                        }
                                                    >
                                                        <td>
                                                            {new Date(
                                                                transaction.createdAt
                                                            ).toLocaleDateString()}
                                                        </td>

                                                        <td>
                                                            {
                                                                transaction
                                                                    .product
                                                                    ?.productName
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                transaction.type
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                transaction.quantity
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                transaction.previousQuantity
                                                            }{" "}
                                                            →{" "}
                                                            {
                                                                transaction.newQuantity
                                                            }
                                                        </td>
                                                    </tr>
                                                )
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Reports;