import { useEffect, useState } from "react";
import api from "../services/api";

const Dashboard = () => {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDashboard = async () => {
        try {
            setLoading(true);

            const response = await api.get(
                "/dashboard"
            );

            setDashboard(response.data);
            setError("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load dashboard"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, []);

    if (loading) {
        return (
            <div className="text-center py-5">
                <div
                    className="spinner-border"
                    role="status"
                />

                <p className="mt-3">
                    Loading dashboard...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-danger">
                {error}
            </div>
        );
    }

    if (!dashboard) {
        return null;
    }

    const {
        totalProducts,
        totalStock,
        totalSales,
        totalPurchases,
        lowStockCount,
        outOfStockCount
    } = dashboard.summary;

    return (
        <div>
            <div className="mb-4">
                <h2>Dashboard</h2>

                <p className="text-muted mb-0">
                    Overview of your inventory.
                </p>
            </div>

            {/* Summary Cards */}
            <div className="row g-4 mb-4">

                <div className="col-md-6 col-xl-3">
                    <div className="card shadow-sm h-100 dashboard-card">
                        <div className="card-body">
                            <h6 className="text-muted">
                                Total Products
                            </h6>

                            <h2 className="mb-0">
                                {totalProducts}
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-xl-3">
                    <div className="card shadow-sm h-100 dashboard-card">
                        <div className="card-body">
                            <h6 className="text-muted">
                                Total Stock
                            </h6>

                            <h2 className="mb-0">
                                {totalStock}
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-xl-3">
                    <div className="card shadow-sm h-100 dashboard-card">
                        <div className="card-body">
                            <h6 className="text-muted">
                                Total Sales
                            </h6>

                            <h2 className="mb-0">
                                ₹
                                {totalSales.toLocaleString(
                                    "en-IN"
                                )}
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-xl-3">
                    <div className="card shadow-sm h-100 dashboard-card">
                        <div className="card-body">
                            <h6 className="text-muted">
                                Total Purchases
                            </h6>

                            <h2 className="mb-0">
                                ₹
                                {totalPurchases.toLocaleString(
                                    "en-IN"
                                )}
                            </h2>
                        </div>
                    </div>
                </div>

            </div>

            {/* Stock Alerts */}
            <div className="row g-4 mb-4">

                <div className="col-md-6">
                    <div className="card shadow-sm h-100 dashboard-card">
                        <div className="card-body">
                            <h5>
                                Low Stock
                            </h5>

                            <h2>
                                {lowStockCount}
                            </h2>

                            <p className="text-muted mb-0">
                                Products below the minimum
                                stock level.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card shadow-sm h-100 dashboard-card">
                        <div className="card-body">
                            <h5>
                                Out of Stock
                            </h5>

                            <h2>
                                {outOfStockCount}
                            </h2>

                            <p className="text-muted mb-0">
                                Products with zero stock.
                            </p>
                        </div>
                    </div>
                </div>

            </div>

            {/* Low Stock Products */}
            <div className="card shadow-sm mb-4">
                <div className="card-body">
                    <h5 className="mb-3">
                        Low Stock Products
                    </h5>

                    {dashboard.lowStockProducts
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
                                    {dashboard.lowStockProducts.map(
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

            {/* Recent Sales */}
            <div className="card shadow-sm mb-4">
                <div className="card-body">
                    <h5 className="mb-3">
                        Recent Sales
                    </h5>

                    {dashboard.recentSales
                        .length === 0 ? (
                        <p className="text-muted mb-0">
                            No sales recorded yet.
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
                                            Quantity
                                        </th>

                                        <th>
                                            Total
                                        </th>

                                        <th>
                                            Date
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {dashboard.recentSales.map(
                                        (sale) => (
                                            <tr
                                                key={
                                                    sale._id
                                                }
                                            >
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
                                                    {sale.totalAmount.toLocaleString(
                                                        "en-IN"
                                                    )}
                                                </td>

                                                <td>
                                                    {new Date(
                                                        sale.saleDate
                                                    ).toLocaleDateString()}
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

            {/* Recent Purchases */}
            <div className="card shadow-sm">
                <div className="card-body">
                    <h5 className="mb-3">
                        Recent Purchases
                    </h5>

                    {dashboard.recentPurchases
                        .length === 0 ? (
                        <p className="text-muted mb-0">
                            No purchases recorded yet.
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
                                            Supplier
                                        </th>

                                        <th>
                                            Quantity
                                        </th>

                                        <th>
                                            Total
                                        </th>

                                        <th>
                                            Date
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {dashboard.recentPurchases.map(
                                        (purchase) => (
                                            <tr
                                                key={
                                                    purchase._id
                                                }
                                            >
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

                                                <td>
                                                    {new Date(
                                                        purchase.purchaseDate
                                                    ).toLocaleDateString()}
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
        </div>
    );
};

export default Dashboard;